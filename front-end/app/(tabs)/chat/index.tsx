import React, { useRef, useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { layout, theme } from "../../../constants/theme";
import { ChatMessage } from "../../../types";

export default function ChatScreen() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "0",
      role: "assistant",
      content:
        "Hi! Ask me anything about the latest AI news. I'll explain it in plain English 🧠",
    },
  ]);
  const [input, setInput] = useState("");
  const listRef = useRef<FlatList>(null);
  const isWeb = Platform.OS === "web";

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim(),
    };

    const botMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content:
        "Great question! The RAG backend is coming soon — I'll answer using real recent AI articles. Stay tuned 🚀",
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
    setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 100);
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={90}
      >
        {/* Centering wrapper */}
        <View style={[styles.inner, isWeb && styles.innerWeb]}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Ask AI Brain 🧠</Text>
            <Text style={styles.headerSubtitle}>
              Ask anything about recent AI news
            </Text>
          </View>

          <FlatList
            ref={listRef}
            data={messages}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.messageList}
            renderItem={({ item }) => (
              <View
                style={[
                  styles.bubble,
                  item.role === "user" ? styles.userBubble : styles.botBubble,
                ]}
              >
                <Text
                  style={[
                    styles.bubbleText,
                    item.role === "user" ? styles.userText : styles.botText,
                  ]}
                >
                  {item.content}
                </Text>
              </View>
            )}
          />

          <View style={styles.inputRow}>
            <TextInput
              style={styles.input}
              value={input}
              onChangeText={setInput}
              placeholder="Ask about AI news..."
              placeholderTextColor={theme.darkGrey}
              onSubmitEditing={sendMessage}
              returnKeyType="send"
            />
            <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
              <Text style={styles.sendText}>→</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: {
    flex: 1,
    backgroundColor: theme.background,
  },
  inner: {
    flex: 1,
  },
  innerWeb: {
    maxWidth: layout.maxWidth,
    width: "100%",
    alignSelf: "center",
    paddingHorizontal: layout.webPadding,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 32,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
  },
  headerTitle: {
    color: theme.white,
    fontSize: 22,
    fontWeight: "800",
  },
  headerSubtitle: {
    color: theme.darkGrey,
    fontSize: 13,
    marginTop: 2,
  },
  messageList: {
    padding: 16,
  },
  bubble: {
    maxWidth: "80%",
    borderRadius: 16,
    padding: 14,
    marginBottom: 8,
  },
  userBubble: {
    backgroundColor: theme.purple,
    alignSelf: "flex-end",
  },
  botBubble: {
    backgroundColor: theme.card,
    alignSelf: "flex-start",
    borderWidth: 1,
    borderColor: theme.border,
  },
  bubbleText: {
    fontSize: 15,
    lineHeight: 22,
  },
  userText: { color: theme.white },
  botText: { color: theme.text },
  inputRow: {
    flexDirection: "row",
    padding: 12,
    gap: 10,
    borderTopWidth: 1,
    borderTopColor: theme.border,
  },
  input: {
    flex: 1,
    backgroundColor: theme.card,
    borderRadius: 12,
    padding: 14,
    color: theme.white,
    fontSize: 15,
    borderWidth: 1,
    borderColor: theme.border,
  },
  sendButton: {
    backgroundColor: theme.purple,
    borderRadius: 12,
    width: 48,
    alignItems: "center",
    justifyContent: "center",
  },
  sendText: {
    color: theme.white,
    fontSize: 20,
    fontWeight: "700",
  },
});
