import { useProfile } from '@/contexts/ProfileContext';
import { auth, db } from '@/FirebaseConfig';
import { router } from 'expo-router';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

export default function LoginScreen() {
  const { updateProfile } = useProfile();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'error' | 'success' | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    setMessage('');
    setMessageType(null);
    setIsLoading(true);

    if (!email.trim() || !password.trim()) {
      setMessage('Please fill in all fields');
      setMessageType('error');
      setIsLoading(false);
      return;
    }

    if (!email.includes('@')) {
      setMessage('Please enter a valid email address');
      setMessageType('error');
      setIsLoading(false);
      return;
    }

    if (password.length < 6) {
      setMessage('Password must be at least 6 characters long');
      setMessageType('error');
      setIsLoading(false);
      return;
    }

    try {
      // Sign in with Firebase Auth
      const userCredential = await signInWithEmailAndPassword(auth, email.trim(), password);
      const user = userCredential.user;

      // Fetch user profile from Firestore
      const userDoc = await getDoc(doc(db, 'users', user.uid));
      let userName = 'User'; // Default fallback

      if (userDoc.exists()) {
        const userData = userDoc.data();
        userName = userData.name || user.displayName || 'User';
      } else {
        // Fallback to displayName if Firestore doc doesn't exist
        userName = user.displayName || 'User';
      }

      // Update profile context
      updateProfile({
        name: userName,
        email: email.trim(),
      });

      setMessage('✅ Logged in successfully!');
      setMessageType('success');
      setIsLoading(false);

      // Navigate after short delay (2 seconds)
      setTimeout(() => {
        router.push('/profile');
      }, 2000);
    } catch (error: any) {
      console.error('Error logging in:', error);
      setMessage(error.message || 'Failed to log in');
      setMessageType('error');
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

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

      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        placeholder="Enter your email address"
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
        style={[styles.loginButton, isLoading && styles.disabledButton]}
        onPress={handleLogin}
        disabled={isLoading}
      >
        <Text style={styles.loginButtonText}>
          {isLoading ? 'Logging in...' : 'Login'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.createLink}
        onPress={() => router.push('/create-account')}
      >
        <Text style={styles.createLinkText}>
          Don't have an account? Create one
        </Text>
      </TouchableOpacity>
    </View>
  );
}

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
  loginButton: {
    backgroundColor: '#2ECC71',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  loginButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  disabledButton: {
    backgroundColor: '#ccc',
  },
  createLink: {
    alignItems: 'center',
    marginTop: 20,
  },
  createLinkText: {
    color: '#2ECC71',
    fontSize: 16,
  },
});
