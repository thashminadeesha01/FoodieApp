import { collection, getDocs } from 'firebase/firestore';
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { db } from '../FirebaseConfig';
import { FoodItem, Restaurant } from '../constants/data';

interface RestaurantContextType {
  restaurants: Restaurant[];
  foodItems: FoodItem[];
  loading: boolean;
}

const RestaurantContext = createContext<RestaurantContextType | undefined>(undefined);

export function RestaurantProvider({ children }: { children: ReactNode }) {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [foodItems, setFoodItems] = useState<FoodItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const restaurantsSnapshot = await getDocs(collection(db, 'restaurants'));
        const restaurantsData = restaurantsSnapshot.docs.map(doc => {
          const data = doc.data();
          const imageMap: { [key: string]: any } = {
            'pizza.jpg': require('../assets/images/pizza.jpg'),
            'burger1.jpeg': require('../assets/images/burger1.jpeg'),
            'pasta.webp': require('../assets/images/pasta.webp'),
          };
          const image = imageMap[data.image] || require('../assets/images/pizza.jpg');
          return {
            id: doc.id,
            ...data,
            image,
          };
        }) as Restaurant[];
        setRestaurants(restaurantsData);

        const foodItemsSnapshot = await getDocs(collection(db, 'foodItems'));
        const foodItemsData = foodItemsSnapshot.docs.map(doc => {
          const data = doc.data();
          const imageMap: { [key: string]: any } = {
            'pizza.jpg': require('../assets/images/pizza.jpg'),
            'burger1.jpeg': require('../assets/images/burger1.jpeg'),
            'pasta.webp': require('../assets/images/pasta.webp'),
          };
          const image = imageMap[data.image] || require('../assets/images/pizza.jpg');
          return {
            id: doc.id,
            ...data,
            image,
          };
        }) as FoodItem[];
        setFoodItems(foodItemsData);

        // If no data from Firestore, fall back to local data
        if (restaurantsData.length === 0 || foodItemsData.length === 0) {
          const { restaurants: localRestaurants, foodItems: localFoodItems } = require('../constants/data');
          setRestaurants(localRestaurants);
          setFoodItems(localFoodItems);
        }
      } catch (error) {
        console.error('Error fetching data from Firestore, falling back to local data:', error);
        // Fallback to local data if Firestore fails
        const { restaurants: localRestaurants, foodItems: localFoodItems } = require('../constants/data');
        setRestaurants(localRestaurants);
        setFoodItems(localFoodItems);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <RestaurantContext.Provider value={{ restaurants, foodItems, loading }}>
      {children}
    </RestaurantContext.Provider>
  );
}

export function useRestaurant() {
  const context = useContext(RestaurantContext);
  if (context === undefined) {
    throw new Error('useRestaurant must be used within a RestaurantProvider');
  }
  return context;
}
