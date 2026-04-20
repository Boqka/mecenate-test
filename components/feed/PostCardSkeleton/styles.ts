import { StyleSheet } from 'react-native';
import { colors, radius, spacing } from '../../../constants/theme';

export const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.sm,
    marginBottom: spacing.md,
    overflow: 'hidden',
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: spacing.sm,
  },
  authorText: {
    flex: 1,
    gap: 6,
  },
  nameLine: {
    height: 12,
    width: '35%',
    borderRadius: radius.sm,
  },
  dateLine: {
    height: 10,
    width: '20%',
    borderRadius: radius.sm,
  },
  cover: {
    width: '100%',
    aspectRatio: 4 / 3,
  },
  body: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
    gap: 6,
  },
  titleLine1: {
    height: 14,
    width: '85%',
    borderRadius: radius.sm,
  },
  titleLine2: {
    height: 14,
    width: '60%',
    borderRadius: radius.sm,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  actionChip: {
    height: 26,
    width: 52,
    borderRadius: radius.full,
  },
});
