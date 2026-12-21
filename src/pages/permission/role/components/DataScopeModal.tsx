import {
  ModalForm,
  ProFormSelect,
  ProFormTreeSelect,
} from '@ant-design/pro-components';
import { useQuery } from '@tanstack/react-query';
import { App } from 'antd';
import React, { useMemo, useState } from 'react';
import { DataScopeType, DataScopeTypeLabels } from '@/constants/enums.gen';
import { updateDataScope } from '@/services/fireworks-admin/adminRole';
import {
  ADMIN_QUERY_KEYS,
  fetchDeptTreeSafe,
  fetchUserOptions,
  toDeptTreeData,
  toNumberOptions,
} from '@/utils/adminData';

type DataScopeFormValues = {
  scopeType: DataScopeType;
  deptIds?: number[];
  userIds?: number[];
};

type DataScopeModalProps = {
  role: API.AdminRoleResponse;
  onClose: () => void;
  onSaved: () => void;
};

const scopeOptions = toNumberOptions(DataScopeTypeLabels);

const DataScopeModal: React.FC<DataScopeModalProps> = ({
  role,
  onClose,
  onSaved,
}) => {
  const { message } = App.useApp();
  const [scopeType, setScopeType] = useState<DataScopeType>(
    role.userDataScopeType ?? DataScopeType.ALL,
  );

  const { data: deptTree = [] } = useQuery({
    queryKey: ADMIN_QUERY_KEYS.deptTree,
    queryFn: fetchDeptTreeSafe,
  });
  const { data: userOptions = [] } = useQuery({
    queryKey: ADMIN_QUERY_KEYS.userOptions,
    queryFn: fetchUserOptions,
  });
  const deptTreeData = useMemo(() => toDeptTreeData(deptTree), [deptTree]);

  const isCustom = scopeType === DataScopeType.CUSTOM;

  const handleFinish = async (values: DataScopeFormValues) => {
    if (role.id === undefined) {
      return false;
    }
    const body: API.AdminRoleDataScopeRequest = {
      roleId: role.id,
      resource: 'user',
      scopeType: values.scopeType,
      ...(values.scopeType === DataScopeType.CUSTOM
        ? {
            deptIds: values.deptIds ?? [],
            userIds: values.userIds ?? [],
          }
        : {}),
    };
    try {
      await updateDataScope(body);
      message.success('数据权限已更新');
      onSaved();
      return true;
    } catch {
      // 错误提示由全局 errorHandler 处理，保持弹窗打开
      return false;
    }
  };

  return (
    <ModalForm<DataScopeFormValues>
      title={`数据权限${role.roleName ? ` - ${role.roleName}` : ''}`}
      open
      modalProps={{ destroyOnHidden: true, mask: { closable: false } }}
      initialValues={{
        scopeType,
        deptIds: role.userDataScopeDeptIds ?? [],
        userIds: role.userDataScopeUserIds ?? [],
      }}
      onValuesChange={(changed) => {
        if (changed.scopeType !== undefined) {
          setScopeType(changed.scopeType);
        }
      }}
      onOpenChange={(open) => {
        if (!open) {
          onClose();
        }
      }}
      onFinish={handleFinish}
    >
      <ProFormSelect
        name="scopeType"
        label="用户数据范围"
        options={scopeOptions}
        rules={[{ required: true, message: '请选择数据范围' }]}
      />
      {isCustom && (
        <ProFormTreeSelect
          name="deptIds"
          label="可见部门"
          fieldProps={{
            treeData: deptTreeData,
            treeDefaultExpandAll: true,
            multiple: true,
            treeCheckable: true,
            allowClear: true,
            placeholder: '请选择可见部门',
          }}
        />
      )}
      {isCustom && (
        <ProFormSelect
          name="userIds"
          label="可见用户"
          options={userOptions}
          fieldProps={{
            mode: 'multiple',
            allowClear: true,
            showSearch: true,
            optionFilterProp: 'label',
            placeholder: '请选择可见用户',
          }}
        />
      )}
    </ModalForm>
  );
};

export default DataScopeModal;
