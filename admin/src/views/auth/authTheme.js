import { theme as antdTheme } from "antd";

/* The sign-in and register pages use only the brand kit colours (orange #fc6b38,
   navy #09234c, white) in light mode, whatever the dashboard theme is.
   Primary buttons are orange with navy text (5.7:1 contrast). */
export const NAVY = "#09234c";
export const ORANGE = "#fc6b38";
export const LOGIN_THEME = {
  algorithm: antdTheme.defaultAlgorithm,
  token: {
    colorPrimary: ORANGE,
    colorPrimaryHover: ORANGE,
    colorPrimaryActive: ORANGE,
    colorTextLightSolid: NAVY,
    colorLink: NAVY,
    colorLinkHover: NAVY,
    colorText: NAVY,
    colorTextHeading: NAVY,
    colorTextLabel: NAVY,
    colorTextSecondary: "rgba(9, 35, 76, 0.72)",
    colorTextTertiary: "rgba(9, 35, 76, 0.6)",
    colorTextQuaternary: "rgba(9, 35, 76, 0.45)",
    colorTextPlaceholder: "rgba(9, 35, 76, 0.45)",
    colorIcon: "rgba(9, 35, 76, 0.55)",
    colorIconHover: NAVY,
    colorBorder: "rgba(9, 35, 76, 0.2)",
    colorBorderSecondary: "rgba(9, 35, 76, 0.12)",
    colorBgContainer: "#fff",
    colorBgElevated: "#fff",
    colorBgLayout: "#fff",
    colorBgMask: "rgba(9, 35, 76, 0.45)",
    controlOutline: "rgba(252, 107, 56, 0.18)",
  },
  components: {
    Button: { primaryShadow: "none", fontWeight: 700, primaryColor: NAVY },
    Input: {
      hoverBorderColor: "rgba(9, 35, 76, 0.4)",
      activeBorderColor: ORANGE,
      activeShadow: "0 0 0 4px rgba(252, 107, 56, 0.18)",
    },
    Modal: { titleColor: NAVY },
  },
};
