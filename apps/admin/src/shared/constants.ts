/**
 * Paths the app itself depends on
 * 应用自身依赖的路径
 */
export const PageConstants = {
  // The root, which leads to the home page of the user
  // 根路径，跳转到用户的首页
  ROOT: "/",

  // The login page
  // 登录页
  BASE_LOGIN: "/login",

  // The home page of users without one of their own
  // 用户没有单独设置首页时使用的首页
  BASE_HOME: "/dashboard",
} as const;

/**
 * The animation between two pages. Each one is a class name in `app/styles/transition.css`.
 * 页面切换动画，对应 `app/styles/transition.css` 中的类名
 */
export const RouterTransitionConstants = {
  FADE: "fade",
  FADE_SLIDE: "fade-slide",
  FADE_BOTTOM: "fade-bottom",
  FADE_SCALE: "fade-scale",
  ZOOM_FADE: "zoom-fade",
  ZOOM_OUT: "zoom-out",
} as const;

export type RouterTransition = typeof RouterTransitionConstants[keyof typeof RouterTransitionConstants];
