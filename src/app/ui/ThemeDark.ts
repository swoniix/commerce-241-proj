import type ITheme from "../../features/theme/model/ITheme";
import typographyNunito from "./Typography";

const themeDark: ITheme = {
  colorScheme: {
    primary: "#8b1793",
    onPrimary: "#FEFEFE",
    secondary: "#469317",
    onSecondary: "#FAFAFA",
    tertiary: "#2525AA",
    onTertiary: "#F9F9F9",
    surface: "#071408c2",
    surfaceDim: "#515c52c2",
    surfaceContainerHigh: "#79867ac2",
    onSurface: "#f9f9f9",
    error: "#932717",
    onError: "#FBFBFB",
  },
  typography: typographyNunito,
};

export default themeDark;
