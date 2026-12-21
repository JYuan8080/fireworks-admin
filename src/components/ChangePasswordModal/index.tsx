import { Alert, App, Form, Input, Modal } from 'antd';
import React, { useState } from 'react';
import {
  changePassword,
  changeTemporaryPassword,
} from '@/services/fireworks-admin/auth';

type ChangePasswordFormValues = {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
};

export type ChangePasswordModalProps = {
  open: boolean;
  /**
   * 首次登录强制修改临时密码时传入登录返回的改密令牌；
   * 不传表示已登录用户修改本人密码。
   */
  changePasswordToken?: string;
  /** 临时密码：首次登录场景下用于预填原密码，用户可修改 */
  oldPassword?: string;
  onCancel: () => void;
  /** 修改成功，回传新密码 */
  onSuccess: (newPassword: string) => void;
};

/** 与后端 RegexPool.REGEX_PWD_STRONG 保持一致 */
const PASSWORD_STRONG_PATTERN =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?])\S{8,20}$/;
const PASSWORD_STRONG_MESSAGE = '8-20位，须含大小写字母、数字及特殊字符';

const getErrorMessage = (error: any, fallback: string): string =>
  error?.info?.message ||
  error?.response?.data?.message ||
  error?.message ||
  fallback;

const ChangePasswordModal: React.FC<ChangePasswordModalProps> = ({
  open,
  changePasswordToken,
  oldPassword,
  onCancel,
  onSuccess,
}) => {
  const [form] = Form.useForm<ChangePasswordFormValues>();
  const [submitting, setSubmitting] = useState(false);
  const { message } = App.useApp();
  const isTemporary = !!changePasswordToken;
  const oldPasswordLabel = isTemporary ? '临时密码' : '原密码';

  const handleFinish = async (values: ChangePasswordFormValues) => {
    setSubmitting(true);
    try {
      if (changePasswordToken) {
        await changeTemporaryPassword({
          changePasswordToken,
          oldPassword: values.oldPassword,
          newPassword: values.newPassword,
        });
      } else {
        await changePassword({
          oldPassword: values.oldPassword,
          newPassword: values.newPassword,
        });
      }
      onSuccess(values.newPassword);
    } catch (error: any) {
      message.error(getErrorMessage(error, '修改密码失败，请重试'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      title={isTemporary ? '修改临时密码' : '修改密码'}
      open={open}
      width={420}
      centered
      destroyOnHidden
      mask={{ closable: false }}
      closable={!submitting}
      confirmLoading={submitting}
      okText="确认修改"
      cancelText="取消"
      cancelButtonProps={{ disabled: submitting }}
      onOk={() => form.submit()}
      onCancel={onCancel}
    >
      {isTemporary && (
        <Alert
          type="info"
          showIcon
          title="首次登录需修改临时密码，修改成功后请使用新密码重新登录。"
          className="mb-4"
        />
      )}
      <Form
        form={form}
        layout="vertical"
        autoComplete="off"
        initialValues={{ oldPassword }}
        onFinish={handleFinish}
      >
        <Form.Item
          name="oldPassword"
          label={oldPasswordLabel}
          rules={[{ required: true, message: `请输入${oldPasswordLabel}` }]}
        >
          <Input.Password
            placeholder={
              isTemporary ? '请输入登录时使用的临时密码' : '请输入当前登录密码'
            }
            autoComplete="current-password"
          />
        </Form.Item>
        <Form.Item
          name="newPassword"
          label="新密码"
          dependencies={['oldPassword']}
          rules={[
            { required: true, message: '请输入新密码' },
            {
              pattern: PASSWORD_STRONG_PATTERN,
              message: PASSWORD_STRONG_MESSAGE,
            },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || value !== getFieldValue('oldPassword')) {
                  return Promise.resolve();
                }
                return Promise.reject(new Error('新密码不能与原密码相同'));
              },
            }),
          ]}
        >
          <Input.Password
            placeholder="请输入新密码（8-20位，须含大小写字母、数字及特殊字符）"
            autoComplete="new-password"
          />
        </Form.Item>
        <Form.Item
          name="confirmPassword"
          label="确认新密码"
          dependencies={['newPassword']}
          rules={[
            { required: true, message: '请再次输入新密码' },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || value === getFieldValue('newPassword')) {
                  return Promise.resolve();
                }
                return Promise.reject(new Error('两次输入的新密码不一致'));
              },
            }),
          ]}
        >
          <Input.Password
            placeholder="请再次输入新密码"
            autoComplete="new-password"
          />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default ChangePasswordModal;
