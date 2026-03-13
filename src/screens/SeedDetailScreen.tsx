import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function SeedDetailScreen() {
  return (
    <View style={styles.container}>
      <Text>Seed Detail Screen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
