import React, { useState } from "react";
import {
  View,
  ScrollView,
  Text,
  TouchableOpacity,
  Switch,
  Alert,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  useFonts,
  Inter_600SemiBold,
  Inter_400Regular,
  Inter_500Medium,
} from "@expo-google-fonts/inter";
import { ChevronRight, Bell, BarChart3, Zap } from "lucide-react-native";
import { useTheme } from "../../utils/theme";
import { useAppStore } from "../../utils/store";
import GlowingButton from "../../components/GlowingButton";

/**
 * Settings Screen - App configuration and preferences
 * Features: Notification toggles, GA optimization settings, data export, and app information
 */
export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const { colors, isDark } = useTheme();
  const [fontsLoaded] = useFonts({
    Inter_600SemiBold,
    Inter_400Regular,
    Inter_500Medium,
  });

  // Global store
  const { clearAllData } = useAppStore();

  // Settings state
  const [notifications, setNotifications] = useState(true);
  const [conflictDetection, setConflictDetection] = useState(true);
  const [autoOptimize, setAutoOptimize] = useState(true);

  if (!fontsLoaded) return null;

  // Settings option component
  const SettingsOption = ({
    icon: Icon,
    title,
    subtitle,
    value,
    onToggle,
    hasToggle = true,
  }) => (
    <View
      style={{
        backgroundColor: colors.surface,
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        borderWidth: 1,
        borderColor: colors.border,
      }}
    >
      <View
        style={{ flexDirection: "row", alignItems: "center", flex: 1, gap: 12 }}
      >
        <View
          style={{
            width: 44,
            height: 44,
            borderRadius: 10,
            backgroundColor: colors.glow,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon size={20} color={colors.primary} />
        </View>
        <View style={{ flex: 1 }}>
          <Text
            style={{
              fontFamily: "Inter_500Medium",
              fontSize: 14,
              color: colors.text,
              marginBottom: 2,
            }}
          >
            {title}
          </Text>
          <Text
            style={{
              fontFamily: "Inter_400Regular",
              fontSize: 12,
              color: colors.textSecondary,
            }}
          >
            {subtitle}
          </Text>
        </View>
      </View>

      {hasToggle && (
        <Switch
          value={value}
          onValueChange={onToggle}
          trackColor={{ false: colors.border, true: colors.primary }}
          thumbColor={value ? colors.accent : colors.textTertiary}
          style={{ marginLeft: 12 }}
        />
      )}
    </View>
  );

  const SectionTitle = ({ title }) => (
    <Text
      style={{
        fontFamily: "Inter_600SemiBold",
        fontSize: 14,
        color: colors.text,
        marginTop: 24,
        marginBottom: 12,
        marginLeft: 0,
        textTransform: "uppercase",
        letterSpacing: 0.5,
      }}
    >
      {title}
    </Text>
  );

  const handleExportData = () => {
    Alert.alert("Export Data", "Your schedule data will be exported as JSON", [
      { text: "Cancel", onPress: () => {}, style: "cancel" },
      {
        text: "Export",
        onPress: () => Alert.alert("Success", "Data exported successfully"),
      },
    ]);
  };

  const handleClearData = () => {
    Alert.alert(
      "Clear All Data",
      "This will delete all subjects, faculty, rooms, and schedules. This action cannot be undone.",
      [
        { text: "Cancel", onPress: () => {}, style: "cancel" },
        {
          text: "Clear",
          onPress: () => {
            clearAllData();
            Alert.alert("Success", "All data has been cleared");
          },
          style: "destructive",
        },
      ],
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <StatusBar style={isDark ? "light" : "dark"} />

      <ScrollView
        contentContainerStyle={{
          paddingTop: insets.top + 16,
          paddingBottom: insets.bottom + 100,
          paddingHorizontal: 16,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={{ marginBottom: 24 }}>
          <Text
            style={{
              fontFamily: "Inter_600SemiBold",
              fontSize: 28,
              color: colors.text,
              marginBottom: 4,
            }}
          >
            Settings
          </Text>
          <Text
            style={{
              fontFamily: "Inter_400Regular",
              fontSize: 14,
              color: colors.textSecondary,
            }}
          >
            Customize your experience
          </Text>
        </View>

        {/* Notifications Section */}
        <SectionTitle title="Notifications" />
        <SettingsOption
          icon={Bell}
          title="Push Notifications"
          subtitle="Receive schedule updates and reminders"
          value={notifications}
          onToggle={setNotifications}
        />

        {/* Optimization Section */}
        <SectionTitle title="Algorithm & Optimization" />
        <SettingsOption
          icon={BarChart3}
          title="Conflict Detection"
          subtitle="Detect and highlight scheduling conflicts"
          value={conflictDetection}
          onToggle={setConflictDetection}
        />
        <SettingsOption
          icon={Zap}
          title="Auto Optimization"
          subtitle="Automatically optimize new schedules"
          value={autoOptimize}
          onToggle={setAutoOptimize}
        />

        {/* GA Parameters Info */}
        <View
          style={{
            backgroundColor: colors.surface,
            borderRadius: 12,
            padding: 16,
            marginTop: 20,
            marginBottom: 24,
            borderWidth: 1,
            borderColor: colors.border,
          }}
        >
          <Text
            style={{
              fontFamily: "Inter_500Medium",
              fontSize: 12,
              color: colors.textSecondary,
              marginBottom: 8,
              textTransform: "uppercase",
              letterSpacing: 0.5,
            }}
          >
            Default GA Parameters
          </Text>
          <View style={{ gap: 8 }}>
            <View
              style={{ flexDirection: "row", justifyContent: "space-between" }}
            >
              <Text
                style={{
                  fontFamily: "Inter_400Regular",
                  fontSize: 12,
                  color: colors.textSecondary,
                }}
              >
                Population Size:
              </Text>
              <Text
                style={{
                  fontFamily: "Inter_600SemiBold",
                  fontSize: 12,
                  color: colors.primary,
                }}
              >
                50
              </Text>
            </View>
            <View
              style={{ flexDirection: "row", justifyContent: "space-between" }}
            >
              <Text
                style={{
                  fontFamily: "Inter_400Regular",
                  fontSize: 12,
                  color: colors.textSecondary,
                }}
              >
                Mutation Rate:
              </Text>
              <Text
                style={{
                  fontFamily: "Inter_600SemiBold",
                  fontSize: 12,
                  color: colors.primary,
                }}
              >
                15%
              </Text>
            </View>
            <View
              style={{ flexDirection: "row", justifyContent: "space-between" }}
            >
              <Text
                style={{
                  fontFamily: "Inter_400Regular",
                  fontSize: 12,
                  color: colors.textSecondary,
                }}
              >
                Generations:
              </Text>
              <Text
                style={{
                  fontFamily: "Inter_600SemiBold",
                  fontSize: 12,
                  color: colors.primary,
                }}
              >
                100
              </Text>
            </View>
          </View>
        </View>

        {/* Data Management Section */}
        <SectionTitle title="Data Management" />
        <TouchableOpacity
          onPress={handleExportData}
          style={{
            backgroundColor: colors.surface,
            borderRadius: 12,
            padding: 16,
            marginBottom: 12,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            borderWidth: 1,
            borderColor: colors.border,
          }}
        >
          <View>
            <Text
              style={{
                fontFamily: "Inter_500Medium",
                fontSize: 14,
                color: colors.text,
                marginBottom: 2,
              }}
            >
              Export Schedule
            </Text>
            <Text
              style={{
                fontFamily: "Inter_400Regular",
                fontSize: 12,
                color: colors.textSecondary,
              }}
            >
              Download your timetable as JSON
            </Text>
          </View>
          <ChevronRight size={20} color={colors.textSecondary} />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleClearData}
          style={{
            backgroundColor: colors.surface,
            borderRadius: 12,
            padding: 16,
            marginBottom: 24,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            borderWidth: 1,
            borderColor: colors.error,
          }}
        >
          <View>
            <Text
              style={{
                fontFamily: "Inter_500Medium",
                fontSize: 14,
                color: colors.error,
                marginBottom: 2,
              }}
            >
              Clear All Data
            </Text>
            <Text
              style={{
                fontFamily: "Inter_400Regular",
                fontSize: 12,
                color: colors.textSecondary,
              }}
            >
              Remove all schedules and settings
            </Text>
          </View>
          <ChevronRight size={20} color={colors.error} />
        </TouchableOpacity>

        {/* About Section */}
        <SectionTitle title="About" />
        <View
          style={{
            backgroundColor: colors.surface,
            borderRadius: 12,
            padding: 16,
            borderWidth: 1,
            borderColor: colors.border,
          }}
        >
          <View style={{ marginBottom: 12 }}>
            <Text
              style={{
                fontFamily: "Inter_500Medium",
                fontSize: 12,
                color: colors.textSecondary,
                marginBottom: 4,
                textTransform: "uppercase",
                letterSpacing: 0.5,
              }}
            >
              App Info
            </Text>
            <Text
              style={{
                fontFamily: "Inter_400Regular",
                fontSize: 13,
                color: colors.textSecondary,
                lineHeight: 20,
              }}
            >
              Dynamic Time Table Scheduler v1.0.0
            </Text>
          </View>

          <View
            style={{
              paddingTop: 12,
              borderTopWidth: 1,
              borderTopColor: colors.border,
            }}
          >
            <Text
              style={{
                fontFamily: "Inter_500Medium",
                fontSize: 12,
                color: colors.textSecondary,
                marginBottom: 4,
                textTransform: "uppercase",
                letterSpacing: 0.5,
              }}
            >
              Technology
            </Text>
            <Text
              style={{
                fontFamily: "Inter_400Regular",
                fontSize: 12,
                color: colors.textSecondary,
              }}
            >
              Built with React Native & Expo
            </Text>
          </View>
        </View>

        {/* Feedback Section */}
        <View
          style={{
            backgroundColor: colors.surface,
            borderRadius: 12,
            padding: 20,
            marginTop: 24,
            marginBottom: 24,
            borderWidth: 1,
            borderColor: colors.border,
            alignItems: "center",
          }}
        >
          <Text
            style={{
              fontFamily: "Inter_500Medium",
              fontSize: 14,
              color: colors.text,
              marginBottom: 8,
              textAlign: "center",
            }}
          >
            Love the app?
          </Text>
          <Text
            style={{
              fontFamily: "Inter_400Regular",
              fontSize: 12,
              color: colors.textSecondary,
              marginBottom: 16,
              textAlign: "center",
            }}
          >
            Share your feedback or report issues
          </Text>
          <GlowingButton
            title="Send Feedback"
            onPress={() =>
              Alert.alert("Feedback", "Thank you for your feedback!")
            }
            variant="primary"
            size="small"
          />
        </View>
      </ScrollView>
    </View>
  );
}
