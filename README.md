# Product Management Dashboard

A modern, fully functional Product Management Dashboard built with **vanilla JavaScript**, **HTML5**, and **CSS3**. This project demonstrates core concepts of DOM manipulation, array methods, local storage, and real-time form validation.

## 📋 Features

### Core CRUD Operations
- ✅ **Create**: Add new products with real-time validation
- ✅ **Read**: Display all products in an organized table
- ✅ **Update**: Edit existing products with validation
- ✅ **Delete**: Remove products from the inventory

### Product Management
- Product Information: Title, Price, Category, Stock Quantity
- Automatic Timestamps: Creation date and time for each product
- Categories: Electronics, Clothes, Books
- Persistent Storage: All data saved in browser's localStorage

### Advanced Features
- **Real-time Form Validation**
  - Title validation (3-50 characters)
  - Price validation (positive numbers, max 999999.99)
  - Category selection (required)
  - Stock validation (non-negative whole numbers)
  - Error messages appear only after user interaction
  - Visual feedback with color-coded input states

- **Search & Filter**
  - Search products by title (case-insensitive)
  - Filter by product category
  - Sort by price (ascending/descending)

- **Dashboard Statistics**
  - Total number of products
  - Total inventory value (price × stock)
  - Most expensive product display

- **Responsive Design**
  - Mobile-friendly layout
  - Adaptive grid system
  - Optimized for all screen sizes

## 🎨 Design Highlights

- **Modern Dark Theme**: Professional dark interface with accent colors
- **Interactive UI**: Smooth transitions and hover effects
- **Accessibility**: Semantic HTML, ARIA labels, keyboard navigation
- **Visual Feedback**: Color-coded validation (red for errors, green for valid)
- **Button States**: Buttons disabled until form is valid

## 📁 Project Structure

```
crud/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # Stylesheet with responsive design
├── js/
│   └── main.js         # JavaScript logic (validation, CRUD operations)
└── README.md           # This file
```

## 🚀 Getting Started

### Prerequisites
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- No server or build tools required

### Installation & Usage

1. **Download or Clone** the project files
2. **Open `index.html`** in your web browser
3. Start managing products!

## 📖 How to Use

### Adding a Product
1. Fill in the product details:
   - **Title**: Enter product name (3-50 characters)
   - **Price**: Enter price (positive number)
   - **Category**: Select from Electronics, Clothes, or Books
   - **Stock**: Enter quantity (whole number)
2. Watch the validation messages appear as you type
3. Click **"Add Product"** button (enabled when all fields are valid)
4. Product appears in the table below

### Updating a Product
1. Click the **"Edit"** button next to the product you want to modify
2. Form fields populate with current values
3. Modify the details as needed
4. Click **"Update Product"** to save changes
5. Click **"Cancel"** to discard changes

### Deleting a Product
1. Click the **"Delete"** button next to any product
2. Product is immediately removed from the inventory

### Searching & Filtering
- **Search by Title**: Type in the search box to find products
- **Filter by Category**: Select a category to view specific products
- **Sort Products**: Choose price order (Low to High or High to Low)

## 🔍 Validation Rules

| Field | Rules |
|-------|-------|
| **Title** | Required, 3-50 characters |
| **Price** | Required, positive number, max 999999.99 |
| **Category** | Must select one option |
| **Stock** | Required, non-negative whole number, max 999999 |

## 💾 Data Persistence

All product data is automatically saved to the browser's **localStorage** with the key `"savedProducts"`. Your data persists even after:
- Closing the browser tab
- Closing the browser
- Refreshing the page

Data is only lost if you clear your browser's cache/storage.

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and forms
- **CSS3**: Modern styling with CSS variables and Grid layout
- **JavaScript (ES6+)**: 
  - DOM manipulation with querySelector
  - Array methods (map, filter, reduce, sort)
  - Local Storage API
  - Event listeners and handlers

## 📱 Browser Compatibility

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🎓 Learning Outcomes

This project is perfect for learning:
- DOM manipulation and selection
- Event handling (input, blur, change, click)
- Form validation techniques
- Local storage implementation
- Array methods and filtering
- CSS Grid and responsive design
- State management in vanilla JavaScript

## 🔐 Security Notes

- Data is stored locally in the browser
- No data is sent to external servers
- Form validation is client-side only

## 📝 Example Data

Try adding these sample products to test the dashboard:

```
1. Wireless Mouse | $29.99 | Electronics | 50
2. Blue T-Shirt | $15.99 | Clothes | 100
3. JavaScript Guide | $39.99 | Books | 25
4. USB-C Cable | $9.99 | Electronics | 200
5. Running Shoes | $89.99 | Clothes | 30
```

## 🐛 Known Limitations

- Single-user application (no multi-user support)
- No cloud backup (data stored only locally)
- No export/import functionality
- No undo/redo functionality

## 💡 Future Enhancements

- Export data to CSV/JSON
- Import products from file
- Product images
- Category management UI
- Advanced filtering options
- Undo/Redo functionality
- Cloud synchronization

## 👨‍💻 Author

Created as part of Advanced JavaScript Route Assignment - Task 2

## 📄 License

This project is open source and available for educational purposes.

---

**Happy Managing! 🎉**
