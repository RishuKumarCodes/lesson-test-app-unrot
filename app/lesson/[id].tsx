import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  StatusBar,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { LESSONS, Step } from "../../constants/lessons";
import { SafeAreaView } from "react-native-safe-area-context";
import { ChevronLeft, ChevronRight, Lightbulb } from "lucide-react-native";

// ─── Interactive Area Components ─────────────────────────────────────────────

function ToggleInteractive({ label }: { label: string }) {
  const [enabled, setEnabled] = useState(false);
  return (
    <View style={ia.container}>
      <Text style={ia.hint}>👆 {label}</Text>
      <TouchableOpacity
        style={[ia.toggleBtn, enabled ? ia.toggleOn : ia.toggleOff]}
        onPress={() => setEnabled(!enabled)}
        activeOpacity={0.8}
      >
        <Text
          style={[ia.toggleText, enabled ? ia.toggleTextOn : ia.toggleTextOff]}
        >
          {enabled
            ? "🟢 Enabled — Click to disable"
            : "🔴 Disabled — Click to toggle"}
        </Text>
      </TouchableOpacity>
      <View style={[ia.resultBox, enabled ? ia.resultGood : ia.resultBad]}>
        <Text style={ia.resultText}>
          {enabled
            ? "✅ Enhanced answers with real data"
            : '⚠️ "I think you might need to contact support..."'}
        </Text>
        {!enabled && (
          <Text style={ia.resultSubText}>May hallucinate — no source data</Text>
        )}
      </View>
    </View>
  );
}

