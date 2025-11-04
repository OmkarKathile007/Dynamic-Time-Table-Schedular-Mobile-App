import React, { useEffect } from "react";
import { View, ScrollView, Text, Animated } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Plus, Settings, Zap, Calendar } from "lucide-react-native";
import {
  useFonts,
  InstrumentSans_700Bold,
  Inter_400Regular,
} from "@expo-google-fonts/instrument-sans";
import { useTheme } from "../../utils/theme";
import HomeActionCard from "../../components/HomeActionCard";

/**
 * Home Screen - Main landing page with navigation to core features
 * Features: 4 action cards with smooth animations for Add Data, Generate, View, and Settings
 */
export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { colors, isDark } = useTheme();
  const [fontsLoaded] = useFonts({ InstrumentSans_700Bold, Inter_400Regular });

  const fadeAnim = React.useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  if (!fontsLoaded) return null;

  const actions = [
    {
      title: "Add Data",
      subtitle: "Subjects, Faculty & Rooms",
      icon: Plus,
      onPress: () => router.push("/(tabs)/add-data"),
      delay: 200,
    },
    {
      title: "Generate",
      subtitle: "Run GA Algorithm",
      icon: Zap,
      onPress: () => router.push("/(tabs)/generate"),
      delay: 400,
    },
    {
      title: "View Schedule",
      subtitle: "Weekly Timetable",
      icon: Calendar,
      onPress: () => router.push("/(tabs)/view-timetable"),
      delay: 600,
    },
    {
      title: "Settings",
      subtitle: "App Preferences",
      icon: Settings,
      onPress: () => router.push("/(tabs)/settings"),
      delay: 800,
    },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <StatusBar style={isDark ? "light" : "dark"} />

      <Animated.ScrollView
        style={{ flex: 1, opacity: fadeAnim }}
        contentContainerStyle={{
          paddingTop: insets.top + 20,
          paddingBottom: insets.bottom + 100,
          paddingHorizontal: 16,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Section */}
        <View style={{ marginBottom: 40 }}>
          <Text
            style={{
              fontFamily: "InstrumentSans_700Bold",
              fontSize: 42,
              color: colors.text,
              lineHeight: 50,
              marginBottom: 8,
            }}
          >
            Time Table{"\n"}Scheduler
          </Text>
          <Text
            style={{
              fontFamily: "Inter_400Regular",
              fontSize: 14,
              color: colors.textSecondary,
              lineHeight: 22,
            }}
          >
            Create intelligent schedules with advanced genetic algorithms
          </Text>
        </View>

        {/* Action Grid */}
        <View style={{ gap: 16 }}>
          {actions.map((action, index) => (
            <View
              key={index}
              style={{
                width: "100%",
              }}
            >
              <HomeActionCard
                title={action.title}
                subtitle={action.subtitle}
                icon={action.icon}
                onPress={action.onPress}
                delay={action.delay}
              />
            </View>
          ))}
        </View>

        {/* Info Section */}
        <View
          style={{
            backgroundColor: colors.surface,
            borderRadius: 16,
            padding: 20,
            marginTop: 32,
            borderWidth: 1,
            borderColor: colors.border,
          }}
        >
          <Text
            style={{
              fontFamily: "Inter_400Regular",
              fontSize: 13,
              color: colors.textSecondary,
              lineHeight: 20,
            }}
          >
            Welcome to Dynamic Time Table Scheduler! Start by adding subjects,
            faculty members, and classrooms. Then use our intelligent genetic
            algorithm to generate conflict-free schedules automatically.
          </Text>
        </View>
      </Animated.ScrollView>
    </View>
  );
}
