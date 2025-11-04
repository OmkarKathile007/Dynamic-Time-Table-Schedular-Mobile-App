import React, { useState } from "react";
import {
  View,
  Text,
  Modal,
  ScrollView,
  TouchableOpacity,
  Alert,
  Animated,
} from "react-native";
import {
  useFonts,
  Inter_600SemiBold,
  Inter_400Regular,
  Inter_500Medium,
} from "@expo-google-fonts/inter";
import { X } from "lucide-react-native";
import { useTheme } from "../utils/theme";
import FormInput from "./FormInput";
import GlowingButton from "./GlowingButton";

/**
 * Edit Class Modal - Allows editing of scheduled classes
 * Features: Edit subject, faculty, room, time slot with dropdowns
 */
export default function EditClassModal({
  visible,
  classData,
  onClose,
  onSave,
  subjects,
  faculty,
  rooms,
  timeSlots,
}) {
  const { colors } = useTheme();
  const [fontsLoaded] = useFonts({
    Inter_600SemiBold,
    Inter_400Regular,
    Inter_500Medium,
  });

  const [formData, setFormData] = useState(classData || {});
  const [showSubjectDropdown, setShowSubjectDropdown] = useState(false);
  const [showFacultyDropdown, setShowFacultyDropdown] = useState(false);
  const [showRoomDropdown, setShowRoomDropdown] = useState(false);
  const [showTimeDropdown, setShowTimeDropdown] = useState(false);

  React.useEffect(() => {
    if (classData) {
      setFormData(classData);
    }
  }, [classData, visible]);

  if (!fontsLoaded) return null;

  const handleSave = () => {
    if (
      !formData.subject ||
      !formData.faculty ||
      !formData.room ||
      !formData.time
    ) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }
    onSave(formData);
  };

  const DropdownOption = ({ label, onPress }) => (
    <TouchableOpacity
      onPress={onPress}
      style={{
        paddingHorizontal: 12,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
      }}
    >
      <Text
        style={{
          fontFamily: "Inter_400Regular",
          fontSize: 13,
          color: colors.text,
        }}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      {/* Overlay */}
      <TouchableOpacity
        style={{
          flex: 1,
          backgroundColor: "rgba(0, 0, 0, 0.5)",
        }}
        activeOpacity={1}
        onPress={onClose}
      >
        {/* Modal Content */}
        <TouchableOpacity
          activeOpacity={1}
          onPress={(e) => e.stopPropagation()}
          style={{
            flex: 1,
            justifyContent: "center",
            paddingHorizontal: 16,
          }}
        >
          <View
            style={{
              backgroundColor: colors.surface,
              borderRadius: 20,
              padding: 20,
              borderWidth: 1,
              borderColor: colors.border,
              maxHeight: "90%",
            }}
          >
            {/* Header */}
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 20,
              }}
            >
              <Text
                style={{
                  fontFamily: "Inter_600SemiBold",
                  fontSize: 20,
                  color: colors.text,
                }}
              >
                Edit Class
              </Text>
              <TouchableOpacity onPress={onClose}>
                <X size={24} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>

            {/* Form */}
            <ScrollView
              showsVerticalScrollIndicator={false}
              style={{ marginBottom: 20 }}
            >
              {/* Time Slot */}
              <View style={{ marginBottom: 16 }}>
                <Text
                  style={{
                    fontFamily: "Inter_500Medium",
                    fontSize: 12,
                    color: colors.textSecondary,
                    marginBottom: 8,
                  }}
                >
                  TIME SLOT
                </Text>
                <TouchableOpacity
                  onPress={() => setShowTimeDropdown(!showTimeDropdown)}
                  style={{
                    backgroundColor: colors.surfaceSecondary,
                    borderRadius: 10,
                    padding: 12,
                    borderWidth: 1,
                    borderColor: colors.border,
                  }}
                >
                  <Text
                    style={{
                      fontFamily: "Inter_400Regular",
                      fontSize: 14,
                      color: formData.time ? colors.text : colors.textSecondary,
                    }}
                  >
                    {formData.time || "Select time slot"}
                  </Text>
                </TouchableOpacity>
                {showTimeDropdown && (
                  <View
                    style={{
                      backgroundColor: colors.surface,
                      borderRadius: 10,
                      marginTop: 8,
                      borderWidth: 1,
                      borderColor: colors.border,
                      maxHeight: 200,
                    }}
                  >
                    <ScrollView nestedScrollEnabled>
                      {timeSlots?.map((slot, idx) => (
                        <DropdownOption
                          key={idx}
                          label={slot}
                          onPress={() => {
                            setFormData({ ...formData, time: slot });
                            setShowTimeDropdown(false);
                          }}
                        />
                      ))}
                    </ScrollView>
                  </View>
                )}
              </View>

              {/* Subject */}
              <View style={{ marginBottom: 16 }}>
                <Text
                  style={{
                    fontFamily: "Inter_500Medium",
                    fontSize: 12,
                    color: colors.textSecondary,
                    marginBottom: 8,
                  }}
                >
                  SUBJECT
                </Text>
                <TouchableOpacity
                  onPress={() => setShowSubjectDropdown(!showSubjectDropdown)}
                  style={{
                    backgroundColor: colors.surfaceSecondary,
                    borderRadius: 10,
                    padding: 12,
                    borderWidth: 1,
                    borderColor: colors.border,
                  }}
                >
                  <Text
                    style={{
                      fontFamily: "Inter_400Regular",
                      fontSize: 14,
                      color: formData.subject
                        ? colors.text
                        : colors.textSecondary,
                    }}
                  >
                    {formData.subject || "Select subject"}
                  </Text>
                </TouchableOpacity>
                {showSubjectDropdown && (
                  <View
                    style={{
                      backgroundColor: colors.surface,
                      borderRadius: 10,
                      marginTop: 8,
                      borderWidth: 1,
                      borderColor: colors.border,
                      maxHeight: 200,
                    }}
                  >
                    <ScrollView nestedScrollEnabled>
                      {subjects?.length === 0 ? (
                        <View style={{ padding: 12 }}>
                          <Text
                            style={{
                              fontFamily: "Inter_400Regular",
                              fontSize: 12,
                              color: colors.textSecondary,
                            }}
                          >
                            No subjects added yet
                          </Text>
                        </View>
                      ) : (
                        subjects?.map((subject, idx) => (
                          <DropdownOption
                            key={idx}
                            label={subject.name}
                            onPress={() => {
                              setFormData({
                                ...formData,
                                subject: subject.name,
                                subjectId: subject.id,
                              });
                              setShowSubjectDropdown(false);
                            }}
                          />
                        ))
                      )}
                    </ScrollView>
                  </View>
                )}
              </View>

              {/* Faculty */}
              <View style={{ marginBottom: 16 }}>
                <Text
                  style={{
                    fontFamily: "Inter_500Medium",
                    fontSize: 12,
                    color: colors.textSecondary,
                    marginBottom: 8,
                  }}
                >
                  FACULTY
                </Text>
                <TouchableOpacity
                  onPress={() => setShowFacultyDropdown(!showFacultyDropdown)}
                  style={{
                    backgroundColor: colors.surfaceSecondary,
                    borderRadius: 10,
                    padding: 12,
                    borderWidth: 1,
                    borderColor: colors.border,
                  }}
                >
                  <Text
                    style={{
                      fontFamily: "Inter_400Regular",
                      fontSize: 14,
                      color: formData.faculty
                        ? colors.text
                        : colors.textSecondary,
                    }}
                  >
                    {formData.faculty || "Select faculty"}
                  </Text>
                </TouchableOpacity>
                {showFacultyDropdown && (
                  <View
                    style={{
                      backgroundColor: colors.surface,
                      borderRadius: 10,
                      marginTop: 8,
                      borderWidth: 1,
                      borderColor: colors.border,
                      maxHeight: 200,
                    }}
                  >
                    <ScrollView nestedScrollEnabled>
                      {faculty?.length === 0 ? (
                        <View style={{ padding: 12 }}>
                          <Text
                            style={{
                              fontFamily: "Inter_400Regular",
                              fontSize: 12,
                              color: colors.textSecondary,
                            }}
                          >
                            No faculty added yet
                          </Text>
                        </View>
                      ) : (
                        faculty?.map((fac, idx) => (
                          <DropdownOption
                            key={idx}
                            label={fac.name}
                            onPress={() => {
                              setFormData({
                                ...formData,
                                faculty: fac.name,
                                facultyId: fac.id,
                              });
                              setShowFacultyDropdown(false);
                            }}
                          />
                        ))
                      )}
                    </ScrollView>
                  </View>
                )}
              </View>

              {/* Room */}
              <View style={{ marginBottom: 16 }}>
                <Text
                  style={{
                    fontFamily: "Inter_500Medium",
                    fontSize: 12,
                    color: colors.textSecondary,
                    marginBottom: 8,
                  }}
                >
                  ROOM
                </Text>
                <TouchableOpacity
                  onPress={() => setShowRoomDropdown(!showRoomDropdown)}
                  style={{
                    backgroundColor: colors.surfaceSecondary,
                    borderRadius: 10,
                    padding: 12,
                    borderWidth: 1,
                    borderColor: colors.border,
                  }}
                >
                  <Text
                    style={{
                      fontFamily: "Inter_400Regular",
                      fontSize: 14,
                      color: formData.room ? colors.text : colors.textSecondary,
                    }}
                  >
                    {formData.room || "Select room"}
                  </Text>
                </TouchableOpacity>
                {showRoomDropdown && (
                  <View
                    style={{
                      backgroundColor: colors.surface,
                      borderRadius: 10,
                      marginTop: 8,
                      borderWidth: 1,
                      borderColor: colors.border,
                      maxHeight: 200,
                    }}
                  >
                    <ScrollView nestedScrollEnabled>
                      {rooms?.length === 0 ? (
                        <View style={{ padding: 12 }}>
                          <Text
                            style={{
                              fontFamily: "Inter_400Regular",
                              fontSize: 12,
                              color: colors.textSecondary,
                            }}
                          >
                            No rooms added yet
                          </Text>
                        </View>
                      ) : (
                        rooms?.map((room, idx) => (
                          <DropdownOption
                            key={idx}
                            label={room.name}
                            onPress={() => {
                              setFormData({
                                ...formData,
                                room: room.name,
                                roomId: room.id,
                              });
                              setShowRoomDropdown(false);
                            }}
                          />
                        ))
                      )}
                    </ScrollView>
                  </View>
                )}
              </View>
            </ScrollView>

            {/* Actions */}
            <View style={{ gap: 12 }}>
              <GlowingButton
                title="Save Changes"
                onPress={handleSave}
                variant="primary"
              />
              <TouchableOpacity
                onPress={onClose}
                style={{
                  paddingVertical: 12,
                  borderRadius: 10,
                  alignItems: "center",
                  backgroundColor: colors.surfaceSecondary,
                }}
              >
                <Text
                  style={{
                    fontFamily: "Inter_500Medium",
                    fontSize: 14,
                    color: colors.textSecondary,
                  }}
                >
                  Cancel
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
}
