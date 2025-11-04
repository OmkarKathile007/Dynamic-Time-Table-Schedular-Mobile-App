import React, { useState } from "react";
import { View, ScrollView, Text, TouchableOpacity, Alert } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  useFonts,
  Inter_600SemiBold,
  Inter_400Regular,
  Inter_500Medium,
} from "@expo-google-fonts/inter";
import { useTheme } from "../../utils/theme";
import { useAppStore } from "../../utils/store";
import FormInput from "../../components/FormInput";
import GlowingButton from "../../components/GlowingButton";
import DataList from "../../components/DataList";

/**
 * Add Data Screen - Manage subjects, faculty, rooms, and groups
 * Features: Tab-based forms for each data type with validation and CRUD operations
 * Uses Zustand store for global state management
 */
export default function AddDataScreen() {
  const insets = useSafeAreaInsets();
  const { colors, isDark } = useTheme();
  const [fontsLoaded] = useFonts({
    Inter_600SemiBold,
    Inter_400Regular,
    Inter_500Medium,
  });

  // Global store
  const {
    subjects,
    faculty,
    rooms,
    groups,
    addSubject,
    updateSubject,
    deleteSubject,
    addFaculty,
    updateFaculty,
    deleteFaculty,
    addRoom,
    updateRoom,
    deleteRoom,
    addGroup,
    updateGroup,
    deleteGroup,
  } = useAppStore();

  // State management
  const [activeTab, setActiveTab] = useState("subjects");
  const [editingId, setEditingId] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    code: "",
    capacity: "",
  });

  const [errors, setErrors] = useState({});

  if (!fontsLoaded) return null;

  // Validation function
  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";

    if (activeTab === "subjects" || activeTab === "groups") {
      if (!formData.code.trim()) newErrors.code = "Code is required";
    }

    if (activeTab === "rooms") {
      if (!formData.capacity.trim())
        newErrors.capacity = "Capacity is required";
      if (isNaN(formData.capacity))
        newErrors.capacity = "Capacity must be a number";
    }

    return newErrors;
  };

  // Save/Update handler
  const handleSave = () => {
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const newEntry = {
      name: formData.name,
      description: formData.description,
      ...(formData.code && { code: formData.code }),
      ...(formData.capacity && { capacity: formData.capacity }),
    };

    if (activeTab === "subjects") {
      if (editingId !== null) {
        updateSubject(editingId, newEntry);
      } else {
        addSubject(newEntry);
      }
    } else if (activeTab === "faculty") {
      if (editingId !== null) {
        updateFaculty(editingId, newEntry);
      } else {
        addFaculty(newEntry);
      }
    } else if (activeTab === "rooms") {
      if (editingId !== null) {
        updateRoom(editingId, newEntry);
      } else {
        addRoom(newEntry);
      }
    } else if (activeTab === "groups") {
      if (editingId !== null) {
        updateGroup(editingId, newEntry);
      } else {
        addGroup(newEntry);
      }
    }

    resetForm();
    Alert.alert("Success", `${activeTab} saved successfully!`);
  };

  // Edit handler
  const handleEdit = (id) => {
    let item;
    if (activeTab === "subjects") item = subjects.find((s) => s.id === id);
    else if (activeTab === "faculty") item = faculty.find((f) => f.id === id);
    else if (activeTab === "rooms") item = rooms.find((r) => r.id === id);
    else if (activeTab === "groups") item = groups.find((g) => g.id === id);

    if (item) {
      setFormData({
        name: item.name,
        description: item.description || "",
        code: item.code || "",
        capacity: item.capacity || "",
      });
      setEditingId(id);
    }
  };

  // Delete handler
  const handleDelete = (id) => {
    if (activeTab === "subjects") {
      deleteSubject(id);
    } else if (activeTab === "faculty") {
      deleteFaculty(id);
    } else if (activeTab === "rooms") {
      deleteRoom(id);
    } else if (activeTab === "groups") {
      deleteGroup(id);
    }
    Alert.alert("Deleted", `Item removed successfully`);
  };

  const resetForm = () => {
    setFormData({ name: "", description: "", code: "", capacity: "" });
    setErrors({});
    setEditingId(null);
  };

  const tabs = [
    { key: "subjects", label: "Subjects" },
    { key: "faculty", label: "Faculty" },
    { key: "rooms", label: "Rooms" },
    { key: "groups", label: "Groups" },
  ];

  const getActiveData = () => {
    switch (activeTab) {
      case "subjects":
        return subjects;
      case "faculty":
        return faculty;
      case "rooms":
        return rooms;
      case "groups":
        return groups;
      default:
        return [];
    }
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
            Add Data
          </Text>
          <Text
            style={{
              fontFamily: "Inter_400Regular",
              fontSize: 14,
              color: colors.textSecondary,
            }}
          >
            Manage your schedule components
          </Text>
        </View>

        {/* Tab Navigation */}
        <View
          style={{
            flexDirection: "row",
            marginBottom: 24,
            gap: 8,
            paddingBottom: 12,
            borderBottomWidth: 1,
            borderBottomColor: colors.border,
          }}
        >
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab.key}
              onPress={() => {
                setActiveTab(tab.key);
                resetForm();
              }}
              style={{
                paddingHorizontal: 16,
                paddingVertical: 8,
                borderBottomWidth: activeTab === tab.key ? 2 : 0,
                borderBottomColor: colors.primary,
              }}
            >
              <Text
                style={{
                  fontFamily: "Inter_500Medium",
                  fontSize: 14,
                  color:
                    activeTab === tab.key
                      ? colors.primary
                      : colors.textSecondary,
                }}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Form Section */}
        <View style={{ marginBottom: 32 }}>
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
            {/* Save Button at Top */}
            <View style={{ marginBottom: 20 }}>
              <GlowingButton
                title={editingId !== null ? "Update" : "Save"}
                onPress={handleSave}
                variant={editingId !== null ? "accent" : "primary"}
                size="medium"
              />
            </View>

            <FormInput
              label="Name"
              placeholder="Enter name"
              value={formData.name}
              onChangeText={(text) => {
                setFormData({ ...formData, name: text });
                if (errors.name) setErrors({ ...errors, name: "" });
              }}
              error={errors.name}
            />

            {(activeTab === "subjects" || activeTab === "groups") && (
              <FormInput
                label="Code"
                placeholder="Enter code (e.g., CS101)"
                value={formData.code}
                onChangeText={(text) => {
                  setFormData({ ...formData, code: text });
                  if (errors.code) setErrors({ ...errors, code: "" });
                }}
                error={errors.code}
              />
            )}

            {activeTab === "rooms" && (
              <FormInput
                label="Capacity"
                placeholder="Enter room capacity"
                value={formData.capacity}
                onChangeText={(text) => {
                  setFormData({ ...formData, capacity: text });
                  if (errors.capacity) setErrors({ ...errors, capacity: "" });
                }}
                error={errors.capacity}
              />
            )}

            <FormInput
              label="Description (Optional)"
              placeholder="Add notes or details"
              value={formData.description}
              onChangeText={(text) =>
                setFormData({ ...formData, description: text })
              }
              multiline={true}
              numberOfLines={3}
            />

            {editingId !== null && (
              <TouchableOpacity onPress={resetForm} style={{ marginTop: 12 }}>
                <Text
                  style={{
                    fontFamily: "Inter_500Medium",
                    fontSize: 12,
                    color: colors.error,
                    textAlign: "center",
                  }}
                >
                  Cancel Edit
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Data List */}
        <DataList
          title={activeTab}
          data={getActiveData()}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </ScrollView>
    </View>
  );
}
