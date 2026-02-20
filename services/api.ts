
import React from 'react';
import { Project, Notification, Category, Order, User } from '../types';

// Modern Outline Icons (Heroicons style)
const CodeIcon = (props: any) => React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor", ...props },
  // Fix: changed strokeLinejoin="round" to strokeLinejoin: "round"
  React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" })
);
const MobileIcon = (props: any) => React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor", ...props },
  // Fix: changed strokeLinejoin="round" to strokeLinejoin: "round"
  React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" })
);
const AiIcon = (props: any) => React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor", ...props },
  // Fix: changed strokeLinejoin="round" to strokeLinejoin: "round"
  React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" })
);
const DataIcon = (props: any) => React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor", ...props },
  // Fix: changed strokeLinejoin="round" to strokeLinejoin: "round"
  React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" })
);
const ECommerceIcon = (props: any) => React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor", ...props },
  // Fix: changed strokeLinejoin="round" to strokeLinejoin: "round"
  React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" })
);
const GameIcon = (props: any) => React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor", ...props },
  // Fix: changed strokeLinejoin="round" to strokeLinejoin: "round"
  React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z" })
);
const CloudIcon = (props: any) => React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor", ...props },
  // Fix: changed strokeLinejoin="round" to strokeLinejoin: "round"
  React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z" })
);
const SecurityIcon = (props: any) => React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor", ...props },
  // Fix: changed strokeLinejoin="round" to strokeLinejoin: "round"
  React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" })
);


