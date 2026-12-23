import type IColoeScheme from "./IColorScheme";
import type ITypography from "./ITypography";

export default interface ITheme {
  colorScheme: IColoeScheme,
  typography: ITypography,
}
/*
Теми - набори налаштувань оформлення застосунку
які задають його зовнішній вігляд кольориб стилі текстів тощо
*/