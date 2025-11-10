import DeliveryAddressesModal from '@/app/deliveryAddressesModal';
import FavoritesModal from '@/app/favoritesModal';
import HelpSupportModal from '@/app/helpSupportModal';
import EditProfileModal from '@/app/modal';
import NotificationsModal from '@/app/notificationsModal';
import OrderHistoryModal from '@/app/orderHistoryModal';
import PaymentMethodsModal from '@/app/paymentMethodsModal';
import SettingsModal from '@/app/settingsModal';
import { useProfile } from '@/contexts/ProfileContext';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ProfileScreen() {
  const { state } = useProfile();
  const [modalVisible, setModalVisible] = useState(false);
  const [deliveryAddressesVisible, setDeliveryAddressesVisible] = useState(false);
  const [paymentMethodsVisible, setPaymentMethodsVisible] = useState(false);
  const [orderHistoryVisible, setOrderHistoryVisible] = useState(false);
  const [favoritesVisible, setFavoritesVisible] = useState(false);
  const [notificationsVisible, setNotificationsVisible] = useState(false);
  const [helpSupportVisible, setHelpSupportVisible] = useState(false);
  const [settingsVisible, setSettingsVisible] = useState(false);

  const profileOptions = [
    { title: 'Personal Information', icon: '👤', description: 'Update your name, email, and phone', action: () => setModalVisible(true) },
    { title: 'Delivery Addresses', icon: '🏠', description: 'Manage your delivery locations', action: () => setDeliveryAddressesVisible(true) },
    { title: 'Payment Methods', icon: '💳', description: 'Add or remove payment options', action: () => setPaymentMethodsVisible(true) },
    { title: 'Order History', icon: '📋', description: 'View your past orders', action: () => setOrderHistoryVisible(true) },
    { title: 'Favorites', icon: '❤️', description: 'Your favorite restaurants and dishes', action: () => setFavoritesVisible(true) },
    { title: 'Notifications', icon: '🔔', description: 'Manage notification preferences', action: () => setNotificationsVisible(true) },
    { title: 'Help & Support', icon: '❓', description: 'Get help or contact support', action: () => setHelpSupportVisible(true) },
    { title: 'Settings', icon: '⚙️', description: 'App settings and preferences', action: () => setSettingsVisible(true) },
  ];

  type ProfileOption = {
    title: string;
    icon: string;
    description: string;
    action: () => void;
  };

  const renderProfileOption = (option: ProfileOption, index: number) => (
    <TouchableOpacity key={index} style={styles.optionCard} onPress={option.action}>
      <Text style={styles.optionIcon}>{option.icon}</Text>

      <View style={styles.textContainer}>
        <Text style={styles.optionTitle}>{option.title}</Text>
        <Text style={styles.optionDescription}>{option.description}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <Text style={styles.userEmoji}>👨‍🍳</Text>
        <Text style={styles.userName}>{state.profile.name}</Text>
        <Text style={styles.userEmail}>{state.profile.email}</Text>
      </View>

      {/* Profile Options */}
      <View style={styles.optionsContainer}>
        {profileOptions.map(renderProfileOption)}

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton}>
          <Text style={styles.logoutButtonText}>Log Out</Text>
        </TouchableOpacity>
      </View>

      <EditProfileModal visible={modalVisible} onClose={() => setModalVisible(false)} />
      <DeliveryAddressesModal visible={deliveryAddressesVisible} onClose={() => setDeliveryAddressesVisible(false)} />
      <PaymentMethodsModal visible={paymentMethodsVisible} onClose={() => setPaymentMethodsVisible(false)} />
      <OrderHistoryModal visible={orderHistoryVisible} onClose={() => setOrderHistoryVisible(false)} />
      <FavoritesModal visible={favoritesVisible} onClose={() => setFavoritesVisible(false)} />
      <NotificationsModal visible={notificationsVisible} onClose={() => setNotificationsVisible(false)} />
      <HelpSupportModal visible={helpSupportVisible} onClose={() => setHelpSupportVisible(false)} />
      <SettingsModal visible={settingsVisible} onClose={() => setSettingsVisible(false)} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 32,
    backgroundColor: '#FFF',
  },
  header: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  userEmoji: {
    fontSize: 64,
    marginBottom: 16,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 16,
    color: '#666',
  },
  optionsContainer: {
    paddingBottom: 32,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 12,
    backgroundColor: '#f0f0f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  optionIcon: {
    fontSize: 32,
    marginRight: 16,
    marginTop: 4,
  },
  textContainer: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  optionDescription: {
    fontSize: 14,
    color: '#6e5f25ff',
  },
  logoutButton: {
    backgroundColor: '#FF3B30',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 16,
  },
  logoutButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
