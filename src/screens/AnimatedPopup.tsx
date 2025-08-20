import React, { useEffect, useRef } from 'react';
import { Animated, Modal, Text, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function AnimatedPopup({ visible, message, type, onClose }: {
  visible: boolean;
  message: string;
  type: 'success' | 'error';
  onClose: () => void;
}) {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.timing(opacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start(() => {
        setTimeout(() => {
          Animated.timing(opacity, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
          }).start(onClose);
        }, 1500);
      });
    }
  }, [visible]);

  return (
    <Modal transparent visible={visible} animationType="none">
      <View style={styles.overlay}>
        <Animated.View style={[styles.popup, { opacity, borderColor: type === 'success' ? '#4BB543' : '#FF3B30' }]}> 
          <Ionicons
            name={type === 'success' ? 'checkmark-circle' : 'close-circle'}
            size={40}
            color={type === 'success' ? '#4BB543' : '#FF3B30'}
            style={{ marginBottom: 8 }}
          />
          <Text style={styles.message}>{message}</Text>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  popup: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    minWidth: 220,
    borderWidth: 2,
  },
  message: {
    fontSize: 18,
    color: '#222',
    textAlign: 'center',
  },
});