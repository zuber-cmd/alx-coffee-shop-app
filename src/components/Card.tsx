import React from "react";
import { View, Text } from "react-native";

type Props = {
  title: string;
  subtitle?: string;
};

export default function Card({ title, subtitle }: Props) {
  return (
    <View className="bg-white shadow p-4 rounded-2xl mb-4">
      <Text className="text-lg font-bold">{title}</Text>
      {subtitle && <Text className="text-gray-500">{subtitle}</Text>}
    </View>
  );
}