let MOCK_PROJECTS: Project[] = [
  {
    id: '1',
    title: 'E-commerce React Storefront',
    description: 'A complete e-commerce solution with cart, checkout, and payments.',
    longDescription: 'This project is a full-featured e-commerce storefront built with React, Redux, and Express. It includes user authentication, product catalog, shopping cart, and Stripe integration for payments. The backend is powered by Node.js and MongoDB. It\'s a perfect starting point for any online store.',
    category: 'E-Commerce',
    price: 3999,
    difficulty: 'Intermediate',
    tags: ['react', 'ecommerce', 'redux', 'stripe'],
    features: ['User Authentication', 'Shopping Cart', 'Product Management', 'Payment Gateway'],
    technologies: ['React', 'Redux Toolkit', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    imageUrl: 'https://picsum.photos/seed/project1/600/400',
    gallery: [
      'https://picsum.photos/seed/gallery1a/800/600',
      'https://picsum.photos/seed/gallery1b/800/600',
      'https://picsum.photos/seed/gallery1c/800/600'
    ],
    demoVideoUrl: 'https://www.w3.org/2001/01/mov_bbb.mp4',
    seller: { id: 'seller1', name: 'ProCoders' },
    rating: 4.8,
    reviews: 120,
    status: 'Approved',
    createdDate: '2024-05-10',
    views: 1500,
    downloads: 120,
    sales: 50,
  },
  {
    id: '2',
    title: 'Mobile Fitness Tracker App',
    description: 'Track workouts and progress with this React Native application.',
    longDescription: 'A cross-platform mobile app for fitness enthusiasts. Built with React Native and Firebase, it allows users to log workouts, track progress with charts, set goals, and connect with friends. Features real-time data synchronization and push notifications.',
    category: 'Mobile Apps',
    price: 2999,
    difficulty: 'Intermediate',
    tags: ['react-native', 'fitness', 'mobile', 'firebase'],
    features: ['Workout Logging', 'Progress Charts', 'Social Features', 'Goal Setting'],
    technologies: ['React Native', 'Firebase', 'Chart.js', 'Expo'],
    imageUrl: 'https://picsum.photos/seed/project2/600/400',
    gallery: [
      'https://picsum.photos/seed/gallery2a/800/600',
      'https://picsum.photos/seed/gallery2b/800/600',
    ],
    seller: { id: 'seller2', name: 'MobileMasters' },
    rating: 4.5,
    reviews: 85,
    status: 'Approved',
    createdDate: '2024-04-22',
    views: 950,
    downloads: 85,
    sales: 35,
  },
  {
    id: '3',
    title: 'Admin Dashboard Template',
    description: 'A feature-rich admin dashboard with charts, tables, and widgets.',
    longDescription: 'A powerful and flexible admin dashboard built with React and Tailwind CSS. It comes with pre-built pages for analytics, user management, and settings. Easily customizable and fully responsive.',
    category: 'Web Development',
    price: 1999,
    difficulty: 'Beginner',
    tags: ['react', 'dashboard', 'admin', 'charts'],
    features: ['Data Visualization', 'Responsive Tables', 'Dark Mode', 'Customizable Widgets'],
    technologies: ['React', 'Tailwind CSS', 'Recharts', 'React Hook Form'],
    imageUrl: 'https://picsum.photos/seed/project3/600/400',
    gallery: [
       'https://picsum.photos/seed/gallery3a/800/600',
    ],
    demoVideoUrl: 'https://www.w3.org/2001/01/mov_bbb.mp4',
    seller: { id: 'seller1', name: 'ProCoders' },
    rating: 5.0,
    reviews: 210,
    status: 'Suspended',
    createdDate: '2024-05-01',
    views: 2200,
    downloads: 210,
    sales: 90,
  },
  {
    id: '4',
    title: 'Real-time Chat Application',
    description: 'A full-stack chat app using WebSockets for instant messaging.',
    longDescription: 'Build your own Slack or Discord clone with this real-time chat application. It uses Node.js with Socket.IO on the backend and React on the frontend for a seamless messaging experience. Supports multiple rooms, private messages, and user presence indicators.',
    category: 'Web Development',
    price: 4999,
    difficulty: 'Advanced',
    tags: ['chat', 'websockets', 'nodejs', 'react'],
    features: ['Real-time Messaging', 'Multiple Chat Rooms', 'User Online Status', 'Typing Indicators'],
    technologies: ['React', 'Node.js', 'Socket.IO', 'Express', 'MongoDB'],
    imageUrl: 'https://picsum.photos/seed/project4/600/400',
    gallery: [
      'https://picsum.photos/seed/gallery4a/800/600',
      'https://picsum.photos/seed/gallery4b/800/600',
    ],
    seller: { id: 'seller3', name: 'SocketGurus' },
    rating: 4.9,
    reviews: 95,
    status: 'Approved',
    createdDate: '2024-03-15',
    views: 1800,
    downloads: 95,
    sales: 40,
  },
  {
    id: '5',
    title: 'Portfolio Website Generator',
    description: 'Create and deploy a stunning developer portfolio in minutes.',
    longDescription: 'A Next.js application that allows users to input their information and generate a beautiful, responsive, and SEO-friendly portfolio website. Integrated with Vercel for one-click deployment.',
    category: 'Web Development',
    price: 999,
    difficulty: 'Beginner',
    tags: ['nextjs', 'portfolio', 'tool', 'vercel'],
    features: ['Multiple Templates', 'Content Management', 'SEO Optimized', 'One-click Deploy'],
    technologies: ['Next.js', 'React', 'Tailwind CSS', 'Vercel'],
    imageUrl: 'https://picsum.photos/seed/project5/600/400',
    gallery: [],
    seller: { id: 'seller2', name: 'MobileMasters' },
    rating: 4.7,
    reviews: 150,
    status: 'Rejected',
    createdDate: '2024-02-20',
    views: 1100,
    downloads: 150,
    sales: 75,
  },
  {
    id: '6',
    title: 'AI-Powered Blog Writer',
    description: 'Leverage Gemini API to generate blog posts automatically.',
    longDescription: 'A web application that integrates with the Google Gemini API to generate high-quality blog posts from a simple prompt. The app features a clean editor, topic suggestions, and the ability to fine-tune the generated content.',
    category: 'AI & Machine Learning',
    price: 6499,
    difficulty: 'Advanced',
    tags: ['ai', 'gemini', 'blogging', 'saas'],
    features: ['AI Content Generation', 'Rich Text Editor', 'Topic Suggestions', 'Export to Markdown'],
    technologies: ['React', 'Next.js', 'Gemini API', 'Tailwind CSS', 'Firebase'],
    imageUrl: 'https://picsum.photos/seed/project6/600/400',
    gallery: [
      'https://picsum.photos/seed/gallery6a/800/600',
    ],
    demoVideoUrl: 'https://www.w3.org/2001/01/mov_bbb.mp4',
    seller: { id: 'seller3', name: 'SocketGurus' },
    rating: 5.0,
    reviews: 42,
    status: 'Approved',
    createdDate: '2024-05-18',
    views: 3000,
    downloads: 42,
    sales: 15,
  },
   {
    id: '7',
    title: 'New Social Media App',
    description: 'A new social media concept.',
    longDescription: 'A new social media concept.',
    category: 'Mobile Apps',
    price: 5999,
    difficulty: 'Intermediate',
    tags: ['social', 'mobile'],
    features: ['Feed', 'Messaging'],
    technologies: ['Flutter', 'Dart'],
    imageUrl: 'https://picsum.photos/seed/project7/600/400',
    gallery: [],
    seller: { id: 'seller1', name: 'ProCoders' },
    rating: 0,
    reviews: 0,
    status: 'Pending',
    createdDate: '2024-05-25',
    views: 50,
    downloads: 0,
    sales: 0,
  },
  {
    id: '8',
    title: 'Inventory Management System',
    description: 'A tool for small businesses.',
    longDescription: 'A tool for small businesses.',
    category: 'Web Development',
    price: 2499,
    difficulty: 'Intermediate',
    tags: ['inventory', 'business'],
    features: ['Stock tracking', 'Reports'],
    technologies: ['React', 'Node.js'],
    imageUrl: 'https://picsum.photos/seed/project8/600/400',
    gallery: [],
    seller: { id: 'seller1', name: 'ProCoders' },
    rating: 0,
    reviews: 0,
    status: 'Draft',
    createdDate: '2024-05-28',
    views: 10,
    downloads: 0,
    sales: 0,
  },
];

let MOCK_NOTIFICATIONS: Notification[] = [
    { id: 'n1', userId: 'seller1', title: 'New Sale!', message: 'You have sold "E-commerce React Storefront" for ₹3999.', timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(), read: false, link: '/seller/sales' },
    { id: 'n2', userId: 'seller1', title: 'Project Rejected', message: 'Your project "Marketing Landing Page" was rejected. Reason: Not enough features.', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), read: false },
    { id: 'n3', userId: 'seller1', title: 'Payment Received', message: 'A payment of ₹10,500 has been transferred to your account.', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(), read: true },
    { id: 'n4', userId: 'buyer1', title: 'Order Confirmed', message: 'Your order for "AI-Powered Blog Writer" is confirmed.', timestamp: new Date(Date.now() - 1000 * 60 * 1).toISOString(), read: false, link: '/buyer/projects' },
    { id: 'n5', userId: 'buyer1', title: 'Download Ready', message: 'Your download for "E-commerce React Storefront" is now available.', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), read: true, link: '/buyer/projects' },
    { id: 'n6', userId: 'admin1', title: 'New Seller Registered', message: 'A new seller, "CreativeMinds", has registered and is awaiting approval.', timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(), read: false, link: '/admin/users' },
];

