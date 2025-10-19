import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, RefreshControl } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useAuth, useAlert } from '@/template';
import { Colors } from '@/constants/colors';
import { ordersService } from '@/services/orders';
import type { OrderWithProduct } from '@/types/marketplace';
import GradientCard from '@/components/GradientCard';

export default function AdminScreen() {
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const { showAlert } = useAlert();
  const [orders, setOrders] = useState<OrderWithProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (!user) {
      router.replace('/login');
      return;
    }
    loadOrders();
    
    // Auto-refresh every 10 seconds
    const interval = setInterval(loadOrders, 10000);
    return () => clearInterval(interval);
  }, [user]);

  const loadOrders = async () => {
    const { data, error } = await ordersService.getAllOrders();
    if (data) {
      setOrders(data);
    }
    setLoading(false);
    setRefreshing(false);
  };

  const handleRefresh = () => {
    setRefreshing(true);
    loadOrders();
  };

  const handleUpdateStatus = (orderId: string, status: 'confirmed' | 'cancelled') => {
    const statusText = status === 'confirmed' ? 'تأكيد' : 'إلغاء';
    showAlert(
      `${statusText} الطلب`,
      `هل أنت متأكد من ${statusText} هذا الطلب؟`,
      [
        { text: 'إلغاء', style: 'cancel' },
        {
          text: statusText,
          style: status === 'cancelled' ? 'destructive' : 'default',
          onPress: async () => {
            const { error } = await ordersService.updateOrderStatus(orderId, status);
            if (error) {
              showAlert('خطأ', error);
            } else {
              showAlert('نجح', `تم ${statusText} الطلب بنجاح`);
              loadOrders();
            }
          },
        },
      ]
    );
  };

  const stats = {
    total: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    confirmed: orders.filter(o => o.status === 'confirmed').length,
    cancelled: orders.filter(o => o.status === 'cancelled').length,
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <LinearGradient
        colors={[Colors.background, Colors.backgroundLight]}
        style={styles.gradient}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-forward" size={24} color={Colors.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>لوحة الإدارة</Text>
        </View>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <GradientCard style={styles.statCard}>
            <Text style={styles.statNumber}>{stats.total}</Text>
            <Text style={styles.statLabel}>إجمالي الطلبات</Text>
          </GradientCard>
          <GradientCard style={styles.statCard}>
            <Text style={[styles.statNumber, { color: Colors.warning }]}>{stats.pending}</Text>
            <Text style={styles.statLabel}>قيد الانتظار</Text>
          </GradientCard>
          <GradientCard style={styles.statCard}>
            <Text style={[styles.statNumber, { color: Colors.success }]}>{stats.confirmed}</Text>
            <Text style={styles.statLabel}>مؤكد</Text>
          </GradientCard>
        </View>

        {/* Orders List */}
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.ordersContainer}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              tintColor={Colors.primary}
            />
          }
        >
          <Text style={styles.sectionTitle}>الطلبات ({orders.length})</Text>
          
          {loading ? (
            <Text style={styles.emptyText}>جاري التحميل...</Text>
          ) : orders.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="receipt-outline" size={64} color={Colors.textMuted} />
              <Text style={styles.emptyText}>لا توجد طلبات حالياً</Text>
            </View>
          ) : (
            orders.map((order) => (
              <GradientCard key={order.id} style={styles.orderCard}>
                <View style={styles.orderHeader}>
                  <View style={[
                    styles.statusBadge,
                    order.status === 'confirmed' && styles.statusConfirmed,
                    order.status === 'cancelled' && styles.statusCancelled,
                  ]}>
                    <Text style={[
                      styles.statusText,
                      order.status === 'confirmed' && styles.statusTextConfirmed,
                      order.status === 'cancelled' && styles.statusTextCancelled,
                    ]}>
                      {order.status === 'pending' ? 'قيد الانتظار' :
                       order.status === 'confirmed' ? 'مؤكد' : 'ملغي'}
                    </Text>
                  </View>
                  <Text style={styles.orderDate}>
                    {new Date(order.created_at).toLocaleDateString('ar-EG')}
                  </Text>
                </View>

                <Text style={styles.productName}>
                  {order.product?.name_ar || 'منتج غير معروف'}
                </Text>

                <View style={styles.orderInfo}>
                  <View style={styles.infoRow}>
                    <Ionicons name="mail" size={16} color={Colors.textMuted} />
                    <Text style={styles.infoText}>{order.customer_email}</Text>
                  </View>
                  {order.customer_phone && (
                    <View style={styles.infoRow}>
                      <Ionicons name="call" size={16} color={Colors.textMuted} />
                      <Text style={styles.infoText}>{order.customer_phone}</Text>
                    </View>
                  )}
                  <View style={styles.infoRow}>
                    <Ionicons name="card" size={16} color={Colors.textMuted} />
                    <Text style={styles.infoText}>رقم العملية: {order.transaction_id}</Text>
                  </View>
                  <View style={styles.infoRow}>
                    <Ionicons name="cash" size={16} color={Colors.textMuted} />
                    <Text style={styles.infoText}>{order.total_amount} جنيه</Text>
                  </View>
                </View>

                {order.status === 'pending' && (
                  <View style={styles.orderActions}>
                    <TouchableOpacity
                      onPress={() => handleUpdateStatus(order.id, 'confirmed')}
                      style={[styles.actionButton, styles.confirmButton]}
                    >
                      <Ionicons name="checkmark-circle" size={20} color={Colors.success} />
                      <Text style={[styles.actionText, { color: Colors.success }]}>تأكيد</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => handleUpdateStatus(order.id, 'cancelled')}
                      style={[styles.actionButton, styles.cancelButton]}
                    >
                      <Ionicons name="close-circle" size={20} color={Colors.error} />
                      <Text style={[styles.actionText, { color: Colors.error }]}>إلغاء</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </GradientCard>
            ))
          )}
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    gap: 16,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    padding: 16,
  },
  statNumber: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  ordersContainer: {
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 16,
    textAlign: 'right',
  },
  orderCard: {
    marginBottom: 16,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: Colors.primaryGlow,
    borderWidth: 1,
    borderColor: Colors.warning,
  },
  statusConfirmed: {
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
    borderColor: Colors.success,
  },
  statusCancelled: {
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
    borderColor: Colors.error,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.warning,
  },
  statusTextConfirmed: {
    color: Colors.success,
  },
  statusTextCancelled: {
    color: Colors.error,
  },
  orderDate: {
    fontSize: 12,
    color: Colors.textMuted,
  },
  productName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 12,
    textAlign: 'right',
  },
  orderInfo: {
    gap: 8,
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  infoText: {
    fontSize: 14,
    color: Colors.textSecondary,
    flex: 1,
    textAlign: 'right',
  },
  orderActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
  },
  confirmButton: {
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    borderColor: Colors.success,
  },
  cancelButton: {
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    borderColor: Colors.error,
  },
  actionText: {
    fontSize: 14,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 16,
    color: Colors.textMuted,
    marginTop: 16,
    textAlign: 'center',
  },
});