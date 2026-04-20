import { StyleSheet } from 'react-native';
import { colors, fonts, radius, spacing, typography } from '../../../constants/theme';

export const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.sm,
    marginBottom: spacing.lg,
    overflow: 'hidden',
  },

  // ── Author ──
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    backgroundColor: colors.skeleton,
    marginRight: spacing.sm,
  },
  authorMeta: {
    flex: 1,
  },
  authorNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  authorName: {
    fontFamily: fonts.bold,
    fontSize: typography.size.md,
    color: colors.textPrimary,
    lineHeight: typography.size.xl
  },
  date: {
    fontFamily: fonts.medium,
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 1,
  },

  // ── Cover ──
  cover: {
    width: '100%',
    height: 393,
    backgroundColor: colors.skeleton,
  },
  lockedOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.lockedOverlay,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.xl,
  },
  lockedOverlayIcon: {
    borderRadius: 10,
    backgroundColor: colors.primary,
    padding: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lockedOverlayHint: {
    color: colors.textInverse,
    fontFamily: fonts.medium,
    fontSize: typography.size.md,
    lineHeight: typography.size.xl,
  },
  subscribeButton: {
    marginTop: spacing.xs,
    backgroundColor: colors.primary,
    borderRadius: 14,
    paddingHorizontal: 56,
    paddingVertical: spacing.sm,
  },
  subscribeButtonText: {
    color: colors.textInverse,
    fontFamily: fonts.semibold,
    fontSize: typography.size.md,
    lineHeight: typography.size.xxl,
  },

  // ── Body ──
  body: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: typography.size.md,
    color: colors.textPrimary,
    lineHeight: typography.size.md * typography.lineHeight.tight,
    marginBottom: spacing.xs,
  },
  bodyText: {
    fontFamily: fonts.medium,
    fontSize: typography.size.sm,
    color: colors.textPrimary,
    lineHeight: typography.size.sm * typography.lineHeight.normal,
    marginBottom: spacing.sm,
  },

  // ── Actions ──
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginTop: spacing.sm,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.full,
    backgroundColor: colors.borderLight,
  },
  actionBtnActive: {
    backgroundColor: colors.likeActive,
  },
  actionCount: {
    fontFamily: fonts.bold,
    fontSize: typography.size.sm,
    color: colors.textSecondary,
    lineHeight: typography.size.lg,
  },
  actionCountActive: {
    color: colors.textInverse,
  },
});
