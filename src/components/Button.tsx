import React from "react";
import { TouchableOpacity, Text } from "react-native";

type Props = {
  title: string;
  onPress: () => void;
};

export default function Button({ title, onPress }: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="bg-brown-600 px-4 py-2 rounded-xl items-center"
    >
      <Text className="text-white font-semibold">{title}</Text>
    </TouchableOpacity>
  );
}
