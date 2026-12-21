import {
  ModalForm,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';
import { App } from 'antd';
import React from 'react';
import { saveDictType, updateDictType } from '@/services/fireworks-admin/dict';

export type DictTypeFormMode =
  | { type: 'create' }
  | { type: 'edit'; record: API.DictTypeResponse }
  | null;

type DictTypeFormValues = {
  name: string;
  code?: string;
  enabled: boolean;
  description?: string;
};

type DictTypeFormModalProps = {
  mode: DictTypeFormMode;
  onClose: () => void;
  onSaved: () => void;
};

const DictTypeFormModal: React.FC<DictTypeFormModalProps> = ({
  mode,
  onClose,
  onSaved,
}) => {
  const { message } = App.useApp();
  const isEdit = mode?.type === 'edit';

  const initialValues = isEdit
    ? {
        name: mode.record.name,
        code: mode.record.code,
        enabled: mode.record.enabled !== false,
        description: mode.record.description,
      }
    : { enabled: true };

  const handleFinish = async (values: DictTypeFormValues) => {
    if (!mode) {
      return false;
    }
    const body: API.DictTypeUpsertRequest = {
      name: values.name,
      enabled: values.enabled,
      description: values.description || undefined,
      ...(mode.type === 'edit'
        ? { id: mode.record.id }
        : { code: values.code }),
    };
    try {
      if (mode.type === 'edit') {
        await updateDictType(body);
      } else {
        await saveDictType(body);
      }
      message.success('保存成功');
      onSaved();
      return true;
    } catch {
      // 错误提示由全局 errorHandler 处理，保持弹窗打开
      return false;
    }
  };

  return (
    <ModalForm<DictTypeFormValues>
      title={isEdit ? '编辑字典类型' : '新增字典类型'}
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
        name="name"
        label="字典名称"
        rules={[{ required: true, message: '请输入字典名称' }]}
      />
      <ProFormText
        name="code"
        label="类型编码"
        disabled={isEdit}
        rules={
          isEdit ? [] : [{ required: true, message: '请输入字典类型编码' }]
        }
        fieldProps={{ placeholder: '如 user_status' }}
      />
      <ProFormTextArea name="description" label="备注" />
      <ProFormSwitch name="enabled" label="是否启用" />
    </ModalForm>
  );
};

export default DictTypeFormModal;
