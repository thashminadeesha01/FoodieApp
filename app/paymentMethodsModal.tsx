import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { auth, db } from '@/FirebaseConfig';
import { addDoc, collection, getDocs } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import { Alert, Modal, StyleSheet, TouchableOpacity } from 'react-native';

interface PaymentMethodsModalProps {
  visible: boolean;
  onClose: () => void;
}

export default function PaymentMethodsModal({ visible, onClose }: PaymentMethodsModalProps) {
  const [methods, setMethods] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  // 🔹 Fetch saved payment methods from Firestore
  const fetchMethods = async () => {
    if (!auth.currentUser) {
      Alert.alert("Not logged in", "Please log in to view payment methods.");
      return;
    }
    setLoading(true);
    try {
      const querySnapshot = await getDocs(
        collection(db, "users", auth.currentUser.uid, "paymentMethods")
      );
      const list: any[] = [];
      querySnapshot.forEach((doc) => list.push(doc.data()));
      setMethods(list);
    } catch (error) {
      console.error("Error fetching methods:", error);
      Alert.alert("Error", "Could not load payment methods.");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Add a new dummy payment method (for testing)
  const addMethod = async () => {
    if (!auth.currentUser) {
      Alert.alert("Login Required", "Please log in to add a payment method.");
      return;
    }
    try {
      const newMethod = {
        cardType: "Mastercard",
        last4: Math.floor(1000 + Math.random() * 9000).toString(), // random 4 digits
        addedAt: new Date(),
      };
      await addDoc(
        collection(db, "users", auth.currentUser.uid, "paymentMethods"),
        newMethod
      );
      setMethods([...methods, newMethod]);
      Alert.alert("Success", "Payment method added!");
    } catch (error) {
      console.error("Error adding method:", error);
      Alert.alert("Error", "Could not add payment method.");
    }
  };

  // 🔹 Auto-load methods when modal opens
  useEffect(() => {
    if (visible) fetchMethods();
  }, [visible]);

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <ThemedView style={styles.overlay}>
        <ThemedView style={styles.modal}>
          <ThemedText style={styles.title} type="title">
            Payment Methods
          </ThemedText>

          {loading ? (
            <ThemedText>Loading...</ThemedText>
          ) : methods.length > 0 ? (
            methods.map((method, index) => (
              <ThemedView key={index} style={styles.methodItem}>
                <ThemedText style={styles.methodText}>
                  **** **** **** {method.last4} ({method.cardType})
                </ThemedText>
              </ThemedView>
            ))
          ) : (
            <ThemedText>No saved payment methods.</ThemedText>
          )}

          <TouchableOpacity style={styles.addButton} onPress={addMethod}>
            <ThemedText style={styles.addButtonText}>Add New Payment Method</ThemedText>
          </TouchableOpacity>

          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <ThemedText style={styles.closeButtonText}>Close</ThemedText>
          </TouchableOpacity>
        </ThemedView>
      </ThemedView>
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
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    width: '90%',
    maxWidth: 400,
  },
  title: {
    marginBottom: 20,
    textAlign: 'center',
  },
  methodItem: {
    backgroundColor: '#f9f9f9',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
  },
  methodText: {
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
});
