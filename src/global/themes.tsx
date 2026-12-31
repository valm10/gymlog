/** App-wide colours, spacing and corner sizes. */
const theme = {
  colors: {
    // Brand
    primary: "#C2410C", // deep orange: white text on it passes WCAG AA (5.2:1)
    orangeLight: "#FF944D",
    orangeDark: "#CC5500",
    onPrimary: "#FFFFFF", // text/icons on top of the primary colour

    // Surfaces
    background: "#F1F7FA",
    bgScreen: "#F1F7FA", // older name for background, kept for existing screens
    surface: "#FFFFFF", // cards, sheets, inputs
    surfaceAlt: "#FAFAFA",
    secondary: "#FFFFFF",

    // Text
    text: "#111111",
    textMuted: "rgba(0,0,0,0.6)",

    // Lines and states
    border: "rgba(0,0,0,0.08)",
    lightGray: "#D7D8D7",
    gray: "gray",
    tipBackground: "#FFF4EC",
    tipText: "#9A3E00",
  },
  spacing: { xs: 4, sm: 8, md: 12, lg: 16, xl: 24 },
  radius: { sm: 8, md: 12, lg: 16 },
};

export default theme;
