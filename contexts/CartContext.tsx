import { router } from 'expo-router';
import { addDoc, collection, getDocs } from 'firebase/firestore';
import React, { createContext, ReactNode, useContext, useEffect, useReducer } from 'react';
import { db } from '../FirebaseConfig';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  restaurantId: string;
  image: any;
  isLocal: boolean;
}

interface CartState {
  items: CartItem[];
  total: number;
}

type CartAction =
  | { type: 'ADD_ITEM'; payload: Omit<CartItem, 'quantity'> }
  | { type: 'REMOVE_ITEM'; payload: { id: string } }
  | { type: 'UPDATE_QUANTITY'; payload: { id: string; quantity: number } }
  | { type: 'SET_CART'; payload: CartItem[] }
  | { type: 'CLEAR_CART' };

const initialState: CartState = {
  items: [],
  total: 0,
};

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingItem = state.items.find(item => item.id === action.payload.id);
      let newItems: CartItem[];

      if (existingItem) {
        newItems = state.items.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        newItems = [...state.items, { ...action.payload, quantity: 1 }];
      }

      const total = newItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
      return { items: newItems, total };
    }
    case 'REMOVE_ITEM': {
      const newItems = state.items.filter(item => item.id !== action.payload.id);
      const total = newItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
      return { items: newItems, total };
    }
    case 'UPDATE_QUANTITY': {
      if (action.payload.quantity <= 0) {
        return cartReducer(state, { type: 'REMOVE_ITEM', payload: { id: action.payload.id } });
      }

      const newItems = state.items.map(item =>
        item.id === action.payload.id
          ? { ...item, quantity: action.payload.quantity }
          : item
      );
      const total = newItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
      return { items: newItems, total };
    }
    case 'SET_CART': {
      const total = action.payload.reduce((sum, item) => sum + item.price * item.quantity, 0);
      return { items: action.payload, total };
    }
    case 'CLEAR_CART':
      return initialState;
    default:
      return state;
  }
}

interface CartContextType {
  state: CartState;
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // ✅ Load existing cart items from Firestore (optional)
  useEffect(() => {
    const fetchCartItems = async () => {
      try {
        const snapshot = await getDocs(collection(db, 'cartItems'));
        const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as CartItem[];
        if (items.length > 0) {
          dispatch({ type: 'SET_CART', payload: items });
        }
      } catch (error) {
        console.error('Error fetching cart items from Firestore:', error);
      }
    };
    fetchCartItems();
  }, []);

  // ✅ Add item to local cart + Firestore
  const addItem = async (item: Omit<CartItem, 'quantity'>) => {
    dispatch({ type: 'ADD_ITEM', payload: item });
    router.push('/cart');

    try {
      await addDoc(collection(db, 'cartItems'), {
        id: item.id,
        name: item.name,
        price: item.price,
        restaurantId: item.restaurantId,
        image: item.image,
        isLocal: item.isLocal,
        quantity: 1,
        addedAt: new Date(),
      });
      console.log('Item added to Firestore cart:', item.name);
    } catch (error) {
      console.error('Error adding item to Firestore:', error);
    }
  };

  const removeItem = (id: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: { id } });
    // You can also delete it from Firestore if needed using deleteDoc()
  };

  const updateQuantity = (id: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
    // Optionally clear from Firestore too
  };

  return (
    <CartContext.Provider value={{ state, addItem, removeItem, updateQuantity, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
