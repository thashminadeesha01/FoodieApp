import { onAuthStateChanged, User } from 'firebase/auth';
import { addDoc, collection, doc, getDoc, getDocs } from 'firebase/firestore';
import React, { createContext, ReactNode, useContext, useEffect, useReducer } from 'react';
import { auth, db } from '../FirebaseConfig';

export interface ProfileData {
  name: string;
  email: string;
}

export interface Address {
  id: string;
  address: string;
}

interface ProfileState {
  profile: ProfileData;
  addresses: Address[];
  user: User | null;
  loading: boolean;
}

type ProfileAction =
  | { type: 'UPDATE_PROFILE'; payload: Partial<ProfileData> }
  | { type: 'SET_PROFILE'; payload: ProfileData }
  | { type: 'SET_ADDRESSES'; payload: Address[] }
  | { type: 'ADD_ADDRESS'; payload: Address }
  | { type: 'SET_USER'; payload: User | null }
  | { type: 'SET_LOADING'; payload: boolean };

const initialState: ProfileState = {
  profile: {
    name: 'John Doe',
    email: 'john.doe@email.com',
  },
  addresses: [],
  user: null,
  loading: true,
};

function profileReducer(state: ProfileState, action: ProfileAction): ProfileState {
  switch (action.type) {
    case 'UPDATE_PROFILE':
      return {
        ...state,
        profile: { ...state.profile, ...action.payload },
      };
    case 'SET_PROFILE':
      return {
        ...state,
        profile: action.payload,
      };
    case 'SET_ADDRESSES':
      return {
        ...state,
        addresses: action.payload,
      };
    case 'ADD_ADDRESS':
      return {
        ...state,
        addresses: [...state.addresses, action.payload],
      };
    case 'SET_USER':
      return {
        ...state,
        user: action.payload,
      };
    case 'SET_LOADING':
      return {
        ...state,
        loading: action.payload,
      };
    default:
      return state;
  }
}

interface ProfileContextType {
  state: ProfileState;
  updateProfile: (updates: Partial<ProfileData>) => void;
  addAddress: (address: string) => Promise<void>;
  fetchAddresses: () => Promise<void>;
  fetchProfile: () => Promise<void>;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(profileReducer, initialState);

  const updateProfile = (updates: Partial<ProfileData>) => {
    dispatch({ type: 'UPDATE_PROFILE', payload: updates });
  };

  const addAddress = async (address: string) => {
    if (!state.user) {
      console.error('No user logged in');
      return;
    }
    try {
      console.log('Adding address:', address, 'for user:', state.user.uid);
      const userAddressesRef = collection(db, 'users', state.user.uid, 'addresses');
      const docRef = await addDoc(userAddressesRef, { address });
      const newAddress: Address = { id: docRef.id, address };
      dispatch({ type: 'ADD_ADDRESS', payload: newAddress });
      console.log('Address added successfully:', newAddress);
    } catch (error) {
      console.error('Error adding address:', error);
    }
  };

  const fetchProfile = async () => {
    if (!state.user) return;
    try {
      console.log('Fetching profile for user:', state.user.uid);
      const userDocRef = doc(db, 'users', state.user.uid);
      const userDoc = await getDoc(userDocRef);
      if (userDoc.exists()) {
        const data = userDoc.data();
        const profile: ProfileData = {
          name: data.name || state.user.displayName || 'John Doe',
          email: data.email || state.user.email || 'john.doe@email.com',
        };
        console.log('Fetched profile:', profile);
        dispatch({ type: 'SET_PROFILE', payload: profile });
      } else {
        // If no document, use Firebase Auth data
        const profile: ProfileData = {
          name: state.user.displayName || 'John Doe',
          email: state.user.email || 'john.doe@email.com',
        };
        dispatch({ type: 'SET_PROFILE', payload: profile });
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
    }
  };

  const fetchAddresses = async () => {
    if (!state.user) return;
    try {
      console.log('Fetching addresses for user:', state.user.uid);
      const userAddressesRef = collection(db, 'users', state.user.uid, 'addresses');
      const querySnapshot = await getDocs(userAddressesRef);
      const addresses: Address[] = querySnapshot.docs.map(doc => ({
        id: doc.id,
        address: doc.data().address,
      }));
      console.log('Fetched addresses:', addresses);
      dispatch({ type: 'SET_ADDRESSES', payload: addresses });
    } catch (error) {
      console.error('Error fetching addresses:', error);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      dispatch({ type: 'SET_USER', payload: user });
      dispatch({ type: 'SET_LOADING', payload: false });
      if (user) {
        fetchProfile();
        fetchAddresses();
      } else {
        dispatch({ type: 'SET_ADDRESSES', payload: [] });
      }
    });
    return unsubscribe;
  }, []);

  return (
    <ProfileContext.Provider value={{ state, updateProfile, addAddress, fetchAddresses, fetchProfile }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const context = useContext(ProfileContext);
  if (context === undefined) {
    throw new Error('useProfile must be used within a ProfileProvider');
  }
  return context;
}
