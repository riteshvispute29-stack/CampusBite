const express = require('express');
const router = express.Router();

// Helper to get image
const getImage = (keyword) => `https://loremflickr.com/400/300/${encodeURIComponent(keyword)}`;

// Main Canteen Data
const breakfastMenu = [
  { id: 'b1', name: 'Poha', price: 30, image: '/poha.png' },
  { id: 'b2', name: 'Idli', price: 30, image: '/idli.png' },
  { id: 'b3', name: 'Tea', price: 15, image: '/tea.png' },
  { id: 'b4', name: 'Sandwich', price: 35, image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&h=300&fit=crop' },
  { id: 'b5', name: 'Mendu Vada', price: 30, image: '/mendu_vada.png' },
  { id: 'b6', name: 'Masala Dosa', price: 50, image: '/masala_dosa.png' },
  { id: 'b7', name: 'Dosa', price: 40, image: '/dosa.png' },
  { id: 'b8', name: 'Coffee', price: 20, image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=400&h=300&fit=crop' },
];

const lunchMenu = [
  { id: 'l1', name: 'Thali', price: 80, image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop' },
  { id: 'l5', name: 'Roti', price: 10, image: '/roti.png' },
  { id: 'l6', name: 'Dal Rice', price: 60, image: '/dal_rice.png' },
  { id: 'l7', name: 'Paneer Bhaji', price: 50, image: '/paneer_bhaji.png' },
  { id: 'l8', name: 'Bhindi Bhaji', price: 30, image: '/bhindi_bhaji.png' },
  { id: 'l9', name: 'Gulab Jamun', price: 30, image: '/gulab_jamun.png' }, // Fallback indian food
  { id: 'l10', name: 'Hakka Noodles', price: 60, image: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=400&h=300&fit=crop' },
  { id: 'l11', name: 'Fried Rice', price: 60, image: '/fried_rice.png' },
  { id: 'l12', name: 'Pav Bhaji', price: 60, image: '/pav_bhaji.png' },
  { id: 'l13', name: 'Vada Pav', price: 20, image: '/vada_pav.png' },
  { id: 'l14', name: 'Samosa', price: 20, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=300&fit=crop' },
  { id: 'l15', name: 'Frankie', price: 40, image: '/frankie.png' },
];

// Yummy Go Data
const yummyGoItems = [
  { id: 'yg1', name: 'Veg Burger', price: 90, image: '/veg_burger.png' },
  { id: 'yg2', name: 'French Fries', price: 60, image: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?w=400&h=300&fit=crop' },
  { id: 'yg3', name: 'Spring Rolls', price: 70, image: '/spring_rolls.png' },
  { id: 'yg4', name: 'Nachos with Cheese', price: 90, image: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=400&h=300&fit=crop' },
  { id: 'yg5', name: 'Paneer Tikka', price: 120, image: '/paneer_tikka.png' },
  { id: 'yg6', name: 'Margherita Pizza', price: 150, image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400&h=300&fit=crop' },
  { id: 'yg7', name: 'Farmhouse Pizza', price: 180, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop' },
  { id: 'yg8', name: 'Garlic Bread', price: 80, image: '/garlic_bread.png' },
  { id: 'yg9', name: 'Garlic Bread with Cheese', price: 110, image: '/garlic_bread_cheese.png' },
  { id: 'yg10', name: 'Lasagna', price: 140, image: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=400&h=300&fit=crop' },
  { id: 'yg11', name: 'Maggi', price: 40, image: '/maggi.png' },
  { id: 'yg12', name: 'Chilli Paneer', price: 130, image: '/chilli_paneer.png' },
];

// Cafe Data
const cafeBeverages = [
  { id: 'cf1', name: 'Espresso', price: 90, image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400&h=300&fit=crop' },
  { id: 'cf2', name: 'Americano', price: 90, image: 'https://images.unsplash.com/photo-1551030173-122aabc4489c?w=400&h=300&fit=crop' },
  { id: 'cf3', name: 'Latte', price: 100, image: '/latte.png' },
  { id: 'cf4', name: 'Hot Chocolate', price: 110, image: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=400&h=300&fit=crop' },
  { id: 'cf5', name: 'Cold Coffee', price: 90, image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=400&h=300&fit=crop' },
];
const cafeFood = [
  { id: 'cf6', name: 'Grilled Veg Sandwich', price: 70, image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&h=300&fit=crop' },
  { id: 'cf7', name: 'Cheese Corn Sandwich', price: 80, image: '/cheese_corn_sandwich.png' },
  { id: 'cf8', name: 'Paneer Tikka Sandwich', price: 90, image: '/paneer_tikka_sandwich.png' },
  { id: 'cf9', name: 'Avocado Toast', price: 120, image: '/avocado_toast.png' },
  { id: 'cf10', name: 'Classic Veg Burger', price: 90, image: '/veg_burger.png' },
  { id: 'cf11', name: 'Paneer Burger', price: 90, image: '/paneer_burger.png' },
  { id: 'cf12', name: 'Veg Wraps', price: 75, image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&h=300&fit=crop' },
];

// @route GET /api/menu
// @desc Get current menu sections dynamically based on canteen query param
router.get('/', (req, res) => {
  const canteen = req.query.canteen || 'Main Canteen';
  const currentHour = new Date().getHours();
  
  const sections = [];

  if (canteen === 'Main Canteen') {
    const isBreakfastOpen = currentHour >= 4 && currentHour < 12;
    sections.push({
      id: 'main-1',
      title: 'Breakfast Menu',
      timingText: 'Ends 12 PM',
      isOpen: isBreakfastOpen,
      items: breakfastMenu
    });
    sections.push({
      id: 'main-2',
      title: 'Lunch & All Day Menu',
      timingText: '24/7',
      isOpen: true,
      items: lunchMenu
    });
  } 
  else if (canteen === 'Yummy Go') {
    sections.push({
      id: 'yummy-1',
      title: 'Fast Food & Snacks',
      timingText: '24/7',
      isOpen: true,
      items: yummyGoItems
    });
  }
  else if (canteen === 'Cafe') {
    sections.push({
      id: 'cafe-1',
      title: 'Beverages',
      timingText: '24/7',
      isOpen: true,
      items: cafeBeverages
    });
    sections.push({
      id: 'cafe-2',
      title: 'Bites & Sandwiches',
      timingText: '24/7',
      isOpen: true,
      items: cafeFood
    });
  }

  res.json(sections);
});

module.exports = router;
