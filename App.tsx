import { StatusBar } from "expo-status-bar";
import { SafeAreaView, Text } from "react-native";

export default function App() {
  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-white">
      <Text className="text-xl font-bold text-brown-600">
        Coffee Shop App ☕
      </Text>
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}
