import React, { useState } from "react";
import { View, TextInput, Text, Animated } from "react-native";
import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
} from "@expo-google-fonts/inter";
import { useTheme } from "../utils/theme";

export default function FormInput({
  label,
  placeholder,
  value,
  onChangeText,
  error,
  editable = true,
  multiline = false,
  numberOfLines = 1,
}) {
  const { colors } = useTheme();
  const [fontsLoaded] = useFonts({ Inter_400Regular, Inter_500Medium });
  const [isFocused, setIsFocused] = useState(false);

  const borderColorAnim = React.useRef(new Animated.Value(0)).current;

  const handleFocus = () => {
    setIsFocused(true);
    Animated.timing(borderColorAnim, {
      toValue: 1,
      duration: 200,
      useNativeDriver: false,
    }).start();
  };

  const handleBlur = () => {
    setIsFocused(false);
    Animated.timing(borderColorAnim, {
      toValue: 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  };

  if (!fontsLoaded) return null;

  const borderColor = borderColorAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.border, colors.primary],
  });

  return (
    <View style={{ marginBottom: 16 }}>
      {label && (
        <Text
          style={{
            fontFamily: "Inter_500Medium",
            fontSize: 14,
            color: colors.text,
            marginBottom: 8,
            letterSpacing: 0.3,
          }}
        >
          {label}
        </Text>
      )}
      <Animated.View
        style={{
          borderColor: borderColor,
          borderWidth: 1.5,
          borderRadius: 12,
          overflow: "hidden",
        }}
      >
        <TextInput
          style={{
            backgroundColor: colors.surfaceSecondary,
            color: colors.text,
            paddingVertical: multiline ? 12 : 14,
            paddingHorizontal: 16,
            fontFamily: "Inter_400Regular",
            fontSize: 14,
            minHeight: multiline ? 100 : 48,
          }}
          placeholder={placeholder}
          placeholderTextColor={colors.textTertiary}
          value={value}
          onChangeText={onChangeText}
          editable={editable}
          multiline={multiline}
          numberOfLines={numberOfLines}
          onFocus={handleFocus}
          onBlur={handleBlur}
        />
      </Animated.View>
      {error && (
        <Text
          style={{
            fontFamily: "Inter_400Regular",
            fontSize: 12,
            color: colors.error,
            marginTop: 6,
          }}
        >
          {error}
        </Text>
      )}
    </View>
  );
}
