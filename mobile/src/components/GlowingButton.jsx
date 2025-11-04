import React from "react";
import { TouchableOpacity, Text, Animated } from "react-native";
import { useFonts, Inter_600SemiBold } from "@expo-google-fonts/inter";
import { useTheme } from "../utils/theme";

export default function GlowingButton({
  title,
  onPress,
  variant = "primary",
  size = "medium",
  disabled = false,
}) {
  const { colors } = useTheme();
  const [fontsLoaded] = useFonts({ Inter_600SemiBold });

  const scaleAnim = React.useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  if (!fontsLoaded) return null;

  const getVariantStyles = () => {
    switch (variant) {
      case "primary":
        return {
          backgroundColor: colors.primary,
          textColor: "#FFFFFF",
          shadowColor: colors.primary,
        };
      case "accent":
        return {
          backgroundColor: colors.accent,
          textColor: colors.background,
          shadowColor: colors.accent,
        };
      case "success":
        return {
          backgroundColor: colors.success,
          textColor: colors.background,
          shadowColor: colors.success,
        };
      case "error":
        return {
          backgroundColor: colors.error,
          textColor: "#FFFFFF",
          shadowColor: colors.error,
        };
      default:
        return {
          backgroundColor: colors.primary,
          textColor: "#FFFFFF",
          shadowColor: colors.primary,
        };
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case "small":
        return { paddingVertical: 10, paddingHorizontal: 20, fontSize: 12 };
      case "large":
        return { paddingVertical: 18, paddingHorizontal: 32, fontSize: 16 };
      default:
        return { paddingVertical: 14, paddingHorizontal: 28, fontSize: 14 };
    }
  };

  const variantStyles = getVariantStyles();
  const sizeStyles = getSizeStyles();

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <TouchableOpacity
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled}
        style={{
          backgroundColor: variantStyles.backgroundColor,
          borderRadius: 16,
          paddingVertical: sizeStyles.paddingVertical,
          paddingHorizontal: sizeStyles.paddingHorizontal,
          alignItems: "center",
          justifyContent: "center",
          shadowColor: variantStyles.shadowColor,
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.25,
          shadowRadius: 12,
          elevation: 8,
          opacity: disabled ? 0.5 : 1,
        }}
      >
        <Text
          style={{
            fontFamily: "Inter_600SemiBold",
            fontSize: sizeStyles.fontSize,
            color: variantStyles.textColor,
            letterSpacing: 0.5,
          }}
        >
          {title}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
}
