// The files themselves are never used, their classes are already in the stylesheet
// 只使用文件名，图标的类名已包含在样式表中
const files = import.meta.glob("../../../../../packages/theme/icons/*.svg", { eager: true, query: "?raw", import: "default" });

/**
 * The names of all icons of this app, an icon followed by its filled version
 * 应用的全部图标名称，线性图标后面是对应的实心版本
 */
export const iconNames = Object.keys(files).map(file => file.replace(/^.*\/|\.svg$/g, ""));
