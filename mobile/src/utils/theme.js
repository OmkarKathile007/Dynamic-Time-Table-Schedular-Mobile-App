import { useColorScheme } from "react-native";

export const useTheme = () => {
  const colorScheme = useColorScheme();

  const colors = {
    light: {
      background: "#FFFFFF",
      surface: "#F5F5F5",
      surfaceSecondary: "#E8E8E8",
      text: "#070728",
      textSecondary: "#8E8E99",
      textTertiary: "rgba(7, 7, 40, 0.5)",
      border: "#E5E7EB",
      primary: "#4A9EAF",
      primaryDark: "#2A7A8A",
      accent: "#00D9FF",
      error: "#FF6B6B",
      success: "#4ADE80",
      warning: "#FBBF24",
      glow: "rgba(74, 158, 175, 0.3)",
    },
    dark: {
      background: "#0F0F1E",
      surface: "#1A1A2E",
      surfaceSecondary: "#252541",
      text: "#FFFFFF",
      textSecondary: "rgba(255, 255, 255, 0.6)",
      textTertiary: "rgba(255, 255, 255, 0.4)",
      border: "#2A2A3E",
      primary: "#4A9EAF",
      primaryDark: "#00D9FF",
      accent: "#00D9FF",
      error: "#FF6B6B",
      success: "#4ADE80",
      warning: "#FBBF24",
      glow: "rgba(0, 217, 255, 0.2)",
    },
  };

  return {
    colors: colors[colorScheme] || colors.dark,
    isDark: colorScheme === "dark",
  };
};
