/**
 * @see https://umijs.org/docs/max/access#access
 * */
export default function access(
  initialState: { currentUser?: API.CurrentAdminUserResponse } | undefined,
) {
  const { currentUser } = initialState ?? {};
  return {
    canAdmin: !!currentUser?.roles?.some((role) =>
      /admin/i.test(role.roleCode || ''),
    ),
  };
}
