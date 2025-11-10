import { useProfile } from '@/contexts/ProfileContext';
import { auth, db } from '@/FirebaseConfig';
import { router } from 'expo-router';
import {
  createUserWithEmailAndPassword,
  updateProfile as firebaseUpdateProfile,
} from 'firebase/auth';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function CreateAccountScreen() {
  const { updateProfile } = useProfile();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'error' | 'success' | null>(null);

  const handleCreateAccount = async () => {
    setMessage('');
    setMessageType(null);

    // ✅ Basic form validation
    if (!name.trim() || !email.trim() || !password.trim()) {
      setMessage('Please fill in all fields.');
      setMessageType('error');
      return;
    }

    if (!email.includes('@')) {
      setMessage('Please enter a valid email address.');
      setMessageType('error');
      return;
    }

    if (password.length < 6) {
      setMessage('Password must be at least 6 characters.');
      setMessageType('error');
      return;
    }

    try {
      // ✅ Create user in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(auth, email.trim(), password);
      const user = userCredential.user;

      // ✅ Update Firebase Auth display name
      await firebaseUpdateProfile(user, { displayName: name.trim() });

      // ✅ Save to Firestore
      const userData = {
        name: name.trim(),
        email: email.trim(),
        uid: user.uid,
        createdAt: serverTimestamp(),
        lastUpdated: serverTimestamp(),
      };

      await setDoc(doc(db, 'users', user.uid), userData);

      // ✅ Update Context
      updateProfile({
        name: name.trim(),
        email: email.trim(),
      });

      setMessage('✅ Account created successfully!');
      setMessageType('success');

      // ✅ Navigate to login screen
      setTimeout(() => router.replace('/login'), 1000);
    } catch (error: any) {
      console.error('Error creating account:', error);

      // ✅ Handle Firebase error codes
      let msg = error.message || 'An unexpected error occurred. Please try again.';
      switch (error.code) {
        case 'auth/email-already-in-use':
          msg = 'This email is already registered. Please log in instead.';
          break;
        case 'auth/invalid-email':
          msg = 'Invalid email format.';
          break;
        case 'auth/weak-password':
          msg = 'Please use a stronger password.';
          break;
        case 'auth/network-request-failed':
          msg = 'Network error. Check your connection.';
          break;
      }

      setMessage(msg);
      setMessageType('error');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Account</Text>

      {message ? (
        <Text
          style={[
            styles.message,
            messageType === 'error'
              ? styles.errorMessage
              : styles.successMessage,
          ]}
        >
          {message}
        </Text>
      ) : null}

      <Text style={styles.label}>Name</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Enter your full name"
      />

      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        placeholder="Enter your email"
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <Text style={styles.label}>Password</Text>
      <TextInput
        style={styles.input}
        value={password}
        onChangeText={setPassword}
        placeholder="Enter your password"
        secureTextEntry
      />

      <TouchableOpacity
        style={styles.createButton}
        onPress={handleCreateAccount}
      >
        <Text style={styles.createButtonText}>Create Account</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.loginLink}
        onPress={() => router.push('/login')}
      >
        <Text style={styles.loginLinkText}>
          Already have an account? Login
        </Text>
      </TouchableOpacity>
    </View>
  );
}

// 🎨 Styling
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#FFF',
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 40,
  },
  message: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
    padding: 10,
    borderRadius: 8,
  },
  errorMessage: {
    backgroundColor: '#ffe6e6',
    color: '#d32f2f',
  },
  successMessage: {
    backgroundColor: '#e6f7e6',
    color: '#2e7d32',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 16,
  },
  createButton: {
    backgroundColor: '#E67E22',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  createButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  loginLink: {
    alignItems: 'center',
    marginTop: 20,
  },
  loginLinkText: {
    color: '#E67E22',
    fontSize: 16,
  },
});
