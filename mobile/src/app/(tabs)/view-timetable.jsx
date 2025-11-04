import React, { useState } from "react";
import {
  View,
  ScrollView,
  Text,
  TouchableOpacity,
  Animated,
  FlatList,
  Alert,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Edit, Trash2 } from "lucide-react-native";
import {
  useFonts,
  Inter_600SemiBold,
  Inter_400Regular,
  Inter_500Medium,
} from "@expo-google-fonts/inter";
import { useTheme } from "../../utils/theme";
import { useAppStore } from "../../utils/store";
import EditClassModal from "../../components/EditClassModal";

/**
 * View Timetable Screen - Display and manage the generated weekly timetable
 * Features: Grid-based layout with editable classes using modal
 */
export default function ViewTimetableScreen() {
  const insets = useSafeAreaInsets();
  const { colors, isDark } = useTheme();
  const [fontsLoaded] = useFonts({
    Inter_600SemiBold,
    Inter_400Regular,
    Inter_500Medium,
  });

  // Global store
  const {
    timetable,
    subjects,
    faculty,
    rooms,
    updateTimetableClass,
    deleteTimetableClass,
  } = useAppStore();

  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  const timeSlots = [
    "09:00-10:00",
    "10:15-11:15",
    "11:30-12:30",
    "13:00-14:00",
    "14:15-15:15",
  ];

  // Modal state
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [selectedClass, setSelectedClass] = useState(null);
  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(null);

  if (!fontsLoaded) return null;

  const handleEditClass = (day, index, classData) => {
    setSelectedDay(day);
    setSelectedIndex(index);
    setSelectedClass(classData);
    setEditModalVisible(true);
  };

  const handleSaveClass = (updatedClass) => {
    if (selectedDay !== null && selectedIndex !== null) {
      updateTimetableClass(selectedDay, selectedIndex, updatedClass);
      setEditModalVisible(false);
      Alert.alert("Success", "Class updated successfully");
    }
  };

  const handleDeleteClass = (day, index) => {
    Alert.alert("Delete Class", "Are you sure you want to delete this class?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        onPress: () => {
          deleteTimetableClass(day, index);
          Alert.alert("Success", "Class deleted successfully");
        },
        style: "destructive",
      },
    ]);
  };

  const ClassCard = ({ classItem, day, index }) => {
    const slideAnim = React.useRef(new Animated.Value(-20)).current;

    React.useEffect(() => {
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 400,
        delay: index * 50,
        useNativeDriver: true,
      }).start();
    }, [slideAnim, index]);

    return (
      <Animated.View
        style={{
          transform: [{ translateX: slideAnim }],
          opacity: slideAnim.interpolate({
            inputRange: [-20, 0],
            outputRange: [0, 1],
          }),
        }}
      >
        <View
          style={{
            backgroundColor: classItem.hasConflict
              ? colors.error
              : colors.surface,
            borderRadius: 12,
            padding: 12,
            marginBottom: 12,
            borderLeftWidth: 4,
            borderLeftColor: classItem.hasConflict
              ? colors.error
              : colors.primary,
            borderWidth: 1,
            borderColor: classItem.hasConflict ? colors.error : colors.border,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 8,
            }}
          >
            <Text
              style={{
                fontFamily: "Inter_600SemiBold",
                fontSize: 13,
                color: colors.text,
              }}
            >
              {classItem.time}
            </Text>
            {classItem.hasConflict && (
              <View
                style={{
                  backgroundColor: colors.error,
                  paddingHorizontal: 8,
                  paddingVertical: 4,
                  borderRadius: 6,
                }}
              >
                <Text
                  style={{
                    fontFamily: "Inter_500Medium",
                    fontSize: 10,
                    color: "#FFFFFF",
                  }}
                >
                  CONFLICT
                </Text>
              </View>
            )}
          </View>

          <Text
            style={{
              fontFamily: "Inter_500Medium",
              fontSize: 13,
              color: colors.text,
              marginBottom: 4,
            }}
          >
            {classItem.subject}
          </Text>

          <View style={{ gap: 4, marginBottom: 12 }}>
            <Text
              style={{
                fontFamily: "Inter_400Regular",
                fontSize: 11,
                color: colors.textSecondary,
              }}
            >
              👨‍🏫 {classItem.faculty}
            </Text>
            <Text
              style={{
                fontFamily: "Inter_400Regular",
                fontSize: 11,
                color: colors.textSecondary,
              }}
            >
              🏛️ {classItem.room}
            </Text>
          </View>

          {/* Action Buttons */}
          <View style={{ flexDirection: "row", gap: 8 }}>
            <TouchableOpacity
              onPress={() => handleEditClass(day, index, classItem)}
              style={{
                flex: 1,
                backgroundColor: colors.primary,
                borderRadius: 8,
                paddingVertical: 8,
                alignItems: "center",
                flexDirection: "row",
                justifyContent: "center",
                gap: 6,
              }}
            >
              <Edit size={14} color="#FFFFFF" />
              <Text
                style={{
                  fontFamily: "Inter_500Medium",
                  fontSize: 11,
                  color: "#FFFFFF",
                }}
              >
                Edit
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => handleDeleteClass(day, index)}
              style={{
                flex: 1,
                backgroundColor: colors.error,
                borderRadius: 8,
                paddingVertical: 8,
                alignItems: "center",
                flexDirection: "row",
                justifyContent: "center",
                gap: 6,
              }}
            >
              <Trash2 size={14} color="#FFFFFF" />
              <Text
                style={{
                  fontFamily: "Inter_500Medium",
                  fontSize: 11,
                  color: "#FFFFFF",
                }}
              >
                Delete
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Animated.View>
    );
  };

  const DayColumn = ({ day, index }) => {
    const dayClasses = timetable[day] || [];
    const scaleAnim = React.useRef(new Animated.Value(0.95)).current;

    React.useEffect(() => {
      Animated.spring(scaleAnim, {
        toValue: 1,
        delay: index * 100,
        useNativeDriver: true,
      }).start();
    }, [scaleAnim, index]);

    return (
      <Animated.View
        style={{
          transform: [{ scale: scaleAnim }],
          flex: 1,
          marginHorizontal: 8,
          marginBottom: 16,
        }}
      >
        <View
          style={{
            backgroundColor: colors.surface,
            borderRadius: 16,
            padding: 16,
            borderWidth: 1,
            borderColor: colors.border,
            minHeight: 500,
          }}
        >
          {/* Day Header */}
          <View
            style={{
              backgroundColor: colors.glow,
              paddingVertical: 12,
              paddingHorizontal: 16,
              borderRadius: 10,
              marginBottom: 16,
              alignItems: "center",
            }}
          >
            <Text
              style={{
                fontFamily: "Inter_600SemiBold",
                fontSize: 14,
                color: colors.primary,
              }}
            >
              {day}
            </Text>
            <Text
              style={{
                fontFamily: "Inter_400Regular",
                fontSize: 11,
                color: colors.textSecondary,
                marginTop: 4,
              }}
            >
              {dayClasses.length} classes
            </Text>
          </View>

          {/* Classes List */}
          {dayClasses.length === 0 ? (
            <View
              style={{
                alignItems: "center",
                justifyContent: "center",
                minHeight: 200,
              }}
            >
              <Text
                style={{
                  fontFamily: "Inter_400Regular",
                  fontSize: 12,
                  color: colors.textSecondary,
                  textAlign: "center",
                }}
              >
                No classes scheduled
              </Text>
            </View>
          ) : (
            <FlatList
              data={dayClasses}
              renderItem={({ item, index }) => (
                <ClassCard classItem={item} day={day} index={index} />
              )}
              keyExtractor={(item, index) => `${day}-${index}`}
              scrollEnabled={false}
            />
          )}
        </View>
      </Animated.View>
    );
  };

  const conflictCount = Object.values(timetable)
    .flat()
    .filter((c) => c.hasConflict).length;
  const totalClasses = Object.values(timetable).flat().length;

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <StatusBar style={isDark ? "light" : "dark"} />

      <ScrollView
        contentContainerStyle={{
          paddingTop: insets.top + 16,
          paddingBottom: insets.bottom + 100,
          paddingHorizontal: 8,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={{ paddingHorizontal: 8, marginBottom: 24 }}>
          <Text
            style={{
              fontFamily: "Inter_600SemiBold",
              fontSize: 28,
              color: colors.text,
              marginBottom: 4,
            }}
          >
            Timetable
          </Text>
          <Text
            style={{
              fontFamily: "Inter_400Regular",
              fontSize: 14,
              color: colors.textSecondary,
            }}
          >
            Weekly schedule (editable)
          </Text>
        </View>

        {totalClasses === 0 ? (
          <View
            style={{
              backgroundColor: colors.surface,
              borderRadius: 16,
              padding: 32,
              alignItems: "center",
              justifyContent: "center",
              borderWidth: 1,
              borderColor: colors.border,
              marginHorizontal: 8,
              minHeight: 300,
            }}
          >
            <Text
              style={{
                fontFamily: "Inter_600SemiBold",
                fontSize: 18,
                color: colors.text,
                marginBottom: 8,
                textAlign: "center",
              }}
            >
              No Timetable Generated
            </Text>
            <Text
              style={{
                fontFamily: "Inter_400Regular",
                fontSize: 13,
                color: colors.textSecondary,
                textAlign: "center",
              }}
            >
              Generate a timetable using the genetic algorithm to see classes
              here.
            </Text>
          </View>
        ) : (
          <>
            {/* Stats Cards */}
            <View
              style={{
                flexDirection: "row",
                gap: 12,
                paddingHorizontal: 8,
                marginBottom: 24,
              }}
            >
              <View
                style={{
                  flex: 1,
                  backgroundColor: colors.surface,
                  borderRadius: 12,
                  padding: 16,
                  borderWidth: 1,
                  borderColor: colors.border,
                  alignItems: "center",
                }}
              >
                <Text
                  style={{
                    fontFamily: "Inter_600SemiBold",
                    fontSize: 20,
                    color: colors.primary,
                    marginBottom: 4,
                  }}
                >
                  {totalClasses}
                </Text>
                <Text
                  style={{
                    fontFamily: "Inter_400Regular",
                    fontSize: 11,
                    color: colors.textSecondary,
                    textAlign: "center",
                  }}
                >
                  Total Classes
                </Text>
              </View>

              <View
                style={{
                  flex: 1,
                  backgroundColor: colors.surface,
                  borderRadius: 12,
                  padding: 16,
                  borderWidth: 1,
                  borderColor: colors.border,
                  alignItems: "center",
                }}
              >
                <Text
                  style={{
                    fontFamily: "Inter_600SemiBold",
                    fontSize: 20,
                    color: conflictCount > 0 ? colors.error : colors.success,
                    marginBottom: 4,
                  }}
                >
                  {conflictCount}
                </Text>
                <Text
                  style={{
                    fontFamily: "Inter_400Regular",
                    fontSize: 11,
                    color: colors.textSecondary,
                    textAlign: "center",
                  }}
                >
                  Conflicts
                </Text>
              </View>

              <View
                style={{
                  flex: 1,
                  backgroundColor: colors.surface,
                  borderRadius: 12,
                  padding: 16,
                  borderWidth: 1,
                  borderColor: colors.border,
                  alignItems: "center",
                }}
              >
                <Text
                  style={{
                    fontFamily: "Inter_600SemiBold",
                    fontSize: 20,
                    color: colors.success,
                    marginBottom: 4,
                  }}
                >
                  {totalClasses > 0
                    ? Math.round(
                        ((totalClasses - conflictCount) / totalClasses) * 100,
                      )
                    : 0}
                  %
                </Text>
                <Text
                  style={{
                    fontFamily: "Inter_400Regular",
                    fontSize: 11,
                    color: colors.textSecondary,
                    textAlign: "center",
                  }}
                >
                  Optimized
                </Text>
              </View>
            </View>

            {/* Days Grid */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={{ marginBottom: 24 }}
              contentContainerStyle={{
                paddingVertical: 8,
              }}
            >
              {days.map((day, index) => (
                <DayColumn key={day} day={day} index={index} />
              ))}
            </ScrollView>

            {/* Legend */}
            <View
              style={{
                backgroundColor: colors.surface,
                borderRadius: 12,
                padding: 16,
                marginHorizontal: 8,
                borderWidth: 1,
                borderColor: colors.border,
              }}
            >
              <Text
                style={{
                  fontFamily: "Inter_500Medium",
                  fontSize: 12,
                  color: colors.textSecondary,
                  marginBottom: 12,
                  textTransform: "uppercase",
                  letterSpacing: 0.5,
                }}
              >
                Legend
              </Text>

              <View style={{ gap: 10 }}>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <View
                    style={{
                      width: 12,
                      height: 12,
                      borderRadius: 2,
                      backgroundColor: colors.primary,
                    }}
                  />
                  <Text
                    style={{
                      fontFamily: "Inter_400Regular",
                      fontSize: 12,
                      color: colors.textSecondary,
                    }}
                  >
                    Normal Schedule
                  </Text>
                </View>

                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <View
                    style={{
                      width: 12,
                      height: 12,
                      borderRadius: 2,
                      backgroundColor: colors.error,
                    }}
                  />
                  <Text
                    style={{
                      fontFamily: "Inter_400Regular",
                      fontSize: 12,
                      color: colors.textSecondary,
                    }}
                  >
                    Conflict Detected
                  </Text>
                </View>
              </View>
            </View>
          </>
        )}
      </ScrollView>

      {/* Edit Modal */}
      <EditClassModal
        visible={editModalVisible}
        classData={selectedClass}
        onClose={() => setEditModalVisible(false)}
        onSave={handleSaveClass}
        subjects={subjects}
        faculty={faculty}
        rooms={rooms}
        timeSlots={timeSlots}
      />
    </View>
  );
}
