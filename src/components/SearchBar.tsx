import React from "react";
import { View, TextInput } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type Props = {
  placeholder?: string;
};

export default function SearchBar({ placeholder = "Search..." }: Props) {
  return (
    <View className="flex-row items-center bg-gray-100 rounded-xl px-3 py-2">
      <Ionicons name="search-outline" size={20} color="gray" />
      <TextInput placeholder={placeholder} className="ml-2 flex-1" />
    </View>
  );
}
