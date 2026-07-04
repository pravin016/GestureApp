import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Button, Linking } from 'react-native';
import { useCameraPermission } from 'react-native-vision-camera';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { AccessibilityService } from '../services/AccessibilityService';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Permissions'>;
};

export function PermissionsScreen({ navigation }: Props) {
  const { hasPermission: hasCameraPermission, requestPermission } = useCameraPermission();
  const [hasAccessibility, setHasAccessibility] = useState(false);

  useEffect(() => {
    checkPermissions();
  }, []);

  const checkPermissions = async () => {
    try {
      const isEnabled = await AccessibilityService.checkAccessibilityPermission();
      setHasAccessibility(isEnabled);
      
      if (hasCameraPermission && isEnabled) {
        navigation.replace('Home');
      }
    } catch (e) {
      console.warn("Failed to check accessibility", e);
    }
  };

  const handleCameraRequest = async () => {
    const granted = await requestPermission();
    if (granted) checkPermissions();
  };

  const handleAccessibilityRequest = () => {
    AccessibilityService.openAccessibilitySettings();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Permissions Required</Text>
      
      <View style={styles.item}>
        <Text style={styles.text}>Camera Permission: {hasCameraPermission ? '✅' : '❌'}</Text>
        {!hasCameraPermission && (
          <Button title="Grant Camera" onPress={handleCameraRequest} />
        )}
      </View>

      <View style={styles.item}>
        <Text style={styles.text}>Accessibility Service: {hasAccessibility ? '✅' : '❌'}</Text>
        {!hasAccessibility && (
          <Button title="Enable Accessibility" onPress={handleAccessibilityRequest} />
        )}
      </View>

      <Button title="Refresh Status" onPress={checkPermissions} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
  },
  item: {
    marginBottom: 20,
    alignItems: 'center',
  },
  text: {
    fontSize: 16,
    marginBottom: 10,
  }
});
