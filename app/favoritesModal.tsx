import React from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface FavoritesModalProps {
  visible: boolean;
  onClose: () => void;
}

export default function FavoritesModal({ visible, onClose }: FavoritesModalProps) {
  const favorites = [
    { id: '1', name: 'Pizza Palace', type: 'Italian' },
    { id: '2', name: 'Burger Barn', type: 'American' },
    { id: '3', name: 'Sushi Spot', type: 'Japanese' },
  ];

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.title}>Favorites</Text>

          {favorites.map((favorite) => (
            <View key={favorite.id} style={styles.favoriteItem}>
              <Text style={styles.favoriteName}>{favorite.name}</Text>
              <Text style={styles.favoriteType}>{favorite.type}</Text>
            </View>
          ))}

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
  favoriteItem: {
    backgroundColor: '#f9f9f9',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
  },
  favoriteName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  favoriteType: {
    fontSize: 14,
    color: '#666',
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
});