const MOCK_CATEGORIES: Category[] = [
    { slug: 'web-development', name: 'Web Development', description: 'Projects for building websites, web apps, and backend services.', icon: React.createElement(CodeIcon) },
    { slug: 'mobile-apps', name: 'Mobile Apps', description: 'Build native or cross-platform apps for iOS and Android.', icon: React.createElement(MobileIcon) },
    { slug: 'ai-ml', name: 'AI & Machine Learning', description: 'Integrate intelligence into your applications with AI models.', icon: React.createElement(AiIcon) },
    { slug: 'data-science', name: 'Data Science', description: 'Scripts and notebooks for data analysis and visualization.', icon: React.createElement(DataIcon) },
    { slug: 'e-commerce', name: 'E-Commerce', description: 'Complete solutions for building online stores and marketplaces.', icon: React.createElement(ECommerceIcon) },
    { slug: 'game-development', name: 'Game Development', description: 'Assets and templates for creating interactive games.', icon: React.createElement(GameIcon) },
    { slug: 'cloud-devops', name: 'Cloud & DevOps', description: 'Infrastructure as code, CI/CD pipelines, and serverless apps.', icon: React.createElement(CloudIcon) },
    { slug: 'cybersecurity', name: 'Cybersecurity', description: 'Tools and scripts for security analysis and protection.', icon: React.createElement(SecurityIcon) },
];

