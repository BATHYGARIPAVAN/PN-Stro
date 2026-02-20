
import React, { createContext, useReducer, useEffect, ReactNode, Dispatch } from 'react';
import { Project } from '../types';
import { useAuth } from './AuthContext';
import { api } from '../services/api';

interface WishlistState {
  items: Project[];
}

type WishlistAction =
  | { type: 'ADD_TO_WISHLIST'; payload: Project }
  | { type: 'REMOVE_FROM_WISHLIST'; payload: string }
  | { type: 'SET_STATE'; payload: WishlistState };

const initialState: WishlistState = {
  items: [],
};

const wishlistReducer = (state: WishlistState, action: WishlistAction): WishlistState => {
  switch (action.type) {
    case 'ADD_TO_WISHLIST': {
      if (state.items.some(item => item.id === action.payload.id)) {
        return state;
      }
      return {
        ...state,
        items: [...state.items, action.payload],
      };
    }
    case 'REMOVE_FROM_WISHLIST':
      return {
        ...state,
        items: state.items.filter(item => item.id !== action.payload),
      };
    case 'SET_STATE':
        return action.payload;
    default:
      return state;
  }
};

export const WishlistContext = createContext<{ state: WishlistState; dispatch: Dispatch<WishlistAction> } | undefined>(undefined);

export const WishlistProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(wishlistReducer, initialState);
  const { user, isAuthenticated } = useAuth();

  // Load initial state from API (for users) or localStorage (for guests)
  useEffect(() => {
    const loadWishlist = async () => {
        if (isAuthenticated && user) {
            try {
                const apiWishlistItems = await api.getWishlistByBuyerId(user.id);
                dispatch({ type: 'SET_STATE', payload: { items: apiWishlistItems } });
            } catch (error) {
                console.error("Failed to fetch wishlist from API", error);
            }
        } else {
            try {
                const storedWishlist = localStorage.getItem('pn-project-store-wishlist-guest');
                if (storedWishlist) {
                    dispatch({ type: 'SET_STATE', payload: JSON.parse(storedWishlist) });
                }
            } catch (error) {
                 console.error("Could not parse guest wishlist from localStorage", error);
            }
        }
    };
    loadWishlist();
  }, [isAuthenticated, user]);
  
  // Persist state to localStorage for guest users
  useEffect(() => {
    if (!isAuthenticated) { 
        localStorage.setItem('pn-project-store-wishlist-guest', JSON.stringify(state));
    }
  }, [state, isAuthenticated]);

  return <WishlistContext.Provider value={{ state, dispatch }}>{children}</WishlistContext.Provider>;
};
