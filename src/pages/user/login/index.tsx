import {
  LockOutlined,
  MobileOutlined,
  UserOutlined,
  WechatOutlined,
} from '@ant-design/icons';
import {
  LoginForm,
  ProFormCaptcha,
  ProFormCheckbox,
  ProFormText,
} from '@ant-design/pro-components';
import { Helmet, useModel } from '@umijs/max';
import { Alert, App, Button, Tabs } from 'antd';
import { createStyles } from 'antd-style';
import React, { startTransition, useCallback, useRef, useState } from 'react';
import { ChangePasswordModal, Footer } from '@/components';
import {
  SliderCaptcha,
  type SliderCaptchaRef,
} from '@/components/SliderCaptcha';
import { CaptchaScene, LoginType, UserType } from '@/constants/enums.gen';
import { login as apiLogin } from '@/services/fireworks-admin/auth';
import { sendPhoneCaptcha } from '@/services/fireworks-admin/captcha';
import { setTokens } from '@/utils/authToken';
import Settings from '../../../../config/defaultSettings';

type LoginFormValues = {
  username?: string;
  password?: string;
  mobile?: string;
  /** 短信验证码，与后端 LoginRequest.code 对齐 */
  code?: string;
  autoLogin?: boolean;
};

type LoginState = {
  status?: 'error';
  type?: LoginType;
};

type PendingAction =
  | { kind: 'login'; values: LoginFormValues }
  | { kind: 'sms'; phone: string };

/** 首次登录强制修改临时密码的上下文 */
type TempPasswordSession = {
  /** 登录返回的改密令牌 */
  token: string;
  /** 登录时使用的临时密码 */
  oldPassword: string;
};

const getErrorMessage = (error: any, fallback: string): string =>
  error?.info?.message ||
  error?.response?.data?.message ||
  error?.message ||
  fallback;

/**
 * Validate redirect URL to prevent open redirect attacks.
 * Only allow same-origin relative paths starting with '/'.
 */
