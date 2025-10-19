import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '@/constants/colors';
import TestimonialCard from '@/components/TestimonialCard';
import NewsletterSection from '@/components/NewsletterSection';
import GradientCard from '@/components/GradientCard';

const testimonials = [
  {
    name: 'أحمد محمد',
    role: 'مطور برمجيات',
    content: 'Gemini Pro ساعدني في تسريع عملي بشكل لا يصدق. أداة رائعة لكل مطور يريد الإنتاجية.',
    rating: 5,
  },
  {
    name: 'سارة علي',
    role: 'كاتبة محتوى',
    content: 'أفضل استثمار قمت به هذا العام. الذكاء الاصطناعي أصبح جزءاً أساسياً من عملي اليومي.',
    rating: 5,
  },
  {
    name: 'محمود حسن',
    role: 'طالب جامعي',
    content: 'سعر ممتاز مقابل قيمة هائلة. ساعدني في أبحاثي ودراستي بشكل كبير.',
    rating: 4,
  },
];

const insights = [
  {
    title: 'كيف تستفيد من Gemini Pro في حياتك اليومية',
    category: 'إنتاجية',
    icon: 'rocket',
    color: Colors.primary,
  },
  {
    title: 'أفضل البرومبتات لتحسين نتائج الذكاء الاصطناعي',
    category: 'نصائح',
    icon: 'bulb',
    color: Colors.accent,
  },
  {
    title: 'مستقبل الذكاء الاصطناعي في 2025',
    category: 'تقنية',
    icon: 'trending-up',
    color: Colors.secondary,
  },
];

export default function DiscoverScreen() {
  const insets = useSafeAreaInsets();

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
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>اكتشف</Text>
            <Text style={styles.headerSubtitle}>رؤى وأفكار عن الذكاء الاصطناعي</Text>
          </View>

          {/* AI Insights */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="newspaper" size={24} color={Colors.primary} />
              <Text style={styles.sectionTitle}>مقالات ورؤى</Text>
            </View>
            {insights.map((insight, index) => (
              <GradientCard key={index} style={styles.insightCard}>
                <View style={styles.insightHeader}>
                  <View style={[styles.insightIcon, { backgroundColor: `${insight.color}33` }]}>
                    <Ionicons name={insight.icon as any} size={24} color={insight.color} />
                  </View>
                  <View style={styles.insightContent}>
                    <Text style={styles.insightTitle}>{insight.title}</Text>
                    <Text style={styles.insightCategory}>{insight.category}</Text>
                  </View>
                  <Ionicons name="chevron-back" size={20} color={Colors.textMuted} />
                </View>
              </GradientCard>
            ))}
          </View>

          {/* Testimonials */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="chatbubbles" size={24} color={Colors.accent} />
              <Text style={styles.sectionTitle}>آراء المستخدمين</Text>
            </View>
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} />
            ))}
          </View>

          {/* Newsletter */}
          <View style={styles.section}>
            <NewsletterSection />
          </View>

          {/* Footer Info */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              AI Smart Access — مستقبل أدوات الذكاء بين يديك
            </Text>
            <Text style={styles.versionText}>الإصدار 1.0.0</Text>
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
  header: {
    paddingHorizontal: 24,
    paddingVertical: 24,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: Colors.text,
    marginBottom: 8,
    textAlign: 'right',
  },
  headerSubtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
    textAlign: 'right',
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
  },
  insightCard: {
    marginBottom: 12,
  },
  insightHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  insightIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  insightContent: {
    flex: 1,
  },
  insightTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 4,
    textAlign: 'right',
  },
  insightCategory: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'right',
  },
  footer: {
    paddingHorizontal: 24,
    paddingVertical: 32,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: 8,
  },
  versionText: {
    fontSize: 12,
    color: Colors.textMuted,
  },
});