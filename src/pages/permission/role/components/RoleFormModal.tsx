import {
  ModalForm,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';
import { App } from 'antd';
import React from 'react';
import { addRole, updateRole } from '@/services/fireworks-admin/adminRole';

export type RoleFormMode =
  | { type: 'create' }
  | { type: 'edit'; record: API.AdminRoleResponse }
  | null;

type RoleFormValues = {
  roleName: string;
  roleCode: string;
  description?: string;
  enabled: boolean;
};

type RoleFormModalProps = {
  mode: RoleFormMode;
  onClose: () => void;
  onSaved: () => void;
};

const RoleFormModal: React.FC<RoleFormModalProps> = ({
  mode,
  onClose,
  onSaved,
}) => {
  const { message } = App.useApp();

  const initialValues =
    mode?.type === 'edit'
      ? {
          roleName: mode.record.roleName,
          roleCode: mode.record.roleCode,
          description: mode.record.description,
          enabled: mode.record.enabled !== false,
        }
      : { enabled: true };

  const handleFinish = async (values: RoleFormValues) => {
    if (!mode) {
      return false;
    }
    const body: API.AdminRoleUpsertRequest = {
      roleName: values.roleName,
      roleCode: values.roleCode,
      description: values.description || undefined,
      enabled: values.enabled,
    };
    try {
      if (mode.type === 'edit') {
        body.id = mode.record.id;
        await updateRole(body);
        message.success('保存成功');
        onSaved();
      } else {
        await addRole(body);
        message.success('保存成功');
        onSaved();
      }
      return true;
    } catch {
      // 错误提示由全局 errorHandler 处理，保持弹窗打开
      return false;
    }
  };

  return (
    <ModalForm<RoleFormValues>
      title={mode?.type === 'edit' ? '编辑角色' : '新增角色'}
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
        name="roleName"
        label="角色名称"
        rules={[{ required: true, message: '请输入角色名称' }]}
      />
      <ProFormText
        name="roleCode"
        label="角色编码"
        rules={[{ required: true, message: '请输入角色编码' }]}
        fieldProps={{ placeholder: '如 SYSTEM_ADMIN' }}
      />
      <ProFormTextArea name="description" label="备注" />
      <ProFormSwitch name="enabled" label="是否启用" />
    </ModalForm>
  );
};

export default RoleFormModal;
