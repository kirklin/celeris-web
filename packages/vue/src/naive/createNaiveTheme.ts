import type { ThemeTokens } from "@celeris/theme";
import type { GlobalThemeOverrides } from "naive-ui";
import { getContrastingColor } from "@celeris/theme";

const COLOR_TYPES = ["Primary", "Info", "Success", "Warning", "Error"] as const;
const TEXT_STATES = ["", "Hover", "Pressed", "Focus", "Disabled"] as const;

/**
 * Give Naive UI the colours and shapes of the theme, so that its components look the same as everything else
 * 将主题的颜色和形状应用到 Naive UI，使其组件与其他部分保持一致
 */
export function createNaiveTheme(tokens: ThemeTokens): GlobalThemeOverrides {
  const { primary, primaryHover, primaryPressed, primaryForeground, primarySoft, link } = tokens;

  return {
    common: {
      primaryColor: primary,
      primaryColorHover: primaryHover,
      primaryColorPressed: primaryPressed,
      primaryColorSuppl: primaryHover,
      ...createStatusColors(tokens),

      bodyColor: tokens.panel,
      cardColor: tokens.panel,
      tableColor: tokens.panel,
      tableHeaderColor: tokens.sunken,
      modalColor: tokens.popover,
      popoverColor: tokens.popover,
      actionColor: tokens.sunken,
      hoverColor: tokens.hover,
      tableColorHover: tokens.hover,
      borderColor: tokens.border,
      dividerColor: tokens.border,

      textColorBase: tokens.foreground,
      textColor1: tokens.foreground,
      textColor2: tokens.foreground,
      textColor3: tokens.mutedForeground,
      placeholderColor: tokens.subtleForeground,

      borderRadius: "6px",
      borderRadiusSmall: "4px",
      fontFamily: "var(--font-sans)",
      fontFamilyMono: "var(--font-mono)",
      fontWeightStrong: "500",
      cubicBezierEaseInOut: "cubic-bezier(0.65, 0, 0.35, 1)",
      cubicBezierEaseOut: "cubic-bezier(0.33, 1, 0.68, 1)",
      cubicBezierEaseIn: "cubic-bezier(0.32, 0, 0.67, 0)",
    },
    Button: {
      border: `1px solid ${tokens.input}`,
      ...createButtonTextColors(tokens),
    },
    Input: { border: `1px solid ${tokens.input}` },
    InternalSelection: { border: `1px solid ${tokens.input}` },
    Checkbox: { border: `1px solid ${tokens.input}`, checkMarkColor: primaryForeground },
    Radio: {
      boxShadow: `inset 0 0 0 1px ${tokens.input}`,
      buttonBorderColor: tokens.input,
      buttonColorActive: primarySoft,
      buttonTextColorActive: link,
    },
    Switch: { buttonColor: "#ffffff", railColor: tokens.input },
    DatePicker: { itemTextColorActive: primaryForeground },
    Calendar: { dateTextColorCurrent: primaryForeground },
    Card: { borderRadius: "8px", titleFontSizeMedium: "16px" },
    Dialog: { borderRadius: "12px", titleFontSize: "16px" },
    Drawer: { titleFontSize: "16px" },
    // Room for an error between two fields, so that it clearly belongs to the one above
    // 为两个输入项之间的错误提示留出空间，明确它属于上方的输入项
    Form: { feedbackHeightSmall: "28px", feedbackHeightMedium: "30px", feedbackHeightLarge: "32px" },
    DataTable: { thTextColor: tokens.mutedForeground, thFontWeight: "400" },
    Alert: { borderRadius: "8px" },
    // Outlined page numbers are easier to hit and to see on a white block
    // 带边框的页码在白色区块上更清晰，也更容易点击
    Pagination: {
      itemBorder: `1px solid ${tokens.input}`,
      itemBorderHover: `1px solid ${primary}`,
      itemBorderPressed: `1px solid ${primary}`,
      itemBorderDisabled: `1px solid ${tokens.border}`,
      itemColorDisabled: "transparent",
      itemTextColorHover: link,
      itemTextColorActive: link,
    },
    // Lines get thicker as an icon grows, this size keeps them light
    // 图标越大线条越粗，这个尺寸可以保持线条轻盈
    Empty: { iconSizeMedium: "30px", iconColor: tokens.subtleForeground },
    Tabs: { tabTextColorActiveLine: link, tabTextColorHoverLine: tokens.foreground, barColor: primary },
    Menu: {
      borderRadius: "6px",
      itemHeight: "36px",
      itemTextColor: tokens.foreground,
      itemIconColor: tokens.mutedForeground,
      itemIconColorHover: tokens.foreground,
      itemIconColorCollapsed: tokens.mutedForeground,
      arrowColor: tokens.subtleForeground,
      arrowColorHover: tokens.subtleForeground,
      itemColorHover: tokens.hover,
      itemColorActive: primarySoft,
      itemColorActiveHover: primarySoft,
      itemColorActiveCollapsed: primarySoft,
      itemTextColorActive: link,
      itemTextColorActiveHover: link,
      itemIconColorActive: link,
      itemIconColorActiveHover: link,
      itemTextColorChildActive: link,
      itemTextColorChildActiveHover: link,
      itemIconColorChildActive: link,
      itemIconColorChildActiveHover: link,
      arrowColorChildActive: link,
      arrowColorChildActiveHover: link,
      arrowColorActive: link,
      arrowColorActiveHover: link,
    },
  };
}

/**
 * The status colours only have one shade, the states of a button are told apart by opacity
 * 状态颜色只有一种色阶，按钮的不同状态通过透明度区分
 */
function createStatusColors({ info, success, warning, error }: ThemeTokens): GlobalThemeOverrides["common"] {
  return Object.fromEntries(
    Object.entries({ info, success, warning, error }).flatMap(([type, color]) =>
      ["", "Hover", "Pressed", "Suppl"].map(state => [`${type}Color${state}`, color]),
    ),
  );
}

/**
 * Naive UI writes black on coloured buttons in dark mode. Pick what is readable on each colour instead.
 * Naive UI 在深色模式下会在彩色按钮上使用黑色文字，此处改为根据按钮颜色选择清晰的文字颜色。
 */
function createButtonTextColors(tokens: ThemeTokens): Record<string, string> {
  return Object.fromEntries(COLOR_TYPES.flatMap((type) => {
    const color = getContrastingColor(tokens[type.toLowerCase() as "primary"]);
    return TEXT_STATES.map(state => [`textColor${state}${type}`, color]);
  }));
}
