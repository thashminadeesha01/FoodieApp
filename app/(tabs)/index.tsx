import { Link } from 'expo-router';
import { ImageBackground, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      {/* ✅ Header Section */}
      <ImageBackground
        source={require('@/assets/images/icon.jpg')} // Make sure this image exists
        style={styles.headerImage}
      >
        <View style={styles.overlay}>
          <Text style={styles.headerTitle}>🍽️ Welcome to Foodie!</Text>
          <Text style={styles.headerSubtitle}>Delicious meals, delivered fast.</Text>
        </View>
      </ImageBackground>

      {/* ✅ Info Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🍕 Discover Delicious Food</Text>
        <Text style={styles.sectionText}>
          Explore the best local restaurants, order your favorite meals, and get them delivered fresh
          and fast — straight to your door!
        </Text>
      </View>

      {/* ✅ Feature Highlights */}
      <View style={styles.featuresContainer}>
        <View style={styles.featureCard}>
          <Text style={styles.featureEmoji}>🚀</Text>
          <Text style={styles.featureTitle}>Fast Delivery</Text>
          <Text style={styles.featureDesc}>Get your food hot and fresh in minutes!</Text>
        </View>
        <View style={styles.featureCard}>
          <Text style={styles.featureEmoji}>🍜</Text>
          <Text style={styles.featureTitle}>Top Dishes</Text>
          <Text style={styles.featureDesc}>Choose from trusted local favorites.</Text>
        </View>
        <View style={styles.featureCard}>
          <Text style={styles.featureEmoji}>💳</Text>
          <Text style={styles.featureTitle}>Easy Payments</Text>
          <Text style={styles.featureDesc}>Pay securely with one tap.</Text>
        </View>
      </View>

      {/* ✅ Authentication Buttons */}
      <View style={styles.authContainer}>
        <Link href="/create-account" asChild>
          <TouchableOpacity style={styles.createButton}>
            <Text style={styles.buttonText}>Create Account</Text>
          </TouchableOpacity>
        </Link>

        <Link href="/login" asChild>
          <TouchableOpacity style={styles.loginButton}>
            <Text style={styles.buttonText}>Login</Text>
          </TouchableOpacity>
        </Link>
      </View>

      {/* ✅ Footer */}
      <Text style={styles.footerText}>© 2025 Foodie Delight. All rights reserved.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F0', // soft cream
  },
  headerImage: {
    height: 260,
    width: '100%',
    resizeMode: 'cover',
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    overflow: 'hidden',
  },
  overlay: {
    backgroundColor: 'rgba(0,0,0,0.45)',
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 30,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#F1F1F1',
  },
  section: {
    padding: 22,
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#333',
    marginBottom: 10,
  },
  sectionText: {
    fontSize: 15,
    color: '#555',
    lineHeight: 22,
  },
  featuresContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
    paddingHorizontal: 10,
  },
  featureCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    width: 105,
    alignItems: 'center',
    paddingVertical: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  featureEmoji: {
    fontSize: 28,
    marginBottom: 6,
  },
  featureTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#333',
    marginBottom: 4,
  },
  featureDesc: {
    fontSize: 12,
    textAlign: 'center',
    color: '#777',
  },
  authContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 35,
    gap: 20,
  },
  createButton: {
    backgroundColor: '#E67E22', // orange
    paddingVertical: 14,
    paddingHorizontal: 26,
    borderRadius: 30,
    shadowColor: '#E67E22',
    shadowOpacity: 0.3,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
  },
  loginButton: {
    backgroundColor: '#2ECC71', // green
    paddingVertical: 14,
    paddingHorizontal: 35,
    borderRadius: 30,
    shadowColor: '#2ECC71',
    shadowOpacity: 0.3,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
  },
  footerText: {
    textAlign: 'center',
    color: '#777',
    fontSize: 13,
    marginBottom: 20,
  },
});
