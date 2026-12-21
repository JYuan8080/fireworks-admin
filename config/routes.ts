export default [
  {
    path: '/user',
    layout: false,
    routes: [
      {
        name: '登录',
        path: '/user/login',
        component: './user/login',
      },
    ],
  },
  {
    path: '/welcome',
    name: '首页',
    icon: 'home',
    component: './Welcome',
  },
  {
    path: '/system',
    name: '系统管理',
    icon: 'setting',
    access: 'canSystem',
    routes: [
      {
        path: '/system',
        redirect: '/system/menu',
      },
      {
        path: '/system/menu',
        name: '菜单管理',
        component: './system/menu',
        access: 'canSystemMenu',
      },
      {
        path: '/system/dict',
        name: '字典管理',
        component: './system/dict',
        access: 'canSystemDict',
      },
    ],
  },
  {
    path: '/permission',
    name: '权限管理',
    icon: 'safety',
    access: 'canPermission',
    routes: [
      {
        path: '/permission',
        redirect: '/permission/user',
      },
      {
        path: '/permission/user',
        name: '用户管理',
        component: './permission/user',
        access: 'canPermissionUser',
      },
      {
        path: '/permission/role',
        name: '角色管理',
        component: './permission/role',
        access: 'canPermissionRole',
      },
      {
        path: '/permission/dept',
        name: '部门管理',
        component: './permission/dept',
        access: 'canPermissionDept',
      },
    ],
  },
  {
    path: '/log',
    name: '日志管理',
    icon: 'profile',
    access: 'canLog',
    routes: [
      {
        path: '/log',
        redirect: '/log/optLog',
      },
      {
        path: '/log/optLog',
        name: '操作日志',
        component: './log/optLog',
        access: 'canOptLog',
      },
      {
        path: '/log/loginLog',
        name: '登录日志',
        component: './log/loginLog',
        access: 'canLoginLog',
      },
    ],
  },
  {
    path: '/account/settings',
    name: '个人设置',
    component: './account/settings',
    hideInMenu: true,
  },
  {
    path: '/',
    redirect: '/welcome',
  },
  {
    path: '/403',
    component: './exception/403',
    layout: false,
  },
  {
    component: './exception/404',
    layout: false,
    path: '/*',
  },
];
