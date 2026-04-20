import type {
  ApiError,
  LikeResponse,
  PostTier,
  PostsResponse,
} from '../types/api';

const BASE_URL = 'https://k8s.mectest.ru/test-app';

async function request<T>(
  path: string,
  authHeader: Record<string, string>,
  init?: RequestInit
): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...authHeader,
    },
    ...init,
  });

  const json = (await res.json()) as T | ApiError;

  if (!res.ok || !(json as { ok: boolean }).ok) {
    throw new Error((json as ApiError).error?.message ?? `HTTP ${res.status}`);
  }

  return json as T;
}

type FetchPostsParams = {
  cursor: string | null;
  tier?: PostTier | null;
  authHeader: Record<string, string>;
};

export async function fetchPosts({
  cursor,
  tier,
  authHeader,
}: FetchPostsParams): Promise<PostsResponse> {
  const params = new URLSearchParams({ limit: '10' });
  if (cursor) params.set('cursor', cursor);
  if (tier) params.set('tier', tier);

  return request<PostsResponse>(`/posts?${params.toString()}`, authHeader);
}

type ToggleLikeParams = {
  postId: string;
  authHeader: Record<string, string>;
};

export async function toggleLike({
  postId,
  authHeader,
}: ToggleLikeParams): Promise<LikeResponse> {
  return request<LikeResponse>(`/posts/${postId}/like`, authHeader, {
    method: 'POST',
  });
}

