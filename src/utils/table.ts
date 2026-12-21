import dayjs from 'dayjs';

type PageResponse<T> = {
  data?: {
    records?: T[];
    total?: number;
  };
};

export type ProTableResult<T> = {
  data: T[];
  success: boolean;
  total: number;
};

/**
 * 将后端分页结构（Result<PageResponse<T>>）转换为 ProTable request 需要的结构。
 * 请求失败时全局 errorHandler 已提示错误，这里返回空结果避免 ProTable 抛出未处理异常。
 */
export async function fetchProTablePage<T>(
  loader: () => Promise<PageResponse<T>>,
): Promise<ProTableResult<T>> {
  try {
    const res = await loader();
    return {
      data: res?.data?.records ?? [],
      success: true,
      total: res?.data?.total ?? 0,
    };
  } catch {
    return { data: [], success: false, total: 0 };
  }
}

/** 日期时间展示格式化 */
export const formatDateTime = (value?: string): string =>
  value ? dayjs(value).format('YYYY-MM-DD HH:mm:ss') : '-';

/** 把筛选表单可能传来的字符串布尔值转换为 boolean */
export const toBooleanParam = (value: unknown): boolean | undefined => {
  if (value === undefined || value === null || value === '') {
    return undefined;
  }
  if (typeof value === 'boolean') {
    return value;
  }
  return value === 'true' || value === '1';
};

/** 把筛选表单可能传来的字符串数字值转换为 number */
export const toNumberParam = (value: unknown): number | undefined => {
  if (value === undefined || value === null || value === '') {
    return undefined;
  }
  const num = Number(value);
  return Number.isNaN(num) ? undefined : num;
};
