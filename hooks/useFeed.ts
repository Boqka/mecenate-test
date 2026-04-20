import { useInfiniteQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchPosts, toggleLike } from '../services/api';
import { useAuthStore, useFeedStore } from '../stores';
import type { PostsResponse } from '../types/api';

export const FEED_QUERY_KEY = ['feed'] as const;

export function useFeed() {
  const auth = useAuthStore();
  const feed = useFeedStore();

  return useInfiniteQuery({
    queryKey: [...FEED_QUERY_KEY, feed.tierFilter],
    queryFn: ({ pageParam }) =>
      fetchPosts({
        cursor: pageParam,
        tier: feed.tierFilter,
        authHeader: auth.authHeader,
      }),
    initialPageParam: null as string | null,
    getNextPageParam: (lastPage: PostsResponse) =>
      lastPage.data.hasMore ? lastPage.data.nextCursor : undefined,
    staleTime: 30_000,
    retry: 2,
  });
}

function patchPostInCache(
  old: { pages: PostsResponse[] } | undefined,
  postId: string,
  patch: Partial<{ isLiked: boolean; likesCount: number }>
): { pages: PostsResponse[] } | undefined {
  if (!old) return old;
  return {
    ...old,
    pages: old.pages.map((page) => ({
      ...page,
      data: {
        ...page.data,
        posts: page.data.posts.map((p) => (p.id === postId ? { ...p, ...patch } : p)),
      },
    })),
  };
}

export function useToggleLike() {
  const auth = useAuthStore();
  const feed = useFeedStore();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (postId: string) => toggleLike({ postId, authHeader: auth.authHeader }),

    onMutate: (postId) => {
      const queryKey = [...FEED_QUERY_KEY, feed.tierFilter];

      // Snapshot before any changes — used for rollback on error
      const snapshot = queryClient.getQueryData(queryKey);

      // Update cache synchronously — components re-render on next frame
      queryClient.setQueryData(
        queryKey,
        (old: { pages: PostsResponse[] } | undefined) => {
          if (!old) return old;
          const allPosts = old.pages.flatMap((p) => p.data.posts);
          const post = allPosts.find((p) => p.id === postId);
          if (!post) return old;
          return patchPostInCache(old, postId, {
            isLiked: !post.isLiked,
            likesCount: post.isLiked ? post.likesCount - 1 : post.likesCount + 1,
          });
        }
      );

      // Cancel in-flight refetches so they don't overwrite the optimistic update
      void queryClient.cancelQueries({ queryKey: FEED_QUERY_KEY });

      return { snapshot, queryKey };
    },

    onSuccess: (result, postId, context) => {
      // Sync with authoritative server values
      queryClient.setQueryData(
        context.queryKey,
        (old: { pages: PostsResponse[] } | undefined) =>
          patchPostInCache(old, postId, result.data)
      );
    },

    onError: (_err, _postId, context) => {
      if (context?.snapshot) {
        queryClient.setQueryData(context.queryKey, context.snapshot);
      }
    },
  });
}
