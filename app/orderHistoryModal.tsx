import { auth, db } from '@/FirebaseConfig';
import { collection, getDocs, query, where } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface OrderHistoryModalProps {
  visible: boolean;
  onClose: () => void;
}

interface Order {
  id: string;
  date: string;
  total: number;
  status: string;
}

export default function OrderHistoryModal({ visible, onClose }: OrderHistoryModalProps) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (visible && auth.currentUser) {
      fetchOrders();
    }
  }, [visible]);

  const fetchOrders = async () => {
    if (!auth.currentUser) return;

    setLoading(true);
    try {
      const q = query(collection(db, 'orders'), where('userId', '==', auth.currentUser.uid));
      const querySnapshot = await getDocs(q);
      const fetchedOrders: Order[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        fetchedOrders.push({
          id: doc.id,
          date: new Date(data.date).toLocaleDateString(),
          total: data.total,
          status: data.status,
        });
      });
      setOrders(fetchedOrders);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.title}>Order History</Text>

          {loading ? (
            <Text style={styles.loadingText}>Loading orders...</Text>
          ) : orders.length === 0 ? (
            <Text style={styles.noOrdersText}>No orders found.</Text>
          ) : (
            orders.map((order) => (
              <View key={order.id} style={styles.orderItem}>
                <Text style={styles.orderText}>Order #{order.id}</Text>
                <Text style={styles.orderText}>Date: {order.date}</Text>
                <Text style={styles.orderText}>Total: Rs. {order.total}</Text>
                <Text style={styles.orderText}>Status: {order.status}</Text>
              </View>
            ))
          )}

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
  orderItem: {
    backgroundColor: '#f9f9f9',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
  },
  orderText: {
    fontSize: 14,
    marginBottom: 4,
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
  loadingText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#666',
    marginVertical: 20,
  },
  noOrdersText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#666',
    marginVertical: 20,
  },
});
