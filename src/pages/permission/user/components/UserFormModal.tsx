import {
  ModalForm,
  ProFormDatePicker,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTreeSelect,
} from '@ant-design/pro-components';
import { useQuery } from '@tanstack/react-query';
import { App } from 'antd';
import dayjs from 'dayjs';
import React, { useMemo } from 'react';
import { GenderLabels, UserStatus } from '@/constants/enums.gen';
import { addUser, updateUser } from '@/services/fireworks-admin/adminUser';
import {
  ADMIN_QUERY_KEYS,
  fetchDeptTreeSafe,
  fetchRoleOptions,
  toDeptTreeData,
  toNumberOptions,
} from '@/utils/adminData';
import { useTempPasswordNotice } from '../tempPassword';

export type UserFormMode =
  | { type: 'create' }
  | { type: 'edit'; record: API.AdminUserResponse }
  | null;

type UserFormValues = {
  realName: string;
  nickname?: string;
  phone: string;
  email?: string;
  deptId?: number;
  gender?: API.Gender;
  birthday?: dayjs.Dayjs;
  roleIds?: number[];
  enabled: boolean;
};

type UserFormModalProps = {
  mode: UserFormMode;
  onClose: () => void;
  /** 保存成功（新建时回传临时密码结果） */
  onSaved: (result?: API.AdminUserTemporaryPasswordResponse) => void;
};

const genderOptions = toNumberOptions(GenderLabels);

const UserFormModal: React.FC<UserFormModalProps> = ({
  mode,
  onClose,
  onSaved,
}) => {
  const { message } = App.useApp();
  const showTempPassword = useTempPasswordNotice();
  const { data: deptTree = [] } = useQuery({
    queryKey: ADMIN_QUERY_KEYS.deptTree,
    queryFn: fetchDeptTreeSafe,
    enabled: !!mode,
  });
  const { data: roleOptions = [] } = useQuery({
    queryKey: ADMIN_QUERY_KEYS.roleOptions,
    queryFn: fetchRoleOptions,
    enabled: !!mode,
  });
  const deptTreeData = useMemo(() => toDeptTreeData(deptTree), [deptTree]);

  const initialValues =
    mode?.type === 'edit'
      ? {
          realName: mode.record.realName,
          nickname: mode.record.nickname,
          phone: mode.record.phone,
          email: mode.record.email,
          deptId: mode.record.dept?.id,
          gender: mode.record.gender,
          birthday: mode.record.birthday
            ? dayjs(mode.record.birthday)
            : undefined,
          roleIds: (mode.record.roles ?? [])
            .map((role) => role.id)
            .filter((id): id is number => id !== undefined),
          enabled: mode.record.status !== UserStatus.DISABLED,
        }
      : { enabled: true, roleIds: [] as number[] };

  const handleFinish = async (values: UserFormValues) => {
    if (!mode) {
      return false;
    }
    const body: API.AdminUserUpsertRequest = {
      realName: values.realName,
      nickname: values.nickname || undefined,
      phone: values.phone,
      // 传空串表示解绑邮箱
      email: values.email ?? '',
      deptId: values.deptId,
      gender: values.gender,
      birthday: values.birthday
        ? dayjs(values.birthday).format('YYYY-MM-DD')
        : undefined,
      enabled: values.enabled,
      roleIds: values.roleIds ?? [],
    };
    try {
      if (mode.type === 'edit') {
        body.id = mode.record.id;
        await updateUser(body);
        message.success('保存成功');
        onSaved();
      } else {
        const res = await addUser(body);
        showTempPassword(res.data);
        onSaved(res.data);
      }
      return true;
    } catch {
      // 错误提示由全局 errorHandler 处理，保持弹窗打开
      return false;
    }
  };

  return (
    <ModalForm<UserFormValues>
      title={mode?.type === 'edit' ? '编辑用户' : '新增用户'}
      open={!!mode}
      modalProps={{ destroyOnHidden: true, mask: { closable: false } }}
      initialValues={initialValues}
      onOpenChange={(open) => {
        if (!open) {
          onClose();
        }
      }}
      onFinish={handleFinish}
    >
      <ProFormText
        name="realName"
        label="真实姓名"
        rules={[{ required: true, message: '请输入真实姓名' }]}
      />
      <ProFormText name="nickname" label="昵称" />
      <ProFormText
        name="phone"
        label="手机号"
        rules={[
          { required: true, message: '请输入手机号' },
          { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号' },
        ]}
      />
      <ProFormText
        name="email"
        label="邮箱"
        rules={[{ type: 'email', message: '请输入正确的邮箱地址' }]}
        fieldProps={{ placeholder: '可选，作为登录凭据' }}
      />
      <ProFormTreeSelect
        name="deptId"
        label="所属部门"
        fieldProps={{
          treeData: deptTreeData,
          treeDefaultExpandAll: true,
          allowClear: true,
          placeholder: '请选择所属部门',
        }}
      />
      <ProFormSelect name="gender" label="性别" options={genderOptions} />
      <ProFormDatePicker
        name="birthday"
        label="生日"
        fieldProps={{ format: 'YYYY-MM-DD', style: { width: '100%' } }}
      />
      <ProFormSelect
        name="roleIds"
        label="所属角色"
        options={roleOptions}
        fieldProps={{
          mode: 'multiple',
          allowClear: true,
          placeholder: '请选择角色',
        }}
      />
      <ProFormSwitch name="enabled" label="是否启用" />
    </ModalForm>
  );
};

export default UserFormModal;
