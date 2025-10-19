import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Gradients } from '@/constants/colors';
import { useMarketplace } from '@/hooks/useMarketplace';
import ProductCard from '@/components/ProductCard';
import GlowButton from '@/components/GlowButton';
import GradientCard from '@/components/GradientCard';
import type { MoodType } from '@/types/marketplace';

const { width } = Dimensions.get('window');

const moods = [
  { id: 'focus' as MoodType, icon: 'flash', label: 'تركيز', color: Colors.primary },
  { id: 'calm' as MoodType, icon: 'leaf', label: 'هدوء', color: Colors.secondary },
  { id: 'creative' as MoodType, icon: 'color-palette', label: 'إبداع', color: Colors.accent },
  { id: 'productive' as MoodType, icon: 'rocket', label: 'إنتاجية', color: Colors.primaryLight },
  { id: 'growth' as MoodType, icon: 'trending-up', label: 'نمو', color: Colors.secondaryLight },
];

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { featuredProducts, loading } = useMarketplace();
  const [selectedMood, setSelectedMood] = useState<MoodType | null>(null);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <LinearGradient
        colors={[Colors.background, Colors.backgroundLight]}
        style={styles.gradient}
      >
        <ScrollView 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Hero Section */}
          <View style={styles.hero}>
            <View style={styles.heroContent}>
              <Text style={styles.heroTitle}>
                افتح الوصول إلى{'\n'}
                <Text style={styles.heroTitleGradient}>قوة الذكاء الاصطناعي</Text>
              </Text>
              <Text style={styles.heroSubtitle}>
                ابدأ رحلتك مع Gemini Pro – اشتراك سنوي فقط بـ 250 جنيه مصري
              </Text>
              <View style={styles.heroButtons}>
                <GlowButton
                  onPress={() => {}}
                  title="ابدأ الآن"
                  variant="primary"
                  style={styles.heroButton}
                />
              </View>
            </View>

            {/* Animated Background Text */}
            <View style={styles.backgroundTextContainer}>
              <Text style={styles.backgroundText}>Focus • Growth • Creativity</Text>
            </View>
          </View>

          {/* Mood Selector */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>اختر حالتك ودع الذكاء يرشح لك الأفضل</Text>
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.moodsContainer}
            >
              {moods.map((mood) => (
                <TouchableOpacity
                  key={mood.id}
                  onPress={() => setSelectedMood(mood.id)}
                  activeOpacity={0.7}
                >
                  <LinearGradient
                    colors={
                      selectedMood === mood.id
                        ? [mood.color, Colors.primary]
                        : ['rgba(26, 26, 36, 0.8)', 'rgba(18, 18, 26, 0.6)']
                    }
                    style={[
                      styles.moodCard,
                      selectedMood === mood.id && styles.moodCardActive,
                    ]}
                  >
                    <Ionicons 
                      name={mood.icon as any} 
                      size={28} 
                      color={selectedMood === mood.id ? Colors.text : Colors.textSecondary} 
                    />
                    <Text 
                      style={[
                        styles.moodLabel,
                        selectedMood === mood.id && styles.moodLabelActive,
                      ]}
                    >
                      {mood.label}
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Featured Products */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="star" size={24} color={Colors.primary} />
              <Text style={styles.sectionTitle}>المنتجات المميزة</Text>
            </View>
            {loading ? (
              <Text style={styles.loadingText}>جاري التحميل...</Text>
            ) : (
              featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            )}
          </View>

          {/* Daily Tools */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>أدوات يومية ذكية</Text>
            <GradientCard style={styles.toolCard}>
              <View style={styles.toolHeader}>
                <Ionicons name="bulb" size={32} color={Colors.accent} />
                <Text style={styles.toolTitle}>نصيحة AI اليوم</Text>
              </View>
              <Text style={styles.toolText}>
                استخدم Gemini Pro لتحليل البيانات الكبيرة وتحويلها إلى رؤى قابلة للتنفيذ بكفاءة عالية
              </Text>
            </GradientCard>
          </View>

        </ScrollView>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  gradient: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 32,
  },
  hero: {
    paddingHorizontal: 24,
    paddingVertical: 48,
    position: 'relative',
  },
  heroContent: {
    zIndex: 1,
  },
  heroTitle: {
    fontSize: 36,
    fontWeight: '800',
    color: Colors.text,
    marginBottom: 16,
    textAlign: 'right',
    lineHeight: 44,
  },
  heroTitleGradient: {
    color: Colors.primary,
  },
  heroSubtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginBottom: 32,
    textAlign: 'right',
    lineHeight: 24,
  },
  heroButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  heroButton: {
    flex: 1,
  },
  backgroundTextContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    opacity: 0.05,
  },
  backgroundText: {
    fontSize: 48,
    fontWeight: '900',
    color: Colors.text,
    textAlign: 'center',
  },
  section: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 20,
    textAlign: 'right',
  },
  moodsContainer: {
    gap: 12,
    paddingRight: 24,
  },
  moodCard: {
    width: 100,
    height: 100,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  moodCardActive: {
    borderColor: Colors.primary,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  moodLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  moodLabelActive: {
    color: Colors.text,
  },
  loadingText: {
    color: Colors.textSecondary,
    textAlign: 'center',
    marginTop: 20,
  },
  toolCard: {
    marginBottom: 16,
  },
  toolHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  toolTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
  },
  toolText: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 22,
    textAlign: 'right',
  },
});