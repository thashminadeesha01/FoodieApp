export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  deliveryTime: string;
  image: any;
  description: string;
  price: string;
}

export interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: any;
  category: string;
  restaurantId: string;
  isLocal?: boolean;
}

export const restaurants: Restaurant[] = [
  {
    id: '1',
    name: 'Pizza Palace',
    cuisine: 'Italian',
    rating: 4.5,
    deliveryTime: '25-35 min',
    image: require('../assets/images/pizza.jpg'),
    description: 'Authentic Italian pizzas made with fresh ingredients',
    price: 'From Rs. 1200',
  },
  {
    id: '2',
    name: 'Burger Barn',
    cuisine: 'American',
    rating: 4.2,
    deliveryTime: '15-25 min',
    image: require('../assets/images/burger1.jpeg'),
    description: 'Juicy burgers and crispy fries',
    price: 'From Rs. 800.00',
  },
  {
    id: '3',
    name: 'Pasta Place',
    cuisine: 'Italian',
    rating: 4.6,
    deliveryTime: '20-30 min',
    image: require('../assets/images/pasta.webp'),
    description: 'Delicious pasta dishes with authentic Italian flavors',
    price: 'From Rs. 1100.00',
  },
];

export const foodItems: FoodItem[] = [
  // Pizza Palace items
  {
    id: '1',
    name: 'Margherita Pizza',
    description: 'Fresh mozzarella, tomato sauce, and basil',
    price: 1200,
    image: require('../assets/images/img1.jpeg'),
    category: 'Pizza',
    restaurantId: '1',
  },
  {
    id: '2',
    name: 'Pepperoni Pizza',
    description: 'Classic pepperoni with mozzarella cheese',
    price: 1450,
    image: require('../assets/images/img2.jpeg'),
    category: 'Pizza',
    restaurantId: '1',
  },
  {
    id: '3',
    name: 'Cheese Burger',
    description: 'Beef patty with cheddar cheese and pickles',
    price: 900,
    image: require('../assets/images/img3.jpeg'),
    category: 'Sides',
    restaurantId: '2',
  },

  {
    id: '4',
    name: 'Classic Burger',
    description: 'Beef patty with lettuce, tomato, and cheese',
    price: 875,
    image: require('../assets/images/img4.jpeg'),
    category: 'Burger',
    restaurantId: '2',
  },
  {
    id: '5',
    name: 'Creemy Spaghetti',
    description: 'Spaghetti in a creamy alfredo sauce',
    price: 1100,
    image: require('../assets/images/img5.jpg'),
    category: 'Sides',
    restaurantId: '2',
  },
  // Pasta Place items
  {
    id: '6',
    name: 'Spaghetti Carbonara',
    description: 'Creamy pasta with bacon and parmesan',
    price: 1300,
    image: require('../assets/images/img6.jpeg'),
    category: 'Pasta',
    restaurantId: '3',
  },
  {
    id: '7',
    name: 'Penne Arrabbiata',
    description: 'Spicy tomato sauce with penne pasta',
    price: 1350,
    image: require('../assets/images/img7.jpeg'),
    category: 'Pasta',
    restaurantId: '3',
  },
];