function ChipsInteractive({
  label,
  items,
}: {
  label: string;
  items: string[];
}) {
  const [selected, setSelected] = useState<string | null>(null);
  return (
    <View style={ia.container}>
      <Text style={ia.hint}>👆 {label}</Text>
      <View style={ia.chipsGrid}>
        {items.map((item) => (
          <TouchableOpacity
            key={item}
            style={[ia.chip, selected === item && ia.chipSelected]}
            onPress={() => setSelected(item === selected ? null : item)}
            activeOpacity={0.7}
          >
            <Text
              style={[ia.chipText, selected === item && ia.chipTextSelected]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

function InputInteractive({
  label,
  placeholder,
}: {
  label: string;
  placeholder: string;
}) {
  const [text, setText] = useState("");
  return (
    <View style={ia.container}>
      <Text style={ia.hint}>✏️ {label}</Text>
      <TextInput
        style={ia.textInput}
        placeholder={placeholder}
        placeholderTextColor="#4b5563"
        value={text}
        onChangeText={setText}
        multiline
      />
      {text.length > 0 && (
        <View style={ia.resultGood}>
          <Text style={ia.resultText}>✅ "{text}"</Text>
        </View>
      )}
    </View>
  );
}

function ListInteractive({ label, items }: { label: string; items: string[] }) {
  const [stored, setStored] = useState<Set<number>>(new Set());
  const toggle = (i: number) =>
    setStored((prev) => {
      const n = new Set(prev);
      n.has(i) ? n.delete(i) : n.add(i);
      return n;
    });
  return (
    <View style={ia.container}>
      <Text style={ia.hint}>👆 {label}</Text>
      {items.map((item, i) => (
        <TouchableOpacity
          key={i}
          style={[ia.listRow, stored.has(i) && ia.listRowSelected]}
          onPress={() => toggle(i)}
          activeOpacity={0.7}
        >
          <Text style={ia.listDot}>{stored.has(i) ? "●" : "○"}</Text>
          <Text style={[ia.listText, stored.has(i) && ia.listTextSelected]}>
            {item}
          </Text>
          {stored.has(i) && <Text style={ia.listTag}>HNSW</Text>}
        </TouchableOpacity>
      ))}
    </View>
  );
}

// ─── Main Screen ──────────────────────────────────────────────────────────────

export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const lesson = LESSONS.find((l) => l.id === id);
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!lesson) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Lesson not found.</Text>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.errorBack}
        >
          <Text style={[styles.errorBackText, { color: "#00f2fe" }]}>
            ← Go Back
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  const step: Step = lesson.steps[currentIndex];
  const progress = (currentIndex + 1) / lesson.steps.length;

  const goNext = () => {
    if (currentIndex < lesson.steps.length - 1)
      setCurrentIndex(currentIndex + 1);
    else router.back();
  };
  const goPrev = () => {
    if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
    else router.back();
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#0a0c10" />
      <SafeAreaView style={styles.safe} edges={["top", "bottom"]}>
        {/* Top bar */}
        <View style={styles.topBar}>
          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                { width: `${progress * 100}%`, backgroundColor: lesson.color },
              ]}
            />
          </View>
          <View style={styles.topLabels}>
            <Text style={styles.stepLabel}>
              Step {currentIndex + 1} / {lesson.steps.length}
            </Text>
            <Text style={styles.lessonName} numberOfLines={1}>
              {lesson.title}
            </Text>
          </View>

          {/* Dot indicators */}
          <View style={styles.dots}>
            {lesson.steps.map((_, i) => (
              <View
                key={i}
                style={[
                  styles.dot,
                  {
                    backgroundColor:
                      i <= currentIndex ? lesson.color : "#1e2530",
                  },
                  i === currentIndex && [
                    styles.dotActive,
                    { borderColor: lesson.color + "55" },
                  ],
                ]}
              />
            ))}
          </View>
        </View>

        {/* Content card */}
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          key={step.id}
        >
          <View style={styles.card}>
            {/* Subtitle */}
            <Text style={[styles.subtitle, { color: lesson.color }]}>
              {step.subtitle}
            </Text>

            {/* Title */}
            <Text style={styles.title}>{step.title}</Text>

            {/* Body */}
            <Text style={styles.body}>{step.content}</Text>

            {/* Interactive */}
            {step.interactive && (
              <View style={styles.interactiveWrap}>
                {step.interactive.type === "toggle" && (
                  <ToggleInteractive label={step.interactive.label} />
                )}
                {step.interactive.type === "chips" && (
                  <ChipsInteractive
                    label={step.interactive.label}
                    items={step.interactive.items ?? []}
                  />
                )}
                {step.interactive.type === "input" && (
                  <InputInteractive
                    label={step.interactive.label}
                    placeholder={step.interactive.placeholder ?? ""}
                  />
                )}
                {step.interactive.type === "list" && (
                  <ListInteractive
                    label={step.interactive.label}
                    items={step.interactive.items ?? []}
                  />
                )}
              </View>
            )}

            {/* Insight pill */}
            <View
              style={[styles.insightPill, { borderColor: lesson.color + "44" }]}
            >
              <Lightbulb size={14} color={lesson.color} />
              <Text style={[styles.insightText, { color: lesson.color }]}>
                {step.insight}
              </Text>
            </View>
          </View>
        </ScrollView>

        {/* Nav Footer */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.prevBtn}
            onPress={goPrev}
            activeOpacity={0.8}
          >
            <ChevronLeft size={18} color="#9ca3af" />
            <Text style={styles.prevText}>
              {currentIndex === 0 ? "Exit" : "Previous"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.nextBtn, { backgroundColor: lesson.color }]}
            onPress={goNext}
            activeOpacity={0.85}
          >
            <Text style={styles.nextText}>
              {currentIndex === lesson.steps.length - 1 ? "Finish" : "Next"}
            </Text>
            <ChevronRight size={18} color="#0a0c10" />
          </TouchableOpacity>
        </View>

        <Text style={styles.keyHint}>Tap Next / Previous to navigate</Text>
      </SafeAreaView>
    </View>
  );
}

