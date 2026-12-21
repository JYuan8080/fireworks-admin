import {
  ModalForm,
  ProFormDigit,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';
import { App } from 'antd';
import React from 'react';
import { saveDictItem, updateDictItem } from '@/services/fireworks-admin/dict';

export type DictItemFormMode =
  | { type: 'create' }
  | { type: 'edit'; record: API.DictItemResponse }
  | null;

type DictItemFormValues = {
  label: string;
  value: string;
  cssClass?: string;
  sortNum: number;
  enabled: boolean;
  description?: string;
};

type DictItemFormModalProps = {
  mode: DictItemFormMode;
  /** 当前选中的字典类型编码 */
  typeCode?: string;
  onClose: () => void;
  onSaved: () => void;
};

const DictItemFormModal: React.FC<DictItemFormModalProps> = ({
  mode,
  typeCode,
  onClose,
  onSaved,
}) => {
  const { message } = App.useApp();
  const isEdit = mode?.type === 'edit';

  const initialValues = isEdit
    ? {
        label: mode.record.label,
        value: mode.record.value,
        cssClass: mode.record.cssClass,
        sortNum: mode.record.sortNum ?? 0,
        enabled: mode.record.enabled !== false,
        description: mode.record.description,
      }
    : { sortNum: 0, enabled: true };

  const handleFinish = async (values: DictItemFormValues) => {
    if (!mode || !typeCode) {
      return false;
    }
    const body: API.DictItemUpsertRequest = {
      typeCode,
      label: values.label,
      value: values.value,
      cssClass: values.cssClass || undefined,
      sortNum: values.sortNum,
      enabled: values.enabled,
      description: values.description || undefined,
      ...(mode.type === 'edit' ? { id: mode.record.id } : {}),
    };
    try {
      if (mode.type === 'edit') {
        await updateDictItem(body);
      } else {
        await saveDictItem(body);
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
    <ModalForm<DictItemFormValues>
      title={isEdit ? '编辑字典项' : '新增字典项'}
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
        name="label"
        label="字典标签"
        rules={[{ required: true, message: '请输入字典标签' }]}
      />
      <ProFormText
        name="value"
        label="字典值"
        rules={[{ required: true, message: '请输入字典值' }]}
        fieldProps={{ placeholder: '同一类型下唯一' }}
      />
      <ProFormText name="cssClass" label="样式类名" />
      <ProFormDigit
        name="sortNum"
        label="显示顺序"
        min={0}
        fieldProps={{ precision: 0 }}
        rules={[{ required: true, message: '请输入显示顺序' }]}
      />
      <ProFormTextArea name="description" label="备注" />
      <ProFormSwitch name="enabled" label="是否启用" />
    </ModalForm>
  );
};

export default DictItemFormModal;
