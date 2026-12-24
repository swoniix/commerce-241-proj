import type ITheme from "../../features/theme/model/ITheme";
import typographyNunito from "./Typography";

const themeLight: ITheme = {
  colorScheme: {
    primary: "rgb(129, 20, 20)",
    onPrimary: "snow",
    secondary: "rgb(21, 91, 59)",
    onSecondary: "snow",
    tertiary: "rgb(208, 47, 32)",
    onTertiary: "snow",
    surface: "rgb(242, 228, 209)",
    surfaceDim: "rgb(85, 85, 85)",
    surfaceContainerHigh: "rgb(238, 204, 174)",
    onSurface: "#232f3e",
    error: "rgb(208, 47, 32)",
    onError: "snow",
  },
  typography: typographyNunito,
};

export default themeLight;
