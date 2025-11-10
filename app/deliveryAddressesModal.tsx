import React, { useState } from 'react';
import { Modal, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useProfile } from '../contexts/ProfileContext';

interface DeliveryAddressesModalProps {
  visible: boolean;
  onClose: () => void;
}

export default function DeliveryAddressesModal({ visible, onClose }: DeliveryAddressesModalProps) {
  const { state, addAddress } = useProfile();
  const [newAddress, setNewAddress] = useState<string>('');

  const handleAddAddress = async () => {
    if (newAddress.trim()) {
      console.log('Adding address from modal:', newAddress.trim());
      await addAddress(newAddress.trim());
      setNewAddress('');
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.title}>Delivery Addresses</Text>

          {state.addresses.map((address) => (
            <View key={address.id} style={styles.addressItem}>
              <Text style={styles.addressText}>{address.address}</Text>
            </View>
          ))}

          <TextInput
            style={styles.input}
            placeholder="Enter new delivery address"
            value={newAddress}
            onChangeText={setNewAddress}
          />

          <TouchableOpacity style={[styles.addButton, !newAddress.trim() && styles.disabledButton]} onPress={handleAddAddress} disabled={!newAddress.trim()}>
            <Text style={styles.addButtonText}>Add New Address</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Text style={styles.closeButtonText}>Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modal: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    width: '90%',
    maxWidth: 400,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  addressItem: {
    backgroundColor: '#f9f9f9',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
  },
  addressText: {
    fontSize: 16,
  },
  addButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  addButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  closeButton: {
    backgroundColor: '#f0f0f0',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#333',
    fontSize: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 10,
  },
  disabledButton: {
    backgroundColor: '#ccc',
  },
});