const getSafeRedirectUrl = (redirect: string | null): string => {
  if (!redirect?.startsWith('/')) return '/';

  if (redirect.startsWith('//')) return '/';

  try {
    const parsed = new URL(redirect, window.location.origin);
    if (parsed.origin !== window.location.origin) return '/';
    return `${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch {
    return '/';
  }
};

const useStyles = createStyles(({ token }) => {
  return {
    action: {
      marginLeft: '8px',
      color: 'rgba(0, 0, 0, 0.2)',
      fontSize: '24px',
      verticalAlign: 'middle',
      cursor: 'pointer',
      transition: 'color 0.3s',
      '&:hover': {
        color: token.colorPrimaryActive,
      },
    },
    container: {
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      overflow: 'auto',
      backgroundImage:
        "url('https://mdn.alipayobjects.com/yuyan_qk0oxh/afts/img/V-_oS6r-i7wAAAAAAAAAAAAAFl94AQBr')",
      backgroundSize: '100% 100%',
    },
  };
});

const ActionIcons = () => {
  const { styles } = useStyles();

  return (
    <>
      <WechatOutlined key="WechatOutlined" className={styles.action} />
    </>
  );
};

const LoginMessage: React.FC<{
  content: string;
}> = ({ content }) => {
  return (
    <Alert
      style={{
        marginBottom: 24,
      }}
      title={content}
      type="error"
      showIcon
    />
  );
};

const Login: React.FC = () => {
  const [userLoginState, setUserLoginState] = useState<LoginState>({});
  const [type, setType] = useState<LoginType>(LoginType.PASSWORD);
  const [captchaId, setCaptchaId] = useState('');
  const [tempPwdSession, setTempPwdSession] =
    useState<TempPasswordSession | null>(null);
  const sliderCaptchaRef = useRef<SliderCaptchaRef | null>(null);
  const pendingRef = useRef<PendingAction | null>(null);
  const { initialState, setInitialState } = useModel('@@initialState');
  const { styles } = useStyles();
  const { message } = App.useApp();

  const fetchUserInfo = async () => {
    const userInfo = await initialState?.fetchUserInfo?.();
    if (userInfo) {
      startTransition(() => {
        setInitialState((s) => ({
          ...s,
          currentUser: userInfo,
        }));
      });
    }
  };

  const sendSms = async (phone: string, id: string) => {
    try {
      await sendPhoneCaptcha({
        phone,
        scene: CaptchaScene.LOGIN,
        userType: UserType.ADMIN,
        captchaId: id,
      });
      message.success('验证码已发送，请查收');
    } catch (error: any) {
      message.error(getErrorMessage(error, '验证码发送失败，请重试'));
    } finally {
      // 行为验证码一次性消费，发送后必须重新验证
      setCaptchaId('');
    }
  };

  const doLogin = async (values: LoginFormValues, id: string) => {
    try {
      const isMobile = type === LoginType.PHONE_CODE;
      const body: API.LoginRequest = {
        userType: UserType.ADMIN,
        loginType: type,
        credential: (isMobile ? values.mobile : values.username) || '',
        ...(isMobile
          ? { code: values.code }
          : { password: values.password, captchaId: id }),
      };
      const res = await apiLogin(body, { skipErrorHandler: true });

      const data = res?.data;
      if (data?.mustChangePassword) {
        // 临时密码登录：后端不下发正式令牌，需先改密再重新登录
        setCaptchaId('');
        setUserLoginState({});
        if (!data.changePasswordToken) {
          message.error('登录异常，请重试！');
          return;
        }
        setTempPwdSession({
          token: data.changePasswordToken,
          oldPassword: body.password || '',
        });
        return;
      }
      if (!data?.accessToken) {
        setCaptchaId('');
        setUserLoginState({ status: 'error', type });
        message.error(res?.message || '登录失败，请重试！');
        return;
      }

      // 自动登录：refreshToken 落 localStorage，否则 sessionStorage
      setTokens(
        {
          accessToken: data.accessToken,
          refreshToken: data.refreshToken,
          expire: data.expire,
        },
        !!values.autoLogin,
      );

      message.success('登录成功！');
      await fetchUserInfo();
      const urlParams = new URL(window.location.href).searchParams;
      window.location.href = getSafeRedirectUrl(urlParams.get('redirect'));
    } catch (error: any) {
      setCaptchaId('');
      message.error(getErrorMessage(error, '登录失败，请重试！'));
    }
  };

  // 用 ref 保存最新函数，保证传给验证码组件的回调稳定，避免重复初始化 SDK
  const doLoginRef = useRef(doLogin);
  doLoginRef.current = doLogin;
  const sendSmsRef = useRef(sendSms);
  sendSmsRef.current = sendSms;

  /** 滑块验证通过：用 captchaId 继续之前挂起的登录 / 发送验证码 */
  const handleCaptchaSuccess = useCallback((id: string) => {
    setCaptchaId(id);
    const pending = pendingRef.current;
    pendingRef.current = null;
    if (!pending) {
      return;
    }
    if (pending.kind === 'login') {
      void doLoginRef.current(pending.values, id);
    } else {
      void sendSmsRef.current(pending.phone, id);
    }
  }, []);

  /** 滑块资源加载/初始化失败：清理挂起状态并提示 */
  const handleCaptchaError = useCallback(
    (error: Error) => {
      pendingRef.current = null;
      setCaptchaId('');
      message.error(getErrorMessage(error, '验证码加载失败，请重试'));
    },
    [message],
  );

  const handleSubmit = async (values: LoginFormValues) => {
    // 账号密码登录：先弹行为验证码，验证通过后用 generate 返回的 id 登录
    if (type !== LoginType.PHONE_CODE && !captchaId) {
      pendingRef.current = { kind: 'login', values };
      sliderCaptchaRef.current?.open();
      return;
    }
    await doLogin(values, captchaId);
  };

  /** 临时密码修改成功：由用户使用新密码手动重新登录 */
  const handleTempPasswordChanged = () => {
    setTempPwdSession(null);
    setUserLoginState({});
    setCaptchaId('');
    message.success('密码修改成功，请使用新密码重新登录');
  };

  const { status, type: loginType } = userLoginState;

  return (
    <div className={styles.container}>
      <Helmet>
        <title>
          登录页
          {Settings.title && ` - ${Settings.title}`}
        </title>
      </Helmet>
      <div
        style={{
          flex: '1',
          padding: '32px 0',
        }}
      >
        <LoginForm
          contentStyle={{
            minWidth: 280,
            maxWidth: '75vw',
          }}
          logo={<img alt="logo" src="/logo.svg" />}
          title="Ant Design"
          subTitle="Ant Design 是西湖区最具影响力的 Web 设计规范"
          initialValues={{
            autoLogin: true,
          }}
          actions={[
            <span key="loginWith">其他登录方式</span>,
            <ActionIcons key="icons" />,
          ]}
          onFinish={async (values) => {
            await handleSubmit(values as LoginFormValues);
          }}
        >
          <Tabs
            activeKey={String(type)}
            onChange={(key) => setType(Number(key) as LoginType)}
            centered
            items={[
              {
                key: String(LoginType.PASSWORD),
                label: '账户密码登录',
              },
              {
                key: String(LoginType.PHONE_CODE),
                label: '手机号登录',
              },
            ]}
          />

          {status === 'error' && loginType === LoginType.PASSWORD && (
            <LoginMessage content="账户或密码错误" />
          )}
          {type === LoginType.PASSWORD && (
            <>
              <ProFormText
                name="username"
                fieldProps={{
                  size: 'large',
                  prefix: <UserOutlined />,
                }}
                placeholder="请输入工号 / 手机号 / 邮箱"
                rules={[
                  {
                    required: true,
                    message: '请输入工号 / 手机号 / 邮箱！',
                  },
                ]}
              />
              <ProFormText.Password
                name="password"
                fieldProps={{
                  size: 'large',
                  prefix: <LockOutlined />,
                }}
                placeholder="请输入密码"
                rules={[
                  {
                    required: true,
                    message: '请输入密码！',
                  },
                ]}
              />
            </>
          )}

          {status === 'error' && loginType === LoginType.PHONE_CODE && (
            <LoginMessage content="验证码错误" />
          )}
          {type === LoginType.PHONE_CODE && (
            <>
              <ProFormText
                fieldProps={{
                  size: 'large',
                  prefix: <MobileOutlined />,
                }}
                name="mobile"
                placeholder="手机号"
                rules={[
                  {
                    required: true,
                    message: '请输入手机号！',
                  },
                  {
                    pattern: /^1\d{10}$/,
                    message: '手机号格式错误！',
                  },
                ]}
              />
              <ProFormCaptcha
                fieldProps={{
                  size: 'large',
                  prefix: <LockOutlined />,
                }}
                captchaProps={{
                  size: 'large',
                }}
                placeholder="请输入验证码"
                captchaTextRender={(timing, count) =>
                  timing ? `${count} 秒后重新获取` : '获取验证码'
                }
                phoneName="mobile"
                name="code"
                rules={[
                  {
                    required: true,
                    message: '请输入验证码！',
                  },
                ]}
                onGetCaptcha={async (phone) => {
                  // 手机验证码同样先过行为验证码，验证通过后再发送短信
                  if (!captchaId) {
                    pendingRef.current = { kind: 'sms', phone };
                    sliderCaptchaRef.current?.open();
                    return;
                  }
                  await sendSms(phone, captchaId);
                }}
              />
            </>
          )}
          <div
            style={{
              marginBottom: 24,
            }}
          >
            <ProFormCheckbox noStyle name="autoLogin">
              自动登录
            </ProFormCheckbox>
            <Button
              type="link"
              style={{
                float: 'right',
                padding: 0,
              }}
              onClick={() => {
                message.info('暂不支持自助找回密码，请联系系统管理员重置');
              }}
            >
              忘记密码
            </Button>
          </div>
          <SliderCaptcha
            ref={sliderCaptchaRef}
            onSuccess={handleCaptchaSuccess}
            onError={handleCaptchaError}
          />
        </LoginForm>
      </div>
      <ChangePasswordModal
        open={!!tempPwdSession}
        changePasswordToken={tempPwdSession?.token}
        oldPassword={tempPwdSession?.oldPassword}
        onCancel={() => setTempPwdSession(null)}
        onSuccess={handleTempPasswordChanged}
      />
      <Footer />
    </div>
  );
};

export default Login;
