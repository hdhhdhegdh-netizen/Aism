import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '@/constants/colors';
import GlowButton from './GlowButton';
import GradientCard from './GradientCard';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async () => {
    if (!email) return;
    setLoading(true);
    // TODO: Implement newsletter subscription
    setTimeout(() => {
      setLoading(false);
      setEmail('');
    }, 1000);
  };

  return (
    <GradientCard style={styles.container} glowIntensity="high">
      <View style={styles.iconContainer}>
        <LinearGradient
          colors={[Colors.primary, Colors.accent]}
          style={styles.iconGradient}
        >
          <Ionicons name="mail" size={32} color={Colors.text} />
        </LinearGradient>
      </View>

      <Text style={styles.title}>انضم للنشرة البريدية</Text>
      <Text style={styles.subtitle}>
        احصل على أدوات وأفكار الذكاء الاصطناعي أسبوعياً
      </Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholder="بريدك الإلكتروني"
          placeholderTextColor={Colors.textMuted}
          keyboardType="email-address"
          autoCapitalize="none"
        />
      </View>

      <GlowButton
        onPress={handleSubscribe}
        title="اشترك الآن"
        loading={loading}
        variant="accent"
      />
    </GradientCard>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  iconContainer: {
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: 20,
  },
  iconGradient: {
    width: 64,
    height: 64,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginBottom: 24,
    textAlign: 'center',
  },
  inputContainer: {
    width: '100%',
    marginBottom: 16,
  },
  input: {
    backgroundColor: Colors.backgroundLight,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: Colors.text,
    textAlign: 'right',
  },
});