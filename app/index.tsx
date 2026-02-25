import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import { LESSONS } from "../constants/lessons";
import { LessonCard } from "../components/LessonCard";
import { SafeAreaView } from "react-native-safe-area-context";
import { BookOpen, Zap, Trophy } from "lucide-react-native";

export default function Dashboard() {
  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      <StatusBar barStyle="light-content" backgroundColor="#0a0c10" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good evening 👋</Text>
            <Text style={styles.headline}>Your Learning Flow</Text>
          </View>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>F</Text>
          </View>
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <BookOpen size={20} color="#00f2fe" />
            <Text style={styles.statValue}>{LESSONS.length}</Text>
            <Text style={styles.statLabel}>Lessons</Text>
          </View>
          <View style={styles.statCard}>
            <Zap size={20} color="#a855f7" />
            <Text style={styles.statValue}>3</Text>
            <Text style={styles.statLabel}>In Progress</Text>
          </View>
          <View style={styles.statCard}>
            <Trophy size={20} color="#f59e0b" />
            <Text style={styles.statValue}>2</Text>
            <Text style={styles.statLabel}>Completed</Text>
          </View>
        </View>

        {/* Featured Banner */}
        <View style={styles.featured}>
          <Text style={styles.featuredLabel}>FEATURED LESSON</Text>
          <Text style={styles.featuredTitle}>{LESSONS[0].title}</Text>
          <Text style={styles.featuredDesc}>{LESSONS[0].description}</Text>
          <TouchableOpacity
            style={styles.featuredButton}
            onPress={() => {}}
            activeOpacity={0.8}
          >
            <Text style={styles.featuredButtonText}>Start Learning →</Text>
          </TouchableOpacity>
          <View
            style={[styles.featuredGlow, { backgroundColor: LESSONS[0].color }]}
          />
        </View>

        {/* Lesson List */}
        <Text style={styles.sectionTitle}>All Lessons</Text>
        {LESSONS.map((lesson) => (
          <LessonCard key={lesson.id} lesson={lesson} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0a0c10",
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
    marginTop: 8,
  },
  greeting: {
    fontSize: 14,
    color: "#6b7280",
    marginBottom: 4,
  },
  headline: {
    fontSize: 26,
    fontWeight: "800",
    color: "#f1f5f9",
    letterSpacing: -0.5,
  },
  avatarCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#00f2fe22",
    borderWidth: 1.5,
    borderColor: "#00f2fe55",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#00f2fe",
  },
  statsRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#141820",
    borderRadius: 14,
    padding: 14,
    alignItems: "center",
    gap: 6,
    borderWidth: 1,
    borderColor: "#1e2530",
  },
  statValue: {
    fontSize: 20,
    fontWeight: "800",
    color: "#f1f5f9",
  },
  statLabel: {
    fontSize: 11,
    color: "#6b7280",
    textAlign: "center",
  },
  featured: {
    backgroundColor: "#141820",
    borderRadius: 20,
    padding: 20,
    marginBottom: 28,
    borderWidth: 1,
    borderColor: "#1e2530",
    overflow: "hidden",
  },
  featuredLabel: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 2,
    color: "#00f2fe",
    marginBottom: 8,
  },
  featuredTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#f1f5f9",
    marginBottom: 8,
  },
  featuredDesc: {
    fontSize: 13,
    color: "#6b7280",
    lineHeight: 20,
    marginBottom: 16,
  },
  featuredButton: {
    backgroundColor: "#00f2fe",
    borderRadius: 30,
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignSelf: "flex-start",
  },
  featuredButtonText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0a0c10",
  },
  featuredGlow: {
    position: "absolute",
    right: -60,
    bottom: -60,
    width: 150,
    height: 150,
    borderRadius: 75,
    opacity: 0.07,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#9ca3af",
    marginBottom: 14,
    letterSpacing: 0.5,
  },
});
