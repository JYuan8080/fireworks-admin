/**
 * @see https://umijs.org/docs/max/access#access
 * */
import type { CurrentUser } from '@/services/auth';

export default function access(
  initialState: { currentUser?: CurrentUser } | undefined,
) {
  const { currentUser } = initialState ?? {};
  return {
    canAdmin: currentUser && currentUser.access === 'admin',
  };
}
