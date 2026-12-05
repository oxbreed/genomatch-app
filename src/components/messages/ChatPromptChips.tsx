import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { FONT_FAMILY, COLORS, SPACING } from '../../theme';
import { CHAT_PROMPTS } from '../../content/chatPrompts';

type Props = {
  onPick: (prompt: string) => void;
  caption?: string;
};

/** Tappable suggestions. The parent fills an input; this component never sends. */
export default function ChatPromptChips({ onPick, caption }: Props) {
  return (
    <View style={styles.wrap}>
      {caption ? <Text style={styles.caption}>{caption}</Text> : null}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        {CHAT_PROMPTS.map((prompt) => (
          <Pressable
            key={prompt}
            onPress={() => onPick(prompt)}
            style={styles.chip}
            accessibilityRole="button"
            accessibilityLabel={`Use this question: ${prompt}`}
          >
            <Text style={styles.text}>{prompt}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: SPACING.sm,
    paddingVertical: SPACING.sm,
  },
  caption: {
    fontFamily: FONT_FAMILY.gothamMedium,
    fontSize: 12,
    letterSpacing: 0.4,
    textTransform: 'uppercase',
    color: COLORS.label,
    paddingHorizontal: SPACING.lg,
  },
  row: {
    gap: SPACING.sm,
    paddingHorizontal: SPACING.lg,
  },
  chip: {
    maxWidth: 260,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    borderRadius: 8,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  text: {
    fontFamily: FONT_FAMILY.gothamBook,
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.ink,
  },
});
