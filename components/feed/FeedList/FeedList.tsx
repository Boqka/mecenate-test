import { observer } from 'mobx-react-lite';
import React, { useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  RefreshControl,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, spacing } from '../../../constants/theme';
import { useFeed } from '../../../hooks/useFeed';
import type { Post } from '../../../types/api';
import { PostCard } from '../PostCard';
import { PostCardSkeleton } from '../PostCardSkeleton';
import { styles } from './styles';

const SKELETON_COUNT = 4;
const SKELETONS = Array.from({ length: SKELETON_COUNT }, (_, i) => i);

function Footer({ visible }: { visible: boolean }) {
  if (!visible) return null;
  return (
    <View style={styles.footer}>
      <ActivityIndicator color={colors.primary} />
    </View>
  );
}

function Empty() {
  return (
    <View style={styles.centerContainer}>
      <Text style={styles.emptyText}>Публикаций пока нет</Text>
    </View>
  );
}

function ErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <View style={styles.centerContainer}>
      <Image
        source={require('../../../assets/error-illustration.png')}
        style={styles.errorIllustration}
        resizeMode="contain"
      />
      <Text style={styles.errorText}>Не удалось загрузить публикации</Text>
      <TouchableOpacity style={styles.retryButton} onPress={onRetry} activeOpacity={0.8}>
        <Text style={styles.retryButtonText}>Повторить</Text>
      </TouchableOpacity>
    </View>
  );
}

export const FeedList = observer(function FeedList() {
  const insets = useSafeAreaInsets();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const { data, isLoading, isError, refetch, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useFeed();

  const posts = useMemo(
    () => data?.pages.flatMap((page) => page.data.posts) ?? [],
    [data]
  );

  const contentStyle = useMemo(
    () => [
      styles.listContent,
      { paddingTop: insets.top + spacing.lg, paddingBottom: insets.bottom + spacing.xl },
    ],
    [insets.top, insets.bottom]
  );

  const loadingPaddingTop = insets.top + spacing.lg;

  const handleRefresh = useCallback(async () => {
    setIsRefreshing(true);
    try {
      await refetch();
    } finally {
      setIsRefreshing(false);
    }
  }, [refetch]);

  const keyExtractor = useCallback((item: Post) => item.id, []);

  const renderItem = useCallback(({ item }: { item: Post }) => <PostCard post={item} />, []);

  const onEndReached = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) fetchNextPage();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  if (isLoading) {
    return (
      <View style={[styles.loadingContainer, { paddingTop: loadingPaddingTop }]}>
        {SKELETONS.map((i) => (
          <PostCardSkeleton key={i} />
        ))}
      </View>
    );
  }

  if (isError) {
    return (
      <View style={[styles.loadingContainer, { paddingTop: loadingPaddingTop }]}>
        <ErrorState onRetry={refetch} />
      </View>
    );
  }

  return (
    <FlatList
      data={posts}
      keyExtractor={keyExtractor}
      renderItem={renderItem}
      contentContainerStyle={contentStyle}
      ListEmptyComponent={Empty}
      ListFooterComponent={<Footer visible={isFetchingNextPage} />}
      onEndReached={onEndReached}
      onEndReachedThreshold={0.5}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl
          refreshing={isRefreshing}
          onRefresh={handleRefresh}
          tintColor={colors.primary}
          colors={[colors.primary]}
        />
      }
    />
  );
});