// ─── Interactive Styles ───────────────────────────────────────────────────────
const ia = StyleSheet.create({
  container: {
    gap: 10,
  },
  hint: {
    fontSize: 12,
    color: "#6b7280",
    fontFamily: "monospace",
  },
  toggleBtn: {
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    alignSelf: "flex-start",
  },
  toggleOn: {
    backgroundColor: "#10b98122",
    borderColor: "#10b981",
  },
  toggleOff: {
    backgroundColor: "#10b98122",
    borderColor: "#10b981",
  },
  toggleText: {
    fontSize: 14,
    fontWeight: "600",
  },
  toggleTextOn: { color: "#10b981" },
  toggleTextOff: { color: "#10b981" },
  resultBox: {
    borderRadius: 10,
    padding: 14,
    borderWidth: 1,
    gap: 4,
  },
  resultGood: {
    backgroundColor: "#10b98111",
    borderColor: "#10b98133",
    borderRadius: 10,
    padding: 12,
  },
  resultBad: {
    backgroundColor: "#ef444411",
    borderColor: "#ef444433",
  },
  resultText: {
    fontSize: 13,
    color: "#f1f5f9",
    fontWeight: "500",
  },
  resultSubText: {
    fontSize: 11,
    color: "#ef4444",
  },
  chipsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  chip: {
    backgroundColor: "#1e2530",
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: "#2d3748",
  },
  chipSelected: {
    backgroundColor: "#00f2fe22",
    borderColor: "#00f2fe",
  },
  chipText: {
    fontSize: 13,
    color: "#9ca3af",
  },
  chipTextSelected: {
    color: "#00f2fe",
    fontWeight: "600",
  },
  textInput: {
    backgroundColor: "#1e2530",
    borderRadius: 10,
    padding: 14,
    fontSize: 14,
    color: "#f1f5f9",
    borderWidth: 1,
    borderColor: "#2d3748",
    minHeight: 48,
  },
  listRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#1e2530",
    backgroundColor: "#141820",
    marginBottom: 6,
  },
  listRowSelected: {
    borderColor: "#00f2fe44",
    backgroundColor: "#00f2fe0a",
  },
  listDot: {
    fontSize: 14,
    color: "#6b7280",
    width: 14,
  },
  listText: {
    flex: 1,
    fontSize: 12,
    color: "#9ca3af",
    fontFamily: "monospace",
  },
  listTextSelected: {
    color: "#00f2fe",
  },
  listTag: {
    fontSize: 10,
    color: "#f59e0b",
    fontWeight: "700",
    fontFamily: "monospace",
  },
});

// ─── Main Screen Styles ───────────────────────────────────────────────────────
const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#0a0c10",
  },
  safe: {
    flex: 1,
  },
  errorContainer: {
    flex: 1,
    backgroundColor: "#0a0c10",
    justifyContent: "center",
    alignItems: "center",
  },
  errorText: {
    color: "#9ca3af",
    fontSize: 16,
  },
  errorBack: { marginTop: 16 },
  errorBackText: {
    fontSize: 16,
    fontWeight: "600",
  },
  topBar: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 16,
    gap: 10,
  },
  progressTrack: {
    height: 3,
    backgroundColor: "#1e2530",
    borderRadius: 2,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 2,
  },
  topLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  stepLabel: {
    fontSize: 13,
    color: "#9ca3af",
    fontWeight: "600",
  },
  lessonName: {
    fontSize: 13,
    color: "#6b7280",
    maxWidth: "55%",
    textAlign: "right",
  },
  dots: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  dotActive: {
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 2,
  },
  scroll: { flex: 1 },
  scrollContent: {
    padding: 20,
    paddingBottom: 12,
  },
  card: {
    backgroundColor: "#141820",
    borderRadius: 20,
    padding: 22,
    gap: 14,
    borderWidth: 1,
    borderColor: "#1e2530",
  },
  subtitle: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.5,
    fontFamily: "monospace",
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: "#f1f5f9",
    lineHeight: 32,
  },
  body: {
    fontSize: 15,
    color: "#9ca3af",
    lineHeight: 24,
  },
  interactiveWrap: {
    borderRadius: 14,
    backgroundColor: "#0d1017",
    padding: 16,
    borderWidth: 1,
    borderColor: "#1e2530",
    gap: 10,
  },
  insightPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderWidth: 1,
    borderRadius: 30,
    paddingVertical: 8,
    paddingHorizontal: 14,
    alignSelf: "flex-start",
  },
  insightText: {
    fontSize: 12,
    fontWeight: "600",
    fontFamily: "monospace",
  },
  footer: {
    flexDirection: "row",
    paddingHorizontal: 20,
    paddingVertical: 14,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: "#1a2030",
  },
  prevBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#141820",
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "#1e2530",
  },
  prevText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#9ca3af",
  },
  nextBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 14,
    borderRadius: 30,
  },
  nextText: {
    fontSize: 15,
    fontWeight: "800",
    color: "#0a0c10",
  },
  keyHint: {
    textAlign: "center",
    fontSize: 11,
    color: "#374151",
    paddingBottom: 4,
  },
});
