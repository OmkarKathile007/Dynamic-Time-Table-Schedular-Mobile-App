import React from "react";
import { Tabs } from "expo-router";
import { Home, Plus, Zap, Calendar, Settings } from "lucide-react-native";
import { useTheme } from "../../utils/theme";

/**
 * Tab Layout - Bottom navigation structure for main app sections
 * Screens: Home, Add Data, Generate, View Timetable, Settings
 */
export default function TabLayout() {
  const { colors } = useTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopWidth: 1,
          borderTopColor: colors.border,
          paddingTop: 4,
          paddingBottom: 8,
          height: 60,
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarLabelStyle: {
          fontSize: 11,
          marginTop: -4,
          fontWeight: "500",
        },
      }}
    >
      {/* Home Tab */}
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => <Home color={color} size={24} />,
        }}
      />

      {/* Add Data Tab */}
      <Tabs.Screen
        name="add-data"
        options={{
          title: "Add Data",
          tabBarIcon: ({ color, size }) => <Plus color={color} size={24} />,
        }}
      />

      {/* Generate Tab */}
      <Tabs.Screen
        name="generate"
        options={{
          title: "Generate",
          tabBarIcon: ({ color, size }) => <Zap color={color} size={24} />,
        }}
      />

      {/* View Timetable Tab */}
      <Tabs.Screen
        name="view-timetable"
        options={{
          title: "Schedule",
          tabBarIcon: ({ color, size }) => <Calendar color={color} size={24} />,
        }}
      />

      {/* Settings Tab */}
      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
          tabBarIcon: ({ color, size }) => <Settings color={color} size={24} />,
        }}
      />
    </Tabs>
  );
}
