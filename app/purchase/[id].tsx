import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '@/constants/colors';
import { marketplaceService } from '@/services/marketplace';
import type { Product } from '@/types/marketplace';
import PurchaseModal from '@/components/PurchaseModal';

export default function PurchasePage() {
  const { id } = useLocalSearchParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProduct();
  }, [id]);

  const loadProduct = async () => {
    if (typeof id !== 'string') return;
    
    const { data, error } = await marketplaceService.getProduct(id);
    if (data) {
      setProduct(data);
    }
    setLoading(false);
  };

  const handleClose = () => {
    router.back();
  };

  const handleSuccess = () => {
    router.push('/(tabs)');
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <LinearGradient
      colors={[Colors.background, Colors.backgroundLight]}
      style={styles.container}
    >
      <PurchaseModal
        visible={true}
        product={product}
        onClose={handleClose}
        onSuccess={handleSuccess}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.background,
  },
});