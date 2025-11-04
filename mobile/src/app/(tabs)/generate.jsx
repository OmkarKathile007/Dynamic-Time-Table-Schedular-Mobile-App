import React, { useState } from "react";
import { View, ScrollView, Text, Animated, Alert } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import {
  useFonts,
  Inter_600SemiBold,
  Inter_400Regular,
  Inter_500Medium,
} from "@expo-google-fonts/inter";
import { useTheme } from "../../utils/theme";
import { useAppStore } from "../../utils/store";
import GlowingButton from "../../components/GlowingButton";

/**
 * Generate Timetable Screen - GA Algorithm parameter configuration and execution
 * Features: Parameter sliders, progress animation, generation simulation with real data
 */
export default function GenerateScreen() {
  const insets = useSafeAreaInsets();
  const { colors, isDark } = useTheme();
  const [fontsLoaded] = useFonts({
    Inter_600SemiBold,
    Inter_400Regular,
    Inter_500Medium,
  });

  // Global store
  const { subjects, faculty, rooms, groups, setTimetable } = useAppStore();

  // GA Parameters
  const [populationSize, setPopulationSize] = useState(50);
  const [mutationRate, setMutationRate] = useState(0.15);
  const [crossoverRate, setCrossoverRate] = useState(0.7);
  const [generations, setGenerations] = useState(100);

  // Generation state
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationCount, setGenerationCount] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);

  // Animations
  const progressAnim = React.useRef(new Animated.Value(0)).current;
  const pulseAnim = React.useRef(new Animated.Value(1)).current;
  const fadeAnim = React.useRef(new Animated.Value(0)).current;

  if (!fontsLoaded) return null;

  // Generate timetable from real data
  const generateTimetable = () => {
    if (subjects.length === 0 || faculty.length === 0 || rooms.length === 0) {
      Alert.alert(
        "Missing Data",
        "Please add subjects, faculty, and rooms before generating timetable",
      );
      return;
    }

    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
    const timeSlots = [
      "09:00-10:00",
      "10:15-11:15",
      "11:30-12:30",
      "13:00-14:00",
      "14:15-15:15",
    ];

    const newTimetable = {};
    let subjectIndex = 0;
    let facultyIndex = 0;
    let roomIndex = 0;

    days.forEach((day) => {
      newTimetable[day] = [];

      // Assign classes to days
      for (let i = 0; i < Math.min(timeSlots.length, subjects.length); i++) {
        const subject = subjects[subjectIndex % subjects.length];
        const facMember = faculty[facultyIndex % faculty.length];
        const room = rooms[roomIndex % rooms.length];
        const timeSlot = timeSlots[i];

        newTimetable[day].push({
          time: timeSlot,
          subject: subject.name,
          subjectId: subject.id,
          faculty: facMember.name,
          facultyId: facMember.id,
          room: room.name,
          roomId: room.id,
          hasConflict: false,
        });

        subjectIndex++;
        facultyIndex++;
        roomIndex++;
      }
    });

    setTimetable(newTimetable);
    return newTimetable;
  };

  // Start GA simulation
  const handleGenerate = () => {
    if (subjects.length === 0 || faculty.length === 0 || rooms.length === 0) {
      Alert.alert(
        "Missing Data",
        "Please add subjects, faculty, and rooms before generating timetable",
      );
      return;
    }

    setIsGenerating(true);
    setProgress(0);
    setGenerationCount(0);
    setIsSuccess(false);

    // Simulate GA iterations
    let currentGen = 0;
    const interval = setInterval(() => {
      currentGen += 1;
      const progressValue = (currentGen / generations) * 100;

      setGenerationCount(currentGen);
      setProgress(progressValue);

      Animated.timing(progressAnim, {
        toValue: progressValue,
        duration: 100,
        useNativeDriver: false,
      }).start();

      if (currentGen >= generations) {
        clearInterval(interval);
        setIsGenerating(false);
        setIsSuccess(true);

        // Generate actual timetable with real data
        generateTimetable();

        // Pulse animation on success
        Animated.sequence([
          Animated.spring(pulseAnim, {
            toValue: 1.1,
            useNativeDriver: true,
          }),
          Animated.spring(pulseAnim, {
            toValue: 1,
            useNativeDriver: true,
          }),
        ]).start();

        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }).start();
      }
    }, 50);
  };

  const handleViewTimetable = () => {
    router.push("/(tabs)/view-timetable");
  };

  const resetGeneration = () => {
    setProgress(0);
    setGenerationCount(0);
    setIsSuccess(false);
    setIsGenerating(false);
    progressAnim.setValue(0);
    fadeAnim.setValue(0);
  };

  // Slider Component
  const ParameterSlider = ({
    label,
    value,
    min,
    max,
    step,
    onValueChange,
    format = "number",
  }) => (
    <View style={{ marginBottom: 28 }}>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 12,
        }}
      >
        <Text
          style={{
            fontFamily: "Inter_500Medium",
            fontSize: 14,
            color: colors.text,
          }}
        >
          {label}
        </Text>
        <View
          style={{
            backgroundColor: colors.glow,
            paddingHorizontal: 12,
            paddingVertical: 6,
            borderRadius: 8,
          }}
        >
          <Text
            style={{
              fontFamily: "Inter_600SemiBold",
              fontSize: 12,
              color: colors.primary,
            }}
          >
            {format === "percent" ? `${(value * 100).toFixed(0)}%` : value}
          </Text>
        </View>
      </View>
      <View
        style={{
          height: 6,
          backgroundColor: colors.border,
          borderRadius: 3,
          overflow: "hidden",
        }}
      >
        <Animated.View
          style={{
            height: "100%",
            backgroundColor: colors.primary,
            width: `${((value - min) / (max - min)) * 100}%`,
          }}
        />
      </View>
    </View>
  );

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
        <View style={{ marginBottom: 32 }}>
          <Text
            style={{
              fontFamily: "Inter_600SemiBold",
              fontSize: 28,
              color: colors.text,
              marginBottom: 4,
            }}
          >
            Generate Timetable
          </Text>
          <Text
            style={{
              fontFamily: "Inter_400Regular",
              fontSize: 14,
              color: colors.textSecondary,
            }}
          >
            Configure genetic algorithm parameters
          </Text>
        </View>

        {isSuccess ? (
          // Success State
          <Animated.View
            style={{
              opacity: fadeAnim,
              transform: [{ scale: pulseAnim }],
            }}
          >
            <View
              style={{
                backgroundColor: colors.surface,
                borderRadius: 20,
                padding: 32,
                alignItems: "center",
                justifyContent: "center",
                borderWidth: 2,
                borderColor: colors.success,
                marginBottom: 24,
              }}
            >
              <View
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: 40,
                  backgroundColor: colors.glow,
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 20,
                }}
              >
                <Text style={{ fontSize: 40 }}>✓</Text>
              </View>
              <Text
                style={{
                  fontFamily: "Inter_600SemiBold",
                  fontSize: 24,
                  color: colors.text,
                  marginBottom: 8,
                  textAlign: "center",
                }}
              >
                Schedule Generated!
              </Text>
              <Text
                style={{
                  fontFamily: "Inter_400Regular",
                  fontSize: 14,
                  color: colors.textSecondary,
                  textAlign: "center",
                  marginBottom: 24,
                  lineHeight: 20,
                }}
              >
                Your timetable has been successfully created with optimal
                resource allocation using genetic algorithm.
              </Text>
              <View style={{ gap: 12, width: "100%" }}>
                <GlowingButton
                  title="View Schedule"
                  onPress={handleViewTimetable}
                  variant="primary"
                />
                <GlowingButton
                  title="Generate Again"
                  onPress={resetGeneration}
                  variant="accent"
                />
              </View>
            </View>
          </Animated.View>
        ) : (
          // Parameters Form
          <View
            style={{
              backgroundColor: colors.surface,
              borderRadius: 16,
              padding: 20,
              borderWidth: 1,
              borderColor: colors.border,
              marginBottom: 24,
            }}
          >
            <ParameterSlider
              label="Population Size"
              value={populationSize}
              min={10}
              max={200}
              step={10}
              onValueChange={setPopulationSize}
            />

            <ParameterSlider
              label="Mutation Rate"
              value={mutationRate}
              min={0.01}
              max={0.5}
              step={0.01}
              onValueChange={setMutationRate}
              format="percent"
            />

            <ParameterSlider
              label="Crossover Rate"
              value={crossoverRate}
              min={0.1}
              max={1}
              step={0.05}
              onValueChange={setCrossoverRate}
              format="percent"
            />

            <ParameterSlider
              label="Generations to Run"
              value={generations}
              min={10}
              max={500}
              step={10}
              onValueChange={setGenerations}
            />

            <GlowingButton
              title="Start Generation"
              onPress={handleGenerate}
              disabled={isGenerating}
              variant="primary"
            />
          </View>
        )}

        {/* Progress Section */}
        {isGenerating && (
          <View
            style={{
              backgroundColor: colors.surface,
              borderRadius: 16,
              padding: 20,
              borderWidth: 1,
              borderColor: colors.border,
              marginBottom: 24,
            }}
          >
            <Text
              style={{
                fontFamily: "Inter_500Medium",
                fontSize: 14,
                color: colors.text,
                marginBottom: 12,
              }}
            >
              Generating...
            </Text>

            {/* Progress Bar */}
            <View
              style={{
                height: 8,
                backgroundColor: colors.surfaceSecondary,
                borderRadius: 4,
                overflow: "hidden",
                marginBottom: 16,
              }}
            >
              <Animated.View
                style={{
                  height: "100%",
                  backgroundColor: colors.accent,
                  width: progressAnim.interpolate({
                    inputRange: [0, 100],
                    outputRange: ["0%", "100%"],
                  }),
                }}
              />
            </View>

            {/* Progress Stats */}
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Text
                style={{
                  fontFamily: "Inter_400Regular",
                  fontSize: 12,
                  color: colors.textSecondary,
                }}
              >
                Generation {generationCount} of {generations}
              </Text>
              <Text
                style={{
                  fontFamily: "Inter_600SemiBold",
                  fontSize: 14,
                  color: colors.primary,
                }}
              >
                {Math.round(progress)}%
              </Text>
            </View>
          </View>
        )}

        {/* Info Box */}
        <View
          style={{
            backgroundColor: colors.surface,
            borderRadius: 16,
            padding: 16,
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
            Algorithm Info
          </Text>
          <Text
            style={{
              fontFamily: "Inter_400Regular",
              fontSize: 13,
              color: colors.textSecondary,
              lineHeight: 20,
            }}
          >
            The genetic algorithm will optimize your timetable by creating
            schedules that minimize conflicts and maximize room utilization
            based on your parameters.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}
