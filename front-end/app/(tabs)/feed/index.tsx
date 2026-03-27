import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import ArticleCard from "../../../components/ArticleCard";
import { layout, theme } from "../../../constants/theme";
import { DUMMY_ARTICLES } from "../../../data/dummyData";
import { Article } from "../../../types";

async function fetchLatestNews(): Promise<Article[]> {
  const res = await fetch("http://localhost:8000/feed");
  if (!res.ok) throw new Error("Failed to fetch");
  return res.json();
}

export default function FeedScreen() {
  const router = useRouter();
  const isWeb = Platform.OS === "web";

  const [articles, setArticles] = useState<Article[]>(DUMMY_ARTICLES);
  const [loading, setLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  const [error, setError] = useState<string | null>(null);

  const handleRefresh = async () => {
    if (loading) return;
    setLoading(true);
    setError(null);
    try {
      const fresh = await fetchLatestNews();
      setArticles(fresh);
      setLastUpdated(new Date());
    } catch (e) {
      setError("Could not fetch latest news. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const timeLabel = lastUpdated.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const ListHeader = () => (
    <View style={styles.refreshRow}>
      <Text style={styles.lastUpdated}>
        {loading ? "Fetching latest news..." : `Updated at ${timeLabel}`}
      </Text>
      <TouchableOpacity
        style={[styles.refreshButton, loading && styles.refreshButtonDisabled]}
        onPress={handleRefresh}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator size="small" color={theme.white} />
        ) : (
          <Text style={styles.refreshButtonText}>⟳ Refresh</Text>
        )}
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={[styles.inner, isWeb && styles.innerWeb]}>
        {/* Header, hidden on web  */}
        {!isWeb && (
          <View style={styles.header}>
            <Text style={styles.headerTitle}>AI Brain 🧠</Text>
            <Text style={styles.headerSubtitle}>AI news in plain English</Text>
          </View>
        )}

        {error && (
          <View style={styles.errorBanner}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        <FlatList
          data={articles}
          keyExtractor={(item: Article) => item.id}
          contentContainerStyle={styles.list}
          ListHeaderComponent={<ListHeader />}
          renderItem={({ item }) => (
            <ArticleCard
              article={item}
              onPress={() => router.push(`/(tabs)/feed/${item.id}`)}
            />
          )}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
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
    marginBottom: 8,
  },
  headerTitle: {
    color: theme.white,
    fontSize: 32,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    color: theme.darkGrey,
    fontSize: 14,
    marginTop: 4,
  },
  refreshRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 4,
    paddingTop: 16,
    paddingBottom: 12,
  },
  lastUpdated: {
    color: theme.darkGrey,
    fontSize: 13,
  },
  refreshButton: {
    backgroundColor: theme.purple,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
    minWidth: 96,
    alignItems: "center",
  },
  refreshButtonDisabled: {
    opacity: 0.6,
  },
  refreshButtonText: {
    color: theme.white,
    fontSize: 14,
    fontWeight: "600",
  },
  errorBanner: {
    backgroundColor: "#3a1a1a",
    borderWidth: 1,
    borderColor: "#7a2a2a",
    borderRadius: 10,
    padding: 12,
    margin: 16,
  },
  errorText: {
    color: "#ff6b6b",
    fontSize: 14,
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
});
