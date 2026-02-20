
import React from 'react';

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: string;
  price: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  tags: string[];
  features: string[];
  technologies: string[];
  imageUrl: string;
  gallery: string[];
  demoVideoUrl?: string;
  seller: {
    id: string;
    name: string;
  };
  rating: number;
  reviews: number;
  status: 'Approved' | 'Pending' | 'Rejected' | 'Draft' | 'Suspended';
  createdDate: string;
  // Analytics data
  views: number;
  downloads: number;
  sales: number;
}

export interface CartItem {
  project: Project;
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'buyer' | 'seller' | 'admin';
  themePreference?: 'light' | 'dark';
  registrationDate: string;
  status: 'Active' | 'Pending Approval' | 'Banned';
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  link?: string;
}

export interface Category {
  slug: string;
  name: string;
  description: string;
  icon: React.ReactElement;
}

export interface Order {
    id: string;
    projectTitle: string;
    projectId: string;
    buyerId: string;
    buyerName: string;
    sellerName: string;
    price: number;
    orderDate: string;
    paymentMethod: 'Card' | 'UPI' | 'Net Banking';
    status: 'Completed' | 'Pending' | 'Failed';
}
