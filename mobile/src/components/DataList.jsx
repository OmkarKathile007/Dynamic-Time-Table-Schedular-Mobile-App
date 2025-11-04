import React from "react";
import { View, Text, TouchableOpacity, FlatList, Animated } from "react-native";
import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
} from "@expo-google-fonts/inter";
import { Trash2, Edit } from "lucide-react-native";
import { useTheme } from "../utils/theme";

export default function DataList({
  title,
  data,
  onEdit,
  onDelete,
  renderItem,
}) {
  const { colors } = useTheme();
  const [fontsLoaded] = useFonts({ Inter_400Regular, Inter_500Medium });

  if (!fontsLoaded) return null;

  const defaultRenderItem = ({ item, index }) => (
    <Animated.View
      style={{
        backgroundColor: colors.surfaceSecondary,
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        borderLeftWidth: 4,
        borderLeftColor: colors.primary,
      }}
    >
      <View style={{ flex: 1 }}>
        <Text
          style={{
            fontFamily: "Inter_500Medium",
            fontSize: 14,
            color: colors.text,
            marginBottom: 4,
          }}
        >
          {item.name}
        </Text>
        {item.description && (
          <Text
            style={{
              fontFamily: "Inter_400Regular",
              fontSize: 12,
              color: colors.textSecondary,
            }}
          >
            {item.description}
          </Text>
        )}
      </View>
      <View style={{ flexDirection: "row", gap: 12 }}>
        <TouchableOpacity
          onPress={() => onEdit(index)}
          style={{
            padding: 8,
            borderRadius: 8,
            backgroundColor: colors.surface,
          }}
        >
          <Edit size={18} color={colors.primary} />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => onDelete(index)}
          style={{
            padding: 8,
            borderRadius: 8,
            backgroundColor: colors.surface,
          }}
        >
          <Trash2 size={18} color={colors.error} />
        </TouchableOpacity>
      </View>
    </Animated.View>
  );

  return (
    <View style={{ marginBottom: 24 }}>
      {title && (
        <Text
          style={{
            fontFamily: "Inter_500Medium",
            fontSize: 14,
            color: colors.textSecondary,
            marginBottom: 12,
            letterSpacing: 0.5,
            textTransform: "uppercase",
          }}
        >
          {title}
        </Text>
      )}
      {data.length === 0 ? (
        <View
          style={{
            backgroundColor: colors.surfaceSecondary,
            borderRadius: 12,
            padding: 24,
            alignItems: "center",
            justifyContent: "center",
            minHeight: 100,
          }}
        >
          <Text
            style={{
              fontFamily: "Inter_400Regular",
              fontSize: 14,
              color: colors.textSecondary,
            }}
          >
            No {title?.toLowerCase()} added yet
          </Text>
        </View>
      ) : (
        <FlatList
          data={data}
          renderItem={renderItem || defaultRenderItem}
          keyExtractor={(item, index) => `${title}-${index}`}
          scrollEnabled={false}
        />
      )}
    </View>
  );
}
