import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useAuth } from '@/template';
import { Colors } from '@/constants/colors';
import GradientCard from '@/components/GradientCard';
import GlowButton from '@/components/GlowButton';

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { user, logout } = useAuth();

  const handleAdminAccess = () => {
    if (user) {
      router.push('/admin');
    } else {
      router.push('/login');
    }
  };

  const handleLogout = async () => {
    await logout();
  };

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
            <Text style={styles.headerTitle}>الحساب</Text>
          </View>

          {/* User Info */}
          {user ? (
            <GradientCard style={styles.userCard}>
              <View style={styles.userInfo}>
                <View style={styles.avatarContainer}>
                  <LinearGradient
                    colors={[Colors.primary, Colors.secondary]}
                    style={styles.avatar}
                  >
                    <Ionicons name="person" size={32} color={Colors.text} />
                  </LinearGradient>
                </View>
                <View style={styles.userDetails}>
                  <Text style={styles.userName}>{user.email}</Text>
                  <Text style={styles.userEmail}>مسجل الدخول</Text>
                </View>
              </View>
            </GradientCard>
          ) : (
            <GradientCard style={styles.userCard}>
              <Text style={styles.guestText}>قم بتسجيل الدخول للوصول إلى المزايا</Text>
              <GlowButton
                onPress={() => router.push('/login')}
                title="تسجيل الدخول"
                style={styles.loginButton}
              />
            </GradientCard>
          )}

          {/* Admin Section */}
          {user && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>لوحة الإدارة</Text>
              <TouchableOpacity onPress={handleAdminAccess}>
                <GradientCard>
                  <View style={styles.menuItem}>
                    <View style={styles.menuIcon}>
                      <Ionicons name="shield-checkmark" size={24} color={Colors.primary} />
                    </View>
                    <Text style={styles.menuText}>إدارة الطلبات</Text>
                    <Ionicons name="chevron-back" size={20} color={Colors.textMuted} />
                  </View>
                </GradientCard>
              </TouchableOpacity>
            </View>
          )}

          {/* Info Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>معلومات</Text>
            <GradientCard style={styles.infoCard}>
              <View style={styles.infoItem}>
                <Ionicons name="mail" size={20} color={Colors.secondary} />
                <Text style={styles.infoText}>contact@aismartaccess.com</Text>
              </View>
              <View style={styles.infoItem}>
                <Ionicons name="globe" size={20} color={Colors.accent} />
                <Text style={styles.infoText}>www.aismartaccess.com</Text>
              </View>
            </GradientCard>
          </View>

          {/* About */}
          <View style={styles.aboutSection}>
            <Text style={styles.aboutText}>
              AI Smart Access — مستقبل أدوات الذكاء بين يديك
            </Text>
            <Text style={styles.versionText}>الإصدار 1.0.0</Text>
          </View>

          {/* Logout Button */}
          {user && (
            <GlowButton
              onPress={handleLogout}
              title="تسجيل الخروج"
              variant="secondary"
              style={styles.logoutButton}
            />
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
    textAlign: 'right',
  },
  userCard: {
    marginHorizontal: 24,
    marginBottom: 24,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  avatarContainer: {
    borderRadius: 24,
    overflow: 'hidden',
  },
  avatar: {
    width: 64,
    height: 64,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 4,
    textAlign: 'right',
  },
  userEmail: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'right',
  },
  guestText: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginBottom: 16,
    textAlign: 'right',
  },
  loginButton: {
    marginTop: 8,
  },
  section: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 16,
    textAlign: 'right',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: Colors.primaryGlow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    textAlign: 'right',
  },
  infoCard: {
    gap: 16,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  infoText: {
    fontSize: 14,
    color: Colors.textSecondary,
    direction: 'ltr',
    textAlign: 'left',
  },
  aboutSection: {
    paddingHorizontal: 24,
    paddingVertical: 32,
    alignItems: 'center',
  },
  aboutText: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: 8,
  },
  versionText: {
    fontSize: 12,
    color: Colors.textMuted,
  },
  logoutButton: {
    marginHorizontal: 24,
    marginTop: 16,
  },
});