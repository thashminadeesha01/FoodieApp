const { initializeApp } = require('firebase/app');
const { getFirestore, collection, addDoc } = require('firebase/firestore');

// Static data for seeding
const restaurants = [
  {
    id: '1',
    name: 'Pizza Palace',
    cuisine: 'Italian',
    rating: 4.5,
    deliveryTime: '25-35 min',
    image: 'pizza.jpg',
    description: 'Authentic Italian pizzas made with fresh ingredients',
    price: 'From Rs. 12.99',
  },
  {
    id: '2',
    name: 'Burger Barn',
    cuisine: 'American',
    rating: 4.2,
    deliveryTime: '15-25 min',
    image: 'burger1.jpeg',
    description: 'Juicy burgers and crispy fries',
    price: 'From Rs. 9.99',
  },
  {
    id: '3',
    name: 'Sushi Spot',
    cuisine: 'Japanese',
    rating: 4.7,
    deliveryTime: '20-30 min',
    image: 'pasta.webp',
    description: 'Fresh sushi and Japanese delicacies',
    price: 'From Rs. 11.99',
  },
];

const foodItems = [
  // Pizza Palace items
  {
    id: '1',
    name: 'Margherita Pizza',
    description: 'Fresh mozzarella, tomato sauce, and basil',
    price: 12.99,
    image: 'pizza.jpg',
    category: 'Pizza',
    restaurantId: '1',
  },
  {
    id: '2',
    name: 'Pepperoni Pizza',
    description: 'Classic pepperoni with mozzarella cheese',
    price: 14.99,
    image: 'pizza.jpg',
    category: 'Pizza',
    restaurantId: '1',
  },
  {
    id: '3',
    name: 'Garlic Bread',
    description: 'Toasted bread with garlic butter',
    price: 5.99,
    image: 'pasta.webp',
    category: 'Sides',
    restaurantId: '1',
  },

  // Burger Barn items
  {
    id: '4',
    name: 'Classic Burger',
    description: 'Beef patty with lettuce, tomato, and cheese',
    price: 9.99,
    image: 'burger1.jpeg',
    category: 'Burger',
    restaurantId: '2',
  },
  {
    id: '5',
    name: 'Cheese Fries',
    description: 'Crispy fries topped with melted cheese',
    price: 6.99,
    image: 'pasta.webp',
    category: 'Sides',
    restaurantId: '2',
  },

  // Pasta Place items
  {
    id: '6',
    name: 'Spaghetti Carbonara',
    description: 'Creamy pasta with bacon and parmesan',
    price: 13.99,
    image: 'pasta.webp',
    category: 'Pasta',
    restaurantId: '3',
  },
  {
    id: '7',
    name: 'Penne Arrabbiata',
    description: 'Spicy tomato sauce with penne pasta',
    price: 11.99,
    image: 'pasta.webp',
    category: 'Pasta',
    restaurantId: '3',
  },
];

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBfRqKnEn4u5P1Q21-KX4QzWEDoDt-Zi0M",
  authDomain: "foodie-app-402f1.firebaseapp.com",
  projectId: "foodie-app-402f1",
  storageBucket: "foodie-app-402f1.firebasestorage.app",
  messagingSenderId: "248642270473",
  appId: "1:248642270473:web:d8364abf990fd96e0b0fd8",
  measurementId: "G-P37BCJM1NR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function seedData() {
  try {
    console.log('Seeding restaurants...');
    for (const restaurant of restaurants) {
      await addDoc(collection(db, 'restaurants'), restaurant);
      console.log(`Added restaurant: ${restaurant.name}`);
    }

    console.log('Seeding food items...');
    for (const foodItem of foodItems) {
      await addDoc(collection(db, 'foodItems'), foodItem);
      console.log(`Added food item: ${foodItem.name}`);
    }

    console.log('Seeding completed successfully!');
  } catch (error) {
    console.error('Error seeding data:', error);
  }
}

seedData();
