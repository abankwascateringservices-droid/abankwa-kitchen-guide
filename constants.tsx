
import React from 'react';
import type { Article, Book } from './types';
import { Screen } from './types';

export const DIET_ARTICLES: Article[] = [
  {
    id: 1,
    title: 'The Principles of Healthy Eating',
    category: 'Nutrition',
    summary: 'Discover the fundamental principles of a balanced diet for a healthier lifestyle.',
    imageUrl: 'https://picsum.photos/seed/diet1/400/300',
    content: [
        "A healthy diet is essential for good health and nutrition. It protects you against many chronic noncommunicable diseases, such as heart disease, diabetes and cancer. Eating a variety of foods and consuming less salt, sugars and saturated and industrially-produced trans-fats, are essential for healthy diet.",
        "A balanced diet is one that fulfills all of a person's nutritional needs. Humans need a certain amount of calories and nutrients to stay healthy. A balanced diet provides all the nutrients a person requires, without going over the recommended daily calorie intake."
    ]
  },
  {
    id: 2,
    title: 'Top 10 Food Safety Rules in the Kitchen',
    category: 'Food Safety',
    summary: 'Avoid foodborne illnesses with these crucial food safety tips for your home kitchen.',
    imageUrl: 'https://picsum.photos/seed/safety1/400/300',
    content: [
        "1. Wash hands frequently. 2. Sanitize surfaces. 3. Avoid cross-contamination. 4. Cook foods to proper temperatures. 5. Refrigerate foods promptly.",
        "Following these simple rules can drastically reduce the risk of food poisoning for you and your family."
    ]
  },
];

export const PREP_GUIDES: Article[] = [
  {
    id: 1,
    title: 'How to Properly Store Leafy Greens',
    category: 'Storage',
    summary: 'Keep your salads fresh and crisp for longer with these simple storage hacks.',
    imageUrl: 'https://picsum.photos/seed/prep1/400/300',
    content: [
      "Wash and thoroughly dry your greens. A salad spinner is excellent for this. Once dry, wrap the greens in a dry paper towel and place them in a plastic bag or container. Store in the crisper drawer of your refrigerator.",
      "Do not store them with fruits like apples or bananas, which release ethylene gas and can cause the greens to wilt faster."
    ]
  },
  {
    id: 2,
    title: 'Mastering Knife Skills: The Basic Cuts',
    category: 'Preparation',
    summary: 'Learn the essential knife cuts to improve your speed and consistency in the kitchen.',
    imageUrl: 'https://picsum.photos/seed/prep2/400/300',
    content: [
        "The most common cuts are the dice, mince, julienne, and chiffonade. For a dice, create uniform cubes. For a mince, chop as finely as possible. A julienne results in long, thin strips. A chiffonade is used for leafy herbs and greens, creating fine ribbons.",
        "Always use a sharp knife and a stable cutting board for safety and efficiency."
    ]
  },
   {
    id: 3,
    title: 'The Art of Marinating',
    category: 'Preparation',
    summary: 'Unlock flavors and tenderize meats with the perfect marinade.',
    imageUrl: 'https://picsum.photos/seed/prep3/400/300',
    content: [
        "A good marinade has three components: acid (like vinegar or citrus juice), fat (like oil), and flavor (herbs, spices, aromatics). The acid helps tenderize the meat, the fat adds moisture, and the flavorings penetrate the surface.",
        "For best results, marinate for at least 30 minutes, but for tougher cuts of meat, several hours or overnight is ideal. Always marinate in the refrigerator."
    ]
  }
];

export const BUSINESS_IDEAS: Article[] = [
    {
        id: 1,
        title: 'Starting a Meal Prep Delivery Service',
        category: 'Business Guide',
        summary: 'A step-by-step guide to launching your own successful meal prep business from home.',
        imageUrl: 'https://picsum.photos/seed/biz1/400/300',
        content: [
            "1. Define your niche (e.g., vegan, keto, family meals). 2. Plan your menu and source suppliers. 3. Obtain necessary licenses and health permits. 4. Create a website and marketing plan. 5. Develop a delivery and logistics system.",
            "Start small, perhaps serving friends and family, to test your concept and gather feedback before scaling up."
        ]
    },
    {
        id: 2,
        title: 'Case Study: The Gourmet Cupcake Pop-Up',
        category: 'Case Study',
        summary: 'How a home baker turned a passion for cupcakes into a profitable weekend business.',
        imageUrl: 'https://picsum.photos/seed/biz2/400/300',
        content: [
            "Jane Doe started by selling unique cupcake flavors at local farmers' markets. Her initial investment was low, focusing on high-quality ingredients and beautiful presentation. Social media marketing, particularly Instagram, was key to her growth.",
            "She built a loyal following and now caters for events and weddings, showing how a small pop-up can lead to bigger opportunities."
        ]
    }
];

export const EBOOKS: Book[] = [
  {
    id: 1,
    title: "Chef Samuel's Secret Recipes",
    author: 'Samuel Abankwa',
    price: '$15.99',
    description: 'A collection of over 50 exclusive recipes from my personal kitchen, perfected over decades of culinary exploration.',
    coverUrl: 'https://picsum.photos/seed/book1/300/400',
    purchaseUrl: 'https://selar.co/m/ChefSamuel'
  },
  {
    id: 2,
    title: 'The Foodpreneur Bible',
    author: 'Samuel Abankwa',
    price: '$24.99',
    description: 'Your complete guide to turning your passion for food into a profitable business. From concept to launch and beyond.',
    coverUrl: 'https://picsum.photos/seed/book2/300/400',
    purchaseUrl: 'https://selar.co/m/ChefSamuel'
  }
];

export const NAV_ITEMS = [
    { screen: Screen.Home, icon: (p: any) => <svg {...p} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg> },
    { screen: Screen.Diet, icon: (p: any) => <svg {...p} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg> },
    { screen: Screen.Prep, icon: (p: any) => <svg {...p} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3C8.5 3 5 4.14 5 5.75V17c0 .55.45 1 1 1h12c.55 0 1-.45 1-1V5.75C19 4.14 15.5 3 12 3zm0 2c2.5 0 4.29 1 4.67 1.5H7.33C7.71 6 9.5 5 12 5zm-1 12H9v-2H8v2H6v-1.5c0-.55.45-1 1-1h4c.55 0 1 .45 1 1V17zm2-6h-2v2h2v-2zm2 0h-1v2h2v-1c0-.55-.45-1-1-1z"/></svg> },
    { screen: Screen.Business, icon: (p: any) => <svg {...p} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z"/></svg> },
    { screen: Screen.Store, icon: (p: any) => <svg {...p} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M18 6h-2c0-2.21-1.79-4-4-4S8 3.79 8 6H6c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-6-2c1.1 0 2 .9 2 2h-4c0-1.1.9-2 2-2zm6 16H6V8h2v2c0 .55.45 1 1 1s1-.45 1-1V8h4v2c0 .55.45 1 1 1s1-.45 1-1V8h2v12z"/></svg> },
    { screen: Screen.About, icon: (p: any) => <svg {...p} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/></svg> },
];
