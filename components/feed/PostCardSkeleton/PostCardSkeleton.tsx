import React from 'react';
import { View } from 'react-native';
import { Bone } from '../../ui/Bone';
import { styles } from './styles';

export function PostCardSkeleton() {
  return (
    <View style={styles.card}>
      <View style={styles.authorRow}>
        <Bone style={styles.avatar} />
        <View style={styles.authorText}>
          <Bone style={styles.nameLine} />
          <Bone style={styles.dateLine} />
        </View>
      </View>

      <Bone style={styles.cover} />

      <View style={styles.body}>
        <Bone style={styles.titleLine1} />
        <Bone style={styles.titleLine2} />
        <View style={styles.actionsRow}>
          <Bone style={styles.actionChip} />
          <Bone style={styles.actionChip} />
        </View>
      </View>
    </View>
  );
}
