import { UploadOutlined } from '@ant-design/icons';
import type { ProFormInstance } from '@ant-design/pro-components';
import {
  ProForm,
  ProFormCascader,
  ProFormSelect,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';
import { useQuery } from '@tanstack/react-query';
import { Avatar, Button, message, Upload } from 'antd';
import React from 'react';
import services from '@/services/fireworks-admin';
import { getUserAvatarUrl } from '@/utils/userDisplay';

const { getUserInfo } = services.adminUser;
const { getRegionChildren } = services.region;

type RegionResponse = API.RegionResponse;

import {
  COUNTRY_OPTIONS,
  CURRENT_USER_QUERY_KEY,
  FORM_FIELDS,
  MESSAGES,
  REGION_FIELD_NAMES,
  ROOT_PARENT_CODE,
  SUBMITTER_INDEX,
} from '../constants';
import useStyles from './index.style';

/** Cascader 选项：isLeaf 由后端 hasChildren 决定，children 由 loadData 动态填充 */
type RegionOption = {
  label: string;
  value: string;
  isLeaf?: boolean;
  children?: RegionOption[];
};

const toRegionOption = (item: RegionResponse): RegionOption | undefined => {
  const value = item?.code;
  const label = item?.name ?? item?.displayName ?? item?.shortName;
  if (!value || !label) {
    return undefined;
  }
  return {
    label,
    value,
    // 后端明确没有下级时标记为叶子，Cascader 不再尝试加载
    isLeaf: item.hasChildren === false,
  };
};

const fetchRegions = async (parentCode?: string): Promise<RegionOption[]> => {
  const res = await getRegionChildren({ parentCode });
  return (res.data ?? [])
    .map(toRegionOption)
    .filter((item): item is RegionOption => Boolean(item));
};

/** 按选中路径把 children 写回选项树，保持不可变更新 */
const appendChildren = (
  options: RegionOption[],
  path: string[],
  children: RegionOption[],
): RegionOption[] => {
  const [current, ...rest] = path;
  return options.map((option) => {
    if (option.value !== current) {
      return option;
    }
    if (rest.length === 0) {
      return { ...option, children, isLeaf: children.length === 0 };
    }
    return {
      ...option,
      children: appendChildren(option.children ?? [], rest, children),
    };
  });
};

const handleFinish = async () => {
  message.success(MESSAGES.updateSuccess);
};

const BaseView: React.FC = () => {
  const { styles } = useStyles();
  const formRef = React.useRef<ProFormInstance>(undefined);
  const [regionOptions, setRegionOptions] = React.useState<RegionOption[]>([]);

  // 首屏加载省级根节点
  React.useEffect(() => {
    fetchRegions(ROOT_PARENT_CODE).then(setRegionOptions);
  }, []);

  /**
   * Cascader 展开某一级时按需加载其下级。
   * selectedOptions 是当前展开路径，最后一项即要加载子节点的区域。
   */
  const loadRegionData = React.useCallback(
    async (selectedOptions: RegionOption[]) => {
      const target = selectedOptions[selectedOptions.length - 1];
      if (!target || target.isLeaf || target.children) {
        return;
      }
      const children = await fetchRegions(target.value);
      const path = selectedOptions.map((option) => option.value);
      setRegionOptions((prev) => appendChildren(prev, path, children));
    },
    [],
  );

  const { data: currentUser, isLoading: loading } = useQuery({
    queryKey: CURRENT_USER_QUERY_KEY,
    queryFn: async () => {
      const res = await getUserInfo();
      return res.data ?? undefined;
    },
  });
  const initialValues: Record<string, unknown> = {
    ...currentUser,
  };

  return (
    <div className={styles.baseView}>
      {loading ? null : (
        <>
          <div className={styles.left}>
            <ProForm
              formRef={formRef}
              layout="vertical"
              onFinish={handleFinish}
              submitter={{
                searchConfig: {
                  submitText: '保存',
                },
                render: (_, dom) => dom[SUBMITTER_INDEX],
              }}
              initialValues={initialValues}
              requiredMark={false}
            >
              <ProFormText
                width="md"
                name={FORM_FIELDS.account}
                label="账号"
                disabled={true}
              />
              <ProFormText
                width="md"
                name={FORM_FIELDS.nickname}
                label="昵称"
                rules={[{ required: true, message: MESSAGES.requiredNickname }]}
              />
              <ProFormText
                width="md"
                name={FORM_FIELDS.realName}
                label="真实姓名"
              />
              <ProFormTextArea name={FORM_FIELDS.profile} label="个人简介" />
              <ProFormText
                width="md"
                name={FORM_FIELDS.phone}
                label="联系电话"
                rules={[{ required: true, message: MESSAGES.requiredPhone }]}
              />
              <ProFormText width="md" name={FORM_FIELDS.email} label="邮箱" />
              <ProFormSelect
                width="sm"
                name={FORM_FIELDS.country}
                label="国家/地区"
                options={COUNTRY_OPTIONS}
              />
              <ProFormCascader
                width="md"
                name={FORM_FIELDS.region}
                label="所在地区"
                fieldProps={{
                  options: regionOptions,
                  loadData: loadRegionData,
                  fieldNames: REGION_FIELD_NAMES,
                  changeOnSelect: true,
                }}
              />
              <ProFormText
                width="md"
                name={FORM_FIELDS.address}
                label="街道地址"
              />
            </ProForm>
          </div>
          <div className={styles.right}>
            <AvatarView avatar={getUserAvatarUrl(currentUser)} />
          </div>
        </>
      )}
    </div>
  );
};
export default BaseView;

const AvatarView = ({ avatar }: { avatar?: string }) => {
  const { styles } = useStyles();
  return (
    <>
      <div className={styles.avatar_title}>头像</div>
      <div className={styles.avatar}>
        <Avatar size={144} shape="square" src={avatar} />
      </div>
      <Upload showUploadList={false}>
        <div className={styles.button_view}>
          <Button>
            <UploadOutlined />
            更换头像
          </Button>
        </div>
      </Upload>
    </>
  );
};
