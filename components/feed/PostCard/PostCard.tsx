import React, { useCallback } from 'react';
import { Image, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useToggleLike } from '../../../hooks/useFeed';
import type { Post } from '../../../types/api';
import { Bone } from '../../ui/Bone';
import { CommentIcon, DonateIcon, HeartIcon } from '../../icons';
import { ExpandableText } from './ExpandableText';
import { styles } from './styles';

type Props = {
  post: Post;
};

function LockedBody() {
  return (
    <View style={lockedStyles.container}>
      <Bone style={lockedStyles.titleShort} />
      <Bone style={lockedStyles.textFull} />
    </View>
  );
}

const lockedStyles = StyleSheet.create({
  container:      { gap: 8, paddingVertical: 4 },
  titleShort:     { height: 26, width: '55%', borderRadius: 22 },
  textFull:       { height: 40, width: '100%', borderRadius: 22, marginTop: 4 },
});

export function PostCard({ post }: Props) {
  const toggleLike = useToggleLike();
  const isPaid = post.tier === 'paid';

  const handleLike = useCallback(() => {
    toggleLike.mutate(post.id);
  }, [post.id, toggleLike]);

  return (
    <View style={styles.card}>
      <View style={styles.authorRow}>
        <Image source={{ uri: post.author.avatarUrl }} style={styles.avatar} />
        <View style={styles.authorMeta}>
          <View style={styles.authorNameRow}>
            <Text style={styles.authorName} numberOfLines={1}>
              {post.author.displayName}
            </Text>
          </View>
        </View>
      </View>

      <View>
        <Image
          source={{ uri: post.coverUrl }}
          style={styles.cover}
          resizeMode="cover"
          blurRadius={isPaid ? 100 : 0}
        />
        {isPaid && (
          <View style={styles.lockedOverlay}>
            <View style={styles.lockedOverlayIcon}>
              <DonateIcon size={40} color="#FFFFFF" />
            </View>
            <Text style={styles.lockedOverlayHint}>
              Контент скрыт пользователем.{'\n'}
              Доступ откроется после доната
            </Text>
            <TouchableOpacity style={styles.subscribeButton} activeOpacity={0.85}>
              <Text style={styles.subscribeButtonText}>Отправить донат</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      <View style={styles.body}>
        {isPaid ? (
          <LockedBody />
        ) : (
          <>
            <Text style={styles.title} numberOfLines={2}>
              {post.title}
            </Text>

            {post.body ? (
              <ExpandableText text={post.body} style={styles.bodyText} />
            ) : null}

            <View style={styles.actions}>
              <Pressable
                onPress={handleLike}
                style={[styles.actionBtn, post.isLiked && styles.actionBtnActive]}
                hitSlop={8}
              >
                <HeartIcon size={24} active={post.isLiked} activeColor="#FFFFFF" />
                <Text style={[styles.actionCount, post.isLiked && styles.actionCountActive]}>
                  {post.likesCount}
                </Text>
              </Pressable>

              <View style={styles.actionBtn}>
                <CommentIcon size={24} />
                <Text style={styles.actionCount}>{post.commentsCount}</Text>
              </View>
            </View>
          </>
        )}
      </View>
    </View>
  );
}
