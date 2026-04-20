import React from 'react';
import { StyleSheet, View } from 'react-native';
import { FeedList } from '../components/feed';
import { colors } from '../constants/theme';

export default function FeedScreen() {
  return (
    <View style={styles.container}>
      <FeedList />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
