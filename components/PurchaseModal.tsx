import React, { useState } from 'react';
import { View, Text, StyleSheet, Modal, TextInput, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '@/constants/colors';
import { ordersService } from '@/services/orders';
import type { Product } from '@/types/marketplace';
import GlowButton from './GlowButton';
import GradientCard from './GradientCard';

interface PurchaseModalProps {
  visible: boolean;
  product: Product | null;
  onClose: () => void;
  onSuccess: () => void;
}

export default function PurchaseModal({ visible, product, onClose, onSuccess }: PurchaseModalProps) {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [transactionId, setTransactionId] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!product) return;

    if (!email || !transactionId) {
      Alert.alert('خطأ', 'يرجى ملء البريد الإلكتروني ورقم العملية');
      return;
    }

    setLoading(true);
    const { error } = await ordersService.createOrder({
      product_id: product.id,
      customer_email: email,
      customer_phone: phone,
      transaction_id: transactionId,
      total_amount: product.price,
      notes,
    });

    setLoading(false);

    if (error) {
      Alert.alert('خطأ', error);
      return;
    }

    Alert.alert(
      'تم الإرسال',
      'تم إرسال طلبك بنجاح. سيتم مراجعته والتأكيد عليه قريباً.',
      [{ text: 'حسناً', onPress: () => { onSuccess(); handleClose(); } }]
    );
  };

  const handleClose = () => {
    setEmail('');
    setPhone('');
    setTransactionId('');
    setNotes('');
    onClose();
  };

  if (!product) return null;

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={handleClose}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <LinearGradient
            colors={[Colors.backgroundLight, Colors.background]}
            style={styles.gradient}
          >
            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={styles.header}>
                <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
                  <Ionicons name="close" size={28} color={Colors.text} />
                </TouchableOpacity>
                <Text style={styles.title}>إتمام الشراء</Text>
              </View>

              <GradientCard style={styles.productCard}>
                <Text style={styles.productName}>{product.name_ar}</Text>
                <View style={styles.priceRow}>
                  <Text style={styles.productPrice}>{product.price} جنيه</Text>
                </View>
              </GradientCard>

              <View style={styles.paymentInfo}>
                <View style={styles.infoHeader}>
                  <Ionicons name="wallet-outline" size={24} color={Colors.primary} />
                  <Text style={styles.infoTitle}>معلومات الدفع</Text>
                </View>
                <Text style={styles.infoText}>رقم فودافون كاش:</Text>
                <View style={styles.phoneNumberBox}>
                  <Text style={styles.phoneNumber}>01158897041</Text>
                  <Ionicons name="copy-outline" size={20} color={Colors.primary} />
                </View>
                <Text style={styles.infoNote}>قم بالتحويل ثم أدخل رقم العملية أدناه</Text>
              </View>

              <View style={styles.form}>
                <Text style={styles.label}>البريد الإلكتروني *</Text>
                <TextInput
                  style={styles.input}
                  value={email}
                  onChangeText={setEmail}
                  placeholder="example@email.com"
                  placeholderTextColor={Colors.textMuted}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />

                <Text style={styles.label}>رقم الهاتف</Text>
                <TextInput
                  style={styles.input}
                  value={phone}
                  onChangeText={setPhone}
                  placeholder="01xxxxxxxxx"
                  placeholderTextColor={Colors.textMuted}
                  keyboardType="phone-pad"
                />

                <Text style={styles.label}>رقم عملية التحويل *</Text>
                <TextInput
                  style={styles.input}
                  value={transactionId}
                  onChangeText={setTransactionId}
                  placeholder="أدخل رقم العملية"
                  placeholderTextColor={Colors.textMuted}
                />

                <Text style={styles.label}>ملاحظات إضافية</Text>
                <TextInput
                  style={[styles.input, styles.textArea]}
                  value={notes}
                  onChangeText={setNotes}
                  placeholder="أي ملاحظات أو استفسارات"
                  placeholderTextColor={Colors.textMuted}
                  multiline
                  numberOfLines={3}
                  textAlignVertical="top"
                />
              </View>

              <GlowButton
                onPress={handleSubmit}
                title="إرسال الطلب"
                loading={loading}
                style={styles.submitButton}
              />
            </ScrollView>
          </LinearGradient>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'flex-end',
  },
  container: {
    maxHeight: '90%',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
  },
  gradient: {
    padding: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  closeButton: {
    padding: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
    flex: 1,
    textAlign: 'right',
    marginRight: 16,
  },
  productCard: {
    marginBottom: 24,
  },
  productName: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 8,
    textAlign: 'right',
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  productPrice: {
    fontSize: 24,
    fontWeight: '800',
    color: Colors.primary,
  },
  paymentInfo: {
    backgroundColor: Colors.surface,
    padding: 20,
    borderRadius: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
  },
  infoText: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 8,
    textAlign: 'right',
  },
  phoneNumberBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.backgroundLight,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  phoneNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.primary,
    direction: 'ltr',
  },
  infoNote: {
    fontSize: 12,
    color: Colors.textMuted,
    textAlign: 'right',
    fontStyle: 'italic',
  },
  form: {
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 8,
    textAlign: 'right',
  },
  input: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: Colors.text,
    marginBottom: 16,
    textAlign: 'right',
  },
  textArea: {
    minHeight: 80,
  },
  submitButton: {
    marginBottom: 8,
  },
});