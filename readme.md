# RedStore - E-Commerce Website

A modern, fully functional e-commerce website with beautiful UI/UX, smooth transitions, and interactive features.

![Version](https://img.shields.io/badge/version-1.0.0-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)
![Status](https://img.shields.io/badge/status-Active-success)

---

## 📋 Table of Contents

- [Features](#features)
- [Project Structure](#project-structure)
- [Pages](#pages)
- [Technologies Used](#technologies-used)
- [Installation](#installation)
- [Usage](#usage)
- [Features in Detail](#features-in-detail)
- [Browser Support](#browser-support)
- [Contributing](#contributing)

---

## ✨ Features

### 🎨 Design & UI
- **Modern & Attractive Design**: Beautiful gradient backgrounds and professional color scheme
- **Smooth Animations**: CSS transitions and keyframe animations for all interactive elements
- **Responsive Design**: Mobile-friendly layout that works on all screen sizes
- **Interactive Hover Effects**: Product cards, buttons, and navigation elements respond to user interaction
- **Professional Typography**: Clean, readable fonts with proper hierarchy

### 🔧 Functionality
- **Navigation System**: Fully functional navigation menu with smooth transitions
- **Product Management**: Browse and view product details
- **Shopping Cart**: Add items to cart with quantity management
- **User Authentication**: Login and registration with form validation
- **Form Handling**: Functional forms with notifications
- **Local Storage**: Save cart data in browser's local storage

### 🎯 Interactive Elements
- **Menu Toggle**: Hamburger menu with smooth animations
- **Form Switching**: Smooth transitions between login and registration
- **Product Gallery**: Click to preview different product images
- **Add to Cart**: Add products with size and quantity selection
- **Notifications**: Toast-style notifications for user actions
- **Cart Pulse Animation**: Visual feedback when items are added to cart

---

## 📁 Project Structure

```
Ecommerce-website/
├── index.html                 # Homepage with featured products
├── products.html              # All products page with sorting
├── productsdtls.html          # Individual product details page
├── cart.html                  # Shopping cart page
├── account.html               # Login & Registration page
├── styles.css                 # Main stylesheet with animations
├── script.js                  # JavaScript functionality
├── images/                    # Image assets
│   ├── logo.png
│   ├── product-1.jpg through product-12.jpg
│   ├── category-1.jpg through category-3.jpg
│   ├── gallery-1.jpg through gallery-4.jpg
│   ├── buy-1.jpg through buy-3.jpg
│   ├── user-1.png through user-3.png
│   ├── logo-*.png (brand logos)
│   ├── app-store.png
│   ├── play-store.png
│   ├── menu.png
│   ├── cart.png
│   └── exclusive.png
├── readme.md                  # Project documentation
└── img-credit.txt             # Image credits

```

---

## 📄 Pages

### 1. **index.html** - Homepage
- **Hero Section**: Catchy tagline with call-to-action button
- **Featured Categories**: 3 featured product categories
- **Featured Products**: Showcase of 4 best-selling products
- **Latest Products**: Grid of 12 latest products
- **Special Offer**: Exclusive product promotion section
- **Testimonials**: Customer reviews and ratings
- **Brand Partners**: Logo carousel of partner brands
- **Navigation Bar**: Menu, logo, and cart icon

### 2. **products.html** - All Products
- **Product Grid**: Display of 12 products in 4 columns
- **Sorting Options**: Sort by price, popularity, rating, sales
- **Responsive Layout**: Adapts to different screen sizes
- **Product Cards**: Hover effects with price and ratings
- **Navigation**: Easy access to other pages

### 3. **productsdtls.html** - Product Details
- **Product Gallery**: Main image with 4 thumbnail switcher
- **Product Info**: Name, price, rating, and description
- **Size Selection**: Dropdown to choose product size
- **Quantity Input**: Select desired quantity
- **Add to Cart Button**: Fully functional add to cart
- **Related Products**: Show 4 related products

### 4. **cart.html** - Shopping Cart
- **Cart Items Table**: Display all items with images and prices
- **Quantity Management**: Update quantities
- **Remove Items**: Delete products from cart
- **Price Summary**: Subtotal, tax, and total price
- **Checkout Ready**: Navigate back to continue shopping

### 5. **account.html** - Login & Register
- **Dual Form System**: Switch between login and registration
- **Login Form**: Username and password with forgot password link
- **Registration Form**: Name, email, and password fields
- **Form Validation**: Required field validation
- **Success Notifications**: Feedback for user actions
- **Smooth Animations**: Beautiful tab transitions

---

## 🛠️ Technologies Used

### Frontend
- **HTML5**: Semantic markup and structure
- **CSS3**: Advanced styling, animations, and transitions
  - Flexbox for layout
  - CSS Grid concepts
  - Keyframe animations
  - Gradient backgrounds
  - Box shadows and effects
  - Media queries for responsiveness

- **JavaScript (Vanilla)**:
  - DOM manipulation
  - Event listeners and handlers
  - Local Storage API
  - Form validation
  - Dynamic notifications
  - Image gallery functionality

### No External Dependencies
- Pure HTML, CSS, and JavaScript
- No frameworks required
- No build tools needed
- Works directly in the browser

---

## 🚀 Installation

### Option 1: Direct File Access
1. Download or clone the project
2. Open `index.html` in a web browser
3. Start browsing!

### Option 2: Local Server (Recommended)
```bash
# Using Python 3
python -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js (http-server)
npx http-server

# Using Git Bash
cd "path/to/Ecommerce website"
python -m http.server 8000
```

Then visit:
```
http://localhost:8000
```

---

## 📖 Usage

### Browse Products
1. **Home Page**: Click "Explore Now" to see all products
2. **Products Page**: Browse all items with sorting options
3. **Product Details**: Click any product to view full details
4. **Add to Cart**: Select size and quantity, click "Add to Cart"

### Shopping Cart
1. **View Cart**: Click cart icon in navbar
2. **Manage Items**: Update quantities or remove items
3. **See Total**: View subtotal, tax, and total price

### User Account
1. **Login**: Enter username and password
2. **Register**: Create new account with email
3. **Forgot Password**: Click link to reset password

### Navigation
- **Logo**: Click to return to home
- **Menu Items**: Home, Products, Contacts, Account
- **Mobile Menu**: Hamburger menu on small screens
- **Cart Icon**: Quick access to shopping cart

---

## 🎯 Features in Detail

### 🎨 Animations & Transitions
- **Page Transitions**: Smooth fade-in effects
- **Button Hover**: Color change and lift animation
- **Form Sliding**: Smooth transition between login/register
- **Product Cards**: Scale and lift on hover
- **Navigation Underline**: Animated underline on nav links
- **Notification Popup**: Slide-in from right with auto-dismiss
- **Menu Toggle**: Smooth expand/collapse animation

### 🔐 Form Functionality
| Feature | Details |
|---------|---------|
| **Login** | Username + Password validation |
| **Register** | Name + Email + Password validation |
| **Validation** | Required field checks |
| **Feedback** | Success/Error notifications |
| **Persistence** | Form data cleared after submission |

### 🛒 Shopping Cart
| Feature | Details |
|---------|---------|
| **Local Storage** | Cart data persists across sessions |
| **Add to Cart** | Quantity + Size selection |
| **Remove Items** | Delete products with animation |
| **Price Calculation** | Auto-calculate totals |
| **Animations** | Cart pulse on item addition |

### 🔔 Notifications
| Type | Duration | Color |
|------|----------|-------|
| Success | 3 seconds | Green (#4CAF50) |
| Error | 3 seconds | Red (#f44336) |
| Info | 3 seconds | Blue (#2196F3) |

### 📱 Responsive Breakpoints
- **Desktop**: 1300px and above
- **Tablet**: 768px to 1299px
- **Mobile**: Below 768px
- **Small Mobile**: Below 600px

---

## 🌐 Browser Support

| Browser | Support | Notes |
|---------|---------|-------|
| Chrome | ✅ Full | Latest version recommended |
| Firefox | ✅ Full | Latest version recommended |
| Safari | ✅ Full | iOS 12+ recommended |
| Edge | ✅ Full | Latest version recommended |
| IE 11 | ⚠️ Partial | Some animations may not work |

---

## 📝 File Descriptions

### index.html
Main homepage with hero section, featured products, and testimonials.

### styles.css (1360+ lines)
- Global styles and resets
- Layout and flexbox
- Component styles
- Animations and transitions
- Responsive media queries
- Enhanced hover states

### script.js (312+ lines)
- Menu toggle functionality
- Product gallery preview
- Form switching and validation
- Shopping cart management
- Notification system
- Event listeners and handlers

### account.html
Dedicated page for user login and registration with beautiful form design.

---

## 🎨 Color Scheme

| Element | Color | Hex |
|---------|-------|-----|
| Primary | Red/Orange | #ff523b |
| Hover | Dark Red | #ff3d1f |
| Dark | Dark Gray | #555 |
| Background | Light | #fff |
| Gradient Start | White | #fff |
| Gradient End | Light Pink | #ffd6d6 |

---

## ✅ Checklist - What's Implemented

- ✅ Fully responsive design
- ✅ Smooth CSS animations and transitions
- ✅ Functional navigation menu
- ✅ Product browsing and filtering
- ✅ Product detail page with image gallery
- ✅ Shopping cart with local storage
- ✅ Login/Register with form validation
- ✅ Forgot password functionality
- ✅ Toast notifications
- ✅ Mobile hamburger menu
- ✅ Add to cart with quantity and size selection
- ✅ Remove items from cart
- ✅ Price calculation
- ✅ Hover animations on all interactive elements
- ✅ Professional typography
- ✅ Beautiful gradients and shadows

---

## 🚀 Future Enhancements

Potential features for future versions:
- [ ] Backend integration with database
- [ ] Payment gateway integration (Stripe, PayPal)
- [ ] User account persistence
- [ ] Search functionality
- [ ] Product filtering by category/price
- [ ] Wishlist feature
- [ ] Order history
- [ ] Product reviews and ratings
- [ ] Admin dashboard
- [ ] Email notifications
- [ ] Dark mode toggle
- [ ] Multi-language support

---

## 📞 Support & Contact

For issues or questions:
1. Check the code comments for explanations
2. Review the HTML structure for element IDs
3. Test in different browsers
4. Check browser console for errors (F12)

---

## 📄 License

This project is open source and available under the MIT License.

---

## 👨‍💻 Author

Created with ❤️ by the RedStore Development Team

**Version**: 1.0.0  
**Last Updated**: February 18, 2026

---

## 🙏 Acknowledgments

- Thanks to all users and testers
- Inspiration from modern e-commerce platforms
- Community feedback and suggestions

---

## 📊 Project Statistics

- **Total Files**: 5 main files + images
- **HTML Lines**: ~800+ lines
- **CSS Lines**: 1360+ lines
- **JavaScript Lines**: 312+ lines
- **Images**: 30+ assets
- **Pages**: 5 functional pages
- **Animations**: 10+ unique animations
- **Responsive Breakpoints**: 3 main breakpoints

---

## 🎓 Learning Resources Used

- HTML5 Semantic Elements
- CSS3 Flexbox & Grid
- CSS Animations & Transitions
- Vanilla JavaScript DOM Manipulation
- Local Storage API
- Responsive Web Design
- UX/UI Best Practices

---

**Happy Shopping! 🛍️**

For the best experience, use a modern browser and enable JavaScript.
