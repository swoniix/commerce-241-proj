import type ITypography from "../../features/theme/model/ITypography";

const normal: React.CSSProperties = {
  fontFamily: '"Nunito Sans", sans-serif',
  fontVariationSettings: "'width' 100, 'wght' 400",
  fontOpticalSizing: 'auto',
  fontWeight: 400,
  fontStyle: 'normal',
}

const emphasized: React.CSSProperties = {
  fontFamily: '"Nunito Sans", sans-serif',
  fontVariationSettings: "'width' 100, 'wght' 400",
  fontOpticalSizing: 'auto',
  fontWeight: 500,
  fontStyle: 'normal',
}

const headlineMediumSize: React.CSSProperties = {
  fontSize: '20pt',
  letterSpacing: '0pt',
  lineHeight: '26pt',
}
const typographyNunito: ITypography = {
  bodySmall: {
    ...normal,
    fontSize: '12pt',
    letterSpacing: '0.4pt',
    lineHeight: '16pt',
  },
  bodyMedium: {
    ...normal,
    fontSize: '14pt',
    letterSpacing: '0.25pt',
    lineHeight: '20pt',
  },
  headlineMedium: {
    ...normal, ...headlineMediumSize
  },
  headlineMediumEmphasized: {
    ...emphasized, ...headlineMediumSize
  }
}

const typographyPlayfair: ITypography = {
  bodySmall: {
    ...normal,
    fontFamily: '"Playfair Display", serif',
    fontSize: '12pt',
    letterSpacing: '0.4pt',
    lineHeight: '16pt',
  },
  bodyMedium: {
    ...normal,
    fontFamily: '"Playfair Display", serif',
    fontSize: '14pt',
    letterSpacing: '0.25pt',
    lineHeight: '20pt',
  },
  headlineMedium: {
    ...normal,
    fontFamily: '"Playfair Display", serif',
    ...headlineMediumSize,
  },
  headlineMediumEmphasized: {
    ...emphasized,
    fontFamily: '"Playfair Display", serif',
    ...headlineMediumSize,
  },
};

export { typographyPlayfair };
export default typographyNunito;