const MOCK_ALL_ORDERS_FOR_ADMIN: Order[] = [
    // May Orders
    { id: 'ord1', projectId: '1', projectTitle: 'E-commerce React Storefront', buyerId: 'buyer1', buyerName: 'Alice Johnson', sellerName: 'ProCoders', orderDate: '2024-05-20', price: 3999, paymentMethod: 'Card', status: 'Completed' },
    { id: 'ord2', projectId: '6', projectTitle: 'AI-Powered Blog Writer', buyerId: 'buyer2', buyerName: 'John Doe', sellerName: 'SocketGurus', orderDate: '2024-05-19', price: 6499, paymentMethod: 'UPI', status: 'Completed' },
    { id: 'ord3', projectId: '5', projectTitle: 'Portfolio Website Generator', buyerId: 'buyer1', buyerName: 'Bob Williams', sellerName: 'MobileMasters', orderDate: '2024-05-18', price: 999, paymentMethod: 'Net Banking', status: 'Completed' },
    { id: 'ord4', projectId: '2', projectTitle: 'Mobile Fitness Tracker App', buyerId: 'buyer3', buyerName: 'Jane Smith', sellerName: 'MobileMasters', orderDate: '2024-05-17', price: 2999, paymentMethod: 'Card', status: 'Pending' },
    { id: 'ord5', projectId: '3', projectTitle: 'Admin Dashboard Template', buyerId: 'buyer2', buyerName: 'Sam Wilson', sellerName: 'ProCoders', orderDate: '2024-05-16', price: 1999, paymentMethod: 'Card', status: 'Failed' },
    // April Orders
    { id: 'ord6', projectId: '1', projectTitle: 'E-commerce React Storefront', buyerId: 'buyer1', buyerName: 'Mike Ross', sellerName: 'ProCoders', orderDate: '2024-04-10', price: 3999, paymentMethod: 'Card', status: 'Completed' },
    { id: 'ord7', projectId: '4', projectTitle: 'Real-time Chat Application', buyerId: 'buyer1', buyerName: 'Rachel Green', sellerName: 'SocketGurus', orderDate: '2024-04-15', price: 4999, paymentMethod: 'Card', status: 'Completed' },
    { id: 'ord8', projectId: '2', projectTitle: 'Mobile Fitness Tracker App', buyerId: 'buyer2', buyerName: 'Monica Geller', sellerName: 'MobileMasters', orderDate: '2024-04-22', price: 2999, paymentMethod: 'UPI', status: 'Completed' },
    { id: 'ord9', projectId: '1', projectTitle: 'E-commerce React Storefront', buyerId: 'buyer3', buyerName: 'Chandler Bing', sellerName: 'ProCoders', orderDate: '2024-04-25', price: 3999, paymentMethod: 'Card', status: 'Completed' },
    // March Orders
    { id: 'ord10', projectId: '6', projectTitle: 'AI-Powered Blog Writer', buyerId: 'buyer1', buyerName: 'Joey Tribbiani', sellerName: 'SocketGurus', orderDate: '2024-03-05', price: 6499, paymentMethod: 'UPI', status: 'Completed' },
    { id: 'ord11', projectId: '3', projectTitle: 'Admin Dashboard Template', buyerId: 'buyer1', buyerName: 'Phoebe Buffay', sellerName: 'ProCoders', orderDate: '2024-03-20', price: 1999, paymentMethod: 'Card', status: 'Completed' },
    // Feb Orders
    { id: 'ord12', projectId: '5', projectTitle: 'Portfolio Website Generator', buyerId: 'buyer2', buyerName: 'Ross Geller', sellerName: 'MobileMasters', orderDate: '2024-02-14', price: 999, paymentMethod: 'Net Banking', status: 'Completed' },
    { id: 'ord13', projectId: '1', projectTitle: 'E-commerce React Storefront', buyerId: 'buyer3', buyerName: 'Janice', sellerName: 'ProCoders', orderDate: '2024-02-28', price: 3999, paymentMethod: 'Card', status: 'Completed' },
    // Jan Orders
    { id: 'ord14', projectId: '2', projectTitle: 'Mobile Fitness Tracker App', buyerId: 'buyer1', buyerName: 'Gunther', sellerName: 'MobileMasters', orderDate: '2024-01-15', price: 2999, paymentMethod: 'UPI', status: 'Completed' },
    { id: 'ord15', projectId: '3', projectTitle: 'Admin Dashboard Template', buyerId: 'buyer2', buyerName: 'Ben Geller', sellerName: 'ProCoders', orderDate: '2024-01-30', price: 1999, paymentMethod: 'Card', status: 'Completed' },
];

