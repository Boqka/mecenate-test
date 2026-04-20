import { StyleSheet } from 'react-native';
import { colors, fonts, radius, spacing, typography } from '../../../constants/theme';

export const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: colors.background,
  },
  listContent: {
    backgroundColor: colors.background,
  },
  footer: {
    paddingVertical: spacing.xl,
    alignItems: 'center',
  },
  centerContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: spacing.xxxl * 2,
    paddingHorizontal: spacing.xl,
  },
  emptyText: {
    fontFamily: fonts.medium,
    fontSize: typography.size.md,
    color: colors.textSecondary,
  },
  errorIllustration: {
    width: 100,
    height: 100,
    marginBottom: spacing.lg,
  },
  errorText: {
    fontFamily: fonts.semibold,
    fontSize: typography.size.md,
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  retryButton: {
    backgroundColor: colors.primary,
    width: '100%',
    borderRadius: 14,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
  },
  retryButtonText: {
    color: colors.textInverse,
    textAlign: 'center',
    fontFamily: fonts.semibold,
    fontSize: typography.size.md,
  },
});
