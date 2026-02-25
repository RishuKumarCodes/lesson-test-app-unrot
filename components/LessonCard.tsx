import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { Lesson } from "../constants/lessons";
import { ChevronRight, Clock } from "lucide-react-native";

interface LessonCardProps {
  lesson: Lesson;
}

export const LessonCard = ({ lesson }: LessonCardProps) => {
  const router = useRouter();

  const handlePress = () => {
    router.push(`/lesson/${lesson.id}`);
  };

  const levelColors: Record<string, string> = {
    Beginner: "#10b981",
    Intermediate: "#f59e0b",
    Advanced: "#ef4444",
  };

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={handlePress}
      activeOpacity={0.75}
    >
      <View style={[styles.accent, { backgroundColor: lesson.color }]} />
      <View style={styles.content}>
        <View style={styles.topRow}>
          <Text
            style={[styles.levelBadge, { color: levelColors[lesson.level] }]}
          >
            {lesson.level.toUpperCase()}
          </Text>
          <View style={styles.durationBadge}>
            <Clock size={11} color="#6b7280" />
            <Text style={styles.durationText}>{lesson.duration}</Text>
          </View>
        </View>
        <Text style={styles.title}>{lesson.title}</Text>
        <Text style={styles.description} numberOfLines={2}>
          {lesson.description}
        </Text>
        <View style={styles.footer}>
          <Text style={styles.stepsText}>{lesson.stepCount} steps</Text>
          <View style={styles.startRow}>
            <Text style={[styles.startText, { color: lesson.color }]}>
              Start
            </Text>
            <ChevronRight size={14} color={lesson.color} />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#141820",
    borderRadius: 16,
    marginBottom: 14,
    flexDirection: "row",
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#1e2530",
  },
  accent: {
    width: 4,
    borderRadius: 0,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  levelBadge: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1,
  },
  durationBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  durationText: {
    fontSize: 12,
    color: "#6b7280",
  },
  title: {
    fontSize: 17,
    fontWeight: "700",
    color: "#f1f5f9",
    marginBottom: 6,
  },
  description: {
    fontSize: 13,
    color: "#6b7280",
    lineHeight: 19,
    marginBottom: 14,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  stepsText: {
    fontSize: 12,
    color: "#374151",
  },
  startRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  startText: {
    fontSize: 13,
    fontWeight: "600",
  },
});
