import React, { useCallback, useState } from 'react';
import { StyleSheet, Text, type NativeSyntheticEvent, type TextLayoutEventData, type TextStyle, View } from 'react-native';
import { colors, fonts, typography } from '../../../constants/theme';

const MAX_LINES = 2;
// Reserve enough chars at the end of line 2 for "... Показать ещё"
const LABEL_CHAR_BUFFER = 18;

type Props = {
  text: string;
  style?: TextStyle | TextStyle[];
};

export function ExpandableText({ text, style }: Props) {
  const [expanded, setExpanded] = useState(false);
  // null = not yet measured, string = truncated text ready
  const [truncatedText, setTruncatedText] = useState<string | null>(null);

  const onHiddenTextLayout = useCallback(
    (e: NativeSyntheticEvent<TextLayoutEventData>) => {
      const { lines } = e.nativeEvent;
      if (lines.length <= MAX_LINES) return;

      // Join the exact characters from the first two lines as laid out by the engine
      const twoLineContent = lines
        .slice(0, MAX_LINES)
        .map((l) => l.text)
        .join('')
        .replace(/\n/g, '')
        .trimEnd();

      // Trim chars from the end to leave room for "... Показать ещё"
      setTruncatedText(twoLineContent.slice(0, -LABEL_CHAR_BUFFER));
    },
    []
  );

  const expand = useCallback(() => setExpanded(true), []);
  const collapse = useCallback(() => setExpanded(false), []);

  const isTruncated = truncatedText !== null;

  return (
    <View>
      {/* Invisible full-text measurer — out of layout flow */}
      <Text
        style={[style, styles.measurer]}
        onTextLayout={onHiddenTextLayout}
        importantForAccessibility="no"
      >
        {text}
      </Text>

      {expanded ? (
        <Text style={style}>
          {text}
          <Text style={styles.label} onPress={collapse}>
            {'  Свернуть'}
          </Text>
        </Text>
      ) : isTruncated ? (
        // Measured: render manually truncated text + inline label
        <Text style={style}>
          {truncatedText}
          <Text style={styles.label} onPress={expand}>
            {'... Показать ещё'}
          </Text>
        </Text>
      ) : (
        // Before measurement fires: show with numberOfLines to avoid flash
        <Text style={style} numberOfLines={MAX_LINES}>
          {text}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  measurer: {
    position: 'absolute',
    opacity: 0,
    pointerEvents: 'none',
  },
  label: {
    fontFamily: fonts.semibold,
    fontSize: typography.size.sm,
    color: colors.primary,
  },
});