let MOCK_WISHLIST_DB: { userId: string; projectId: string }[] = [
  { userId: 'buyer1', projectId: '2' },
  { userId: 'buyer1', projectId: '4' },
];

let MOCK_USERS_DB: User[] = [
    { id: 'admin1', name: 'Super Admin', email: 'admin@test.com', role: 'admin', themePreference: 'light', registrationDate: '2023-01-15', status: 'Active' },
    { id: 'seller1', name: 'ProCoders', email: 'seller@test.com', role: 'seller', themePreference: 'dark', registrationDate: '2023-08-20', status: 'Active' },
    { id: 'seller2', name: 'MobileMasters', email: 'mobile@masters.com', role: 'seller', themePreference: 'dark', registrationDate: '2023-11-05', status: 'Active' },
    { id: 'seller3', name: 'SocketGurus', email: 'guru@socket.com', role: 'seller', themePreference: 'light', registrationDate: '2024-02-10', status: 'Active' },
    { id: 'seller4', name: 'CreativeMinds', email: 'creative@minds.com', role: 'seller', themePreference: 'dark', registrationDate: '2024-05-20', status: 'Pending Approval' },
    { id: 'buyer1', name: 'John Buyer', email: 'buyer@test.com', role: 'buyer', themePreference: 'dark', registrationDate: '2024-01-25', status: 'Active' },
    { id: 'buyer2', name: 'Jane Shopper', email: 'jane@shopper.com', role: 'buyer', themePreference: 'light', registrationDate: '2024-03-30', status: 'Active' },
    { id: 'buyer3', name: 'Banned User', email: 'banned@user.com', role: 'buyer', themePreference: 'dark', registrationDate: '2024-04-01', status: 'Banned' },
];


