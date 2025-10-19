import React, { ReactNode } from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Gradients } from '@/constants/colors';

interface GradientCardProps {
  children: ReactNode;
  style?: ViewStyle;
  glowIntensity?: 'low' | 'medium' | 'high';
}

export default function GradientCard({ children, style, glowIntensity = 'medium' }: GradientCardProps) {
  const shadowOpacity = glowIntensity === 'low' ? 0.2 : glowIntensity === 'medium' ? 0.3 : 0.4;

  return (
    <View style={[styles.container, { shadowOpacity }, style]}>
      <LinearGradient
        colors={['rgba(139, 92, 246, 0.15)', 'rgba(6, 182, 212, 0.1)']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.border}
      >
        <View style={styles.content}>
          {children}
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    elevation: 6,
  },
  border: {
    padding: 1.5,
    borderRadius: 16,
  },
  content: {
    backgroundColor: Colors.surface,
    borderRadius: 14.5,
    padding: 20,
  },
});