
import { useContext, useCallback } from 'react';
import { WishlistContext } from '../context/WishlistContext';
import { Project } from '../types';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { useToast } from './useToast';
import { useCart } from './useCart';

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  
  const { state, dispatch } = context;
  const { user, isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const { state: cartState, dispatch: cartDispatch } = useCart();

  const addToWishlist = useCallback(async (project: Project) => {
    dispatch({ type: 'ADD_TO_WISHLIST', payload: project });
    showToast('Added to wishlist!', 'success');
    
    if (isAuthenticated && user) {
        try {
            await api.addProjectToWishlist(user.id, project.id);
        } catch (e) {
            showToast('Failed to save wishlist. Please try again.', 'error');
            dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: project.id }); // Revert on failure
        }
    }
  }, [dispatch, isAuthenticated, user, showToast]);

  const removeFromWishlist = useCallback(async (projectId: string, message: string = 'Removed from wishlist.') => {
    const projectToRemove = state.items.find(item => item.id === projectId);
    dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: projectId });
    showToast(message, 'success');

    if (isAuthenticated && user && projectToRemove) {
        try {
            await api.removeProjectFromWishlist(user.id, projectId);
        } catch (e) {
            showToast('Failed to update wishlist. Please try again.', 'error');
            dispatch({ type: 'ADD_TO_WISHLIST', payload: projectToRemove }); // Revert on failure
        }
    }
  }, [state.items, dispatch, isAuthenticated, user, showToast]);
  
  const moveToCart = useCallback(async (project: Project) => {
      const isInCart = cartState.items.some(item => item.project.id === project.id);
      if (isInCart) {
          showToast('This project is already in your cart.', 'success');
          return;
      }
      cartDispatch({ type: 'ADD_ITEM', payload: project });
      await removeFromWishlist(project.id, 'Project moved to cart!');
  }, [cartState.items, cartDispatch, removeFromWishlist, showToast]);
  
  const isWishlisted = useCallback((projectId: string) => {
    return state.items.some(item => item.id === projectId);
  }, [state.items]);

  return { 
    wishlistedItems: state.items, 
    addToWishlist, 
    removeFromWishlist,
    moveToCart,
    isWishlisted 
  };
};
