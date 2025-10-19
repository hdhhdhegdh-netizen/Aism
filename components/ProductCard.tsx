import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Colors } from '@/constants/colors';
import type { Product } from '@/types/marketplace';
import GradientCard from './GradientCard';

interface ProductCardProps {
  product: Product;
  language?: 'ar' | 'en';
}

export default function ProductCard({ product, language = 'ar' }: ProductCardProps) {
  const name = language === 'ar' ? product.name_ar : product.name_en;
  const description = language === 'ar' ? product.description_ar : product.description_en;

  const handlePurchase = () => {
    router.push(`/purchase/${product.id}`);
  };

  return (
    <GradientCard style={styles.card}>
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <LinearGradient
            colors={[Colors.primary, Colors.secondary]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.iconGradient}
          >
            <Ionicons name={product.icon as any || 'sparkles'} size={28} color={Colors.text} />
          </LinearGradient>
        </View>
        {product.featured && (
          <View style={styles.featuredBadge}>
            <Text style={styles.featuredText}>مميز</Text>
          </View>
        )}
      </View>

      <Text style={styles.name} numberOfLines={2}>{name}</Text>
      <Text style={styles.description} numberOfLines={3}>{description}</Text>

      <View style={styles.footer}>
        <View style={styles.priceContainer}>
          <Text style={styles.price}>{product.price}</Text>
          <Text style={styles.currency}>جنيه</Text>
        </View>
        
        <TouchableOpacity onPress={handlePurchase} style={styles.buyButton} activeOpacity={0.8}>
          <LinearGradient
            colors={[Colors.primary, Colors.accent]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.buyGradient}
          >
            <Text style={styles.buyText}>اشتر الآن</Text>
            <Ionicons name="arrow-back" size={16} color={Colors.text} />
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </GradientCard>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  iconContainer: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  iconGradient: {
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featuredBadge: {
    backgroundColor: Colors.primaryGlow,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  featuredText: {
    color: Colors.primaryLight,
    fontSize: 12,
    fontWeight: '600',
  },
  name: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 8,
    textAlign: 'right',
  },
  description: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
    marginBottom: 20,
    textAlign: 'right',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  price: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.text,
  },
  currency: {
    fontSize: 16,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  buyButton: {
    borderRadius: 10,
    overflow: 'hidden',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  buyGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  buyText: {
    color: Colors.text,
    fontSize: 14,
    fontWeight: '700',
  },
});