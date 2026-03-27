import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { Platform, StyleSheet, View } from "react-native";
import WebHeader from "../../components/WebHeader";
import { theme } from "../../constants/theme";

export default function TabsLayout() {
  const isWeb = Platform.OS === "web";

  return (
    <View style={styles.container}>
      <WebHeader />

      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: isWeb
            ? { display: "none" }
            : {
                backgroundColor: theme.card,
                borderTopColor: theme.border,
              },
          tabBarActiveTintColor: theme.purple,
          tabBarInactiveTintColor: theme.darkGrey,
        }}
      >
        <Tabs.Screen
          name="feed"
          options={{
            title: "Feed",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="newspaper-outline" size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="chat"
          options={{
            title: "Ask AI",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="chatbubble-outline" size={size} color={color} />
            ),
          }}
        />
      </Tabs>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
  },
});
