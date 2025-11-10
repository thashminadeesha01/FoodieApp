import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Restaurant } from '@/constants/data';
import { useCart } from '@/contexts/CartContext';
import { Image, StyleSheet, TouchableOpacity } from 'react-native';

interface RestaurantCardProps {
  restaurant: Restaurant;
  onPress: () => void;
}

export function RestaurantCard({ restaurant, onPress }: RestaurantCardProps) {
  const { addItem } = useCart();

  const handleAddToCart = () => {
    const priceMatch = restaurant.price.match(/Rs\. (\d+\.\d+)/);
    const price = priceMatch ? parseFloat(priceMatch[1]) : 9.99;
    const sampleItem = {
      id: `${restaurant.id}-sample`,
      name: `Sample from ${restaurant.name}`,
      price: price,
      restaurantId: restaurant.id,
      image: restaurant.image,
      isLocal: true,
    };
    addItem(sampleItem);
  };

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <ThemedView style={styles.card}>
        <Image source={restaurant.image} style={styles.image} />
        <ThemedView style={styles.info}>
          <ThemedText type="subtitle" style={styles.name}>
            {restaurant.name}
          </ThemedText>

          <ThemedView style={styles.cuisinePriceRow}>
            <ThemedText style={styles.cuisine}>{restaurant.cuisine}</ThemedText>
            <TouchableOpacity style={styles.addButton} onPress={handleAddToCart}>
              <ThemedText style={styles.addButtonText}>Add to Cart</ThemedText>
            </TouchableOpacity>
          </ThemedView>

          <ThemedView style={styles.ratingPriceRow}>
            <ThemedView style={styles.ratingContainer}>
              <IconSymbol name="star.fill" size={16} color="#FFD700" />
              <ThemedText style={styles.rating}>{restaurant.rating}</ThemedText>
            </ThemedView>
            <ThemedText style={styles.price}>{restaurant.price}</ThemedText>
          </ThemedView>
        </ThemedView>
      </ThemedView>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginVertical: 8,
  },
  card: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: 64,
    height: 64,
    borderRadius: 8,
    marginRight: 16,
  },
  info: {
    flex: 1,
    justifyContent: 'center',
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  cuisine: {
    fontSize: 14,
    color: '#666',
  },
  cuisinePriceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  price: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  ratingPriceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 4,
  },
  addButton: {
    backgroundColor: '#10B981',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
    alignSelf: 'flex-start',
  },
  addButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 12,
  },
});