export const api = {
  getProjects: async (): Promise<Project[]> => {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve(MOCK_PROJECTS.filter(p => p.status === 'Approved'));
      }, 500);
    });
  },
  getProjectsBySeller: async (sellerId: string): Promise<Project[]> => {
     return new Promise(resolve => {
      setTimeout(() => {
        const projects = MOCK_PROJECTS.filter(p => p.seller.id === sellerId);
        resolve(projects);
      }, 500);
    });
  },
  getProjectById: async (id: string): Promise<Project | undefined> => {
    return new Promise(resolve => {
      setTimeout(() => {
        const project = MOCK_PROJECTS.find(p => p.id === id);
        resolve(project);
      }, 500);
    });
  },
  updateProject: async (id: string, updates: Partial<Project>): Promise<Project> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const index = MOCK_PROJECTS.findIndex(p => p.id === id);
            if (index === -1) {
                reject(new Error("Project not found"));
                return;
            }
            const updatedProject = { ...MOCK_PROJECTS[index], ...updates };
            MOCK_PROJECTS[index] = updatedProject;
            resolve(updatedProject);
        }, 800);
    });
  },
  deleteProject: async (id: string): Promise<boolean> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            MOCK_PROJECTS = MOCK_PROJECTS.filter(p => p.id !== id);
            resolve(true);
        }, 600);
    });
  },
  getFeaturedProjects: async (): Promise<Project[]> => {
     return new Promise(resolve => {
      setTimeout(() => {
        const featured = MOCK_PROJECTS
            .filter(p => p.status === 'Approved')
            .sort((a, b) => b.rating - a.rating).slice(0, 3);
        resolve(featured);
      }, 300);
    });
  },
  // --- User Preferences ---
  updateUserThemePreference: async (userId: string, theme: 'light' | 'dark'): Promise<boolean> => {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log(`Updating theme for user ${userId} to ${theme}. (Mock API call)`);
            resolve(true);
        }, 200);
    });
  },
  // --- Categories API ---
  getCategories: async (): Promise<Category[]> => {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(MOCK_CATEGORIES);
        }, 200);
    });
  },
  // --- Buyer Orders API ---
  getOrdersByBuyer: async (buyerId: string): Promise<any[]> => {
      return new Promise(resolve => {
          setTimeout(() => {
             // Filter by buyerId now that it is available in Order type
             const buyerOrders = MOCK_ALL_ORDERS_FOR_ADMIN.filter(o => o.buyerId === buyerId);
             resolve(buyerOrders);
          }, 400);
      });
  },
  createOrder: async (order: Omit<Order, 'id' | 'orderDate' | 'status'>): Promise<Order> => {
      return new Promise(resolve => {
          setTimeout(() => {
              const newOrder: Order = {
                  ...order,
                  id: `ord-${Date.now()}`,
                  orderDate: new Date().toISOString(),
                  status: 'Completed'
              };
              MOCK_ALL_ORDERS_FOR_ADMIN.unshift(newOrder);
              resolve(newOrder);
          }, 500);
      });
  },
  // --- Wishlist API ---
  getWishlistByBuyerId: async (buyerId: string): Promise<Project[]> => {
      return new Promise(resolve => {
          setTimeout(() => {
              const wishlistProjectIds = MOCK_WISHLIST_DB
                  .filter(item => item.userId === buyerId)
                  .map(item => item.projectId);
              const projects = MOCK_PROJECTS.filter(p => wishlistProjectIds.includes(p.id));
              resolve(projects);
          }, 300);
      });
  },
  addProjectToWishlist: async (userId: string, projectId: string): Promise<boolean> => {
      return new Promise(resolve => {
          setTimeout(() => {
              if (!MOCK_WISHLIST_DB.some(item => item.userId === userId && item.projectId === projectId)) {
                  MOCK_WISHLIST_DB.push({ userId, projectId });
              }
              resolve(true);
          }, 200);
      });
  },
  removeProjectFromWishlist: async (userId: string, projectId: string): Promise<boolean> => {
      return new Promise(resolve => {
          setTimeout(() => {
              MOCK_WISHLIST_DB = MOCK_WISHLIST_DB.filter(item => item.userId !== userId || item.projectId !== projectId);
              resolve(true);
          }, 200);
      });
  },
  // --- Notification API ---
  getNotifications: async (userId: string): Promise<Notification[]> => {
      return new Promise(resolve => {
          setTimeout(() => {
              const userNotifications = MOCK_NOTIFICATIONS.filter(n => n.userId === userId).sort((a,b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
              resolve(userNotifications);
          }, 300);
      });
  },
  markAsRead: async (notificationId: string): Promise<boolean> => {
      return new Promise(resolve => {
          setTimeout(() => {
              MOCK_NOTIFICATIONS = MOCK_NOTIFICATIONS.map(n => n.id === notificationId ? { ...n, read: true } : n);
              resolve(true);
          }, 100);
      });
  },
  markAllAsRead: async (userId: string): Promise<boolean> => {
       return new Promise(resolve => {
          setTimeout(() => {
              MOCK_NOTIFICATIONS = MOCK_NOTIFICATIONS.map(n => n.userId === userId ? { ...n, read: true } : n);
              resolve(true);
          }, 100);
      });
  },
  addNotification: async (notificationData: Omit<Notification, 'id' | 'timestamp' | 'read'>): Promise<Notification> => {
      return new Promise(resolve => {
          setTimeout(() => {
              const newNotification: Notification = {
                  ...notificationData,
                  id: `n${Date.now()}`,
                  timestamp: new Date().toISOString(),
                  read: false,
              };
              MOCK_NOTIFICATIONS.unshift(newNotification);
              resolve(newNotification);
          }, 50);
      });
  },
  deleteNotification: async (notificationId: string): Promise<boolean> => {
      return new Promise(resolve => {
          setTimeout(() => {
              MOCK_NOTIFICATIONS = MOCK_NOTIFICATIONS.filter(n => n.id !== notificationId);
              resolve(true);
          }, 100);
      });
  },
  // --- Admin API ---
  getAllUsers: async (): Promise<User[]> => {
      return new Promise(resolve => setTimeout(() => resolve(MOCK_USERS_DB), 500));
  },
  getAllProjectsForAdmin: async (): Promise<Project[]> => {
      return new Promise(resolve => setTimeout(() => resolve(MOCK_PROJECTS), 500));
  },
  getAllOrdersForAdmin: async (): Promise<Order[]> => {
      return new Promise(resolve => setTimeout(() => resolve(MOCK_ALL_ORDERS_FOR_ADMIN), 500));
  },
};
