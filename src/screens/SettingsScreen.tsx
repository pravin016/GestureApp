import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export function SettingsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Gesture Mappings</Text>
      
      <View style={styles.mapping}>
        <Text style={styles.gesture}>Swipe Up</Text>
        <Text style={styles.action}>Scroll Down</Text>
      </View>
      <View style={styles.mapping}>
        <Text style={styles.gesture}>Swipe Down</Text>
        <Text style={styles.action}>Scroll Up</Text>
      </View>
      <View style={styles.mapping}>
        <Text style={styles.gesture}>Pinch</Text>
        <Text style={styles.action}>Tap</Text>
      </View>
      <View style={styles.mapping}>
        <Text style={styles.gesture}>Closed Fist</Text>
        <Text style={styles.action}>Back</Text>
      </View>
      <View style={styles.mapping}>
        <Text style={styles.gesture}>Thumb Up</Text>
        <Text style={styles.action}>Home</Text>
      </View>
      <View style={styles.mapping}>
        <Text style={styles.gesture}>Victory</Text>
        <Text style={styles.action}>Recents</Text>
      </View>

      <Text style={styles.note}>
        * Customization of mappings is coming in a future update.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  mapping: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  gesture: {
    fontSize: 18,
    fontWeight: '600',
  },
  action: {
    fontSize: 18,
    color: '#666',
  },
  note: {
    marginTop: 30,
    fontSize: 14,
    color: '#888',
    fontStyle: 'italic',
  }
});
