const palette = {
  neutral900: "#FFFFFF",
  neutral800: "#F4F2F1",
  neutral700: "#D7CEC9",
  neutral600: "#B6ACA6",
  neutral500: "#978F8A",
  neutral400: "#564E4A",
  neutral300: "#3C3836",
  neutral200: "#191015",
  neutral100: "#000000",

  primary50: "#FFF5F3",
  primary100: "#FFE8E5",
  primary200: "#FFD4CE",
  primary300: "#FFB8AD",
  primary400: "#FF957A",
  primary500: "#FF5533",
  primary550: "#D93626",
  primary600: "#E64433",
  primary700: "#CC3322",
  primary800: "#B32211",
  primary900: "#991100",

  secondary50: "#F0F4F8",
  secondary100: "#D9E2EC",
  secondary200: "#BCCCDC",
  secondary300: "#9FB3C8",
  secondary400: "#829AB1",
  secondary500: "#627D98",
  secondary600: "#486581",
  secondary700: "#334E68",
  secondary800: "#1a2c49",
  secondary900: "#102A43",
  secondary950: "#0A1929",

  accent500: "#FFEED4",
  accent400: "#FFE1B2",
  accent300: "#FDD495",
  accent200: "#FBC878",
  accent100: "#FFBB50",

  angry100: "#F2D6CD",
  angry500: "#C03403",

  overlay20: "rgba(25, 16, 21, 0.2)",
  overlay50: "rgba(25, 16, 21, 0.5)",
} as const

export const colors = {
  palette,
  transparent: "rgba(0, 0, 0, 0)",
  text: palette.neutral800,
  textDim: palette.neutral600,
  background: palette.neutral200,
  border: palette.neutral400,
  tint: palette.primary500,
  primary: palette.primary500,
  secondary: palette.secondary800,
  tintInactive: palette.neutral300,
  separator: palette.neutral300,
  error: palette.angry500,
  errorBackground: palette.angry100,
  /**
   * Primary background color for prominent surfaces with white text.
   */
  primaryBackground: palette.primary550,
} as const
