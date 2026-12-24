# NOVARA.CO — E-commerce Store

A responsive e-commerce web application built with React, Redux Toolkit, RTK Query, and Tailwind CSS.

## About the Project

NOVARA.CO is an e-commerce frontend application that allows users to browse products, view product details, manage a shopping cart, and complete a simulated checkout process.

The project was developed to practise modern React development, state management, API integration, and responsive UI design.

## Features

- Browse products from an external API.
- Search products by name.
- Filter products by category.
- View individual product details.
- Add products to the shopping cart.
- Increase and decrease product quantities.
- Remove products from the cart.
- View cart subtotal and order summary.
- Complete a simulated checkout.
- Display an order success message.
- Responsive layout for different screen sizes.

## Technologies Used

- React
- JavaScript
- Redux Toolkit
- React Redux
- RTK Query
- React Router
- Tailwind CSS
- Vite
- DummyJSON API

## Getting Started

### 1. Clone the repository

```bash
git clone [https://github.com/olajire414/e-commerce-store.git]
```

### 2. Enter the project directory

```bash
cd e-commerce-store
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## Production Build

To generate a production build, run:

```bash
npm run build
```

To check code quality, run:

```bash
npm run lint
```

## API

Product information is retrieved from [DummyJSON](https://dummyjson.com/).

## Project Structure

```text
src/
├── app/
│   └── store.js
├── components/
│   ├── ProductCard.jsx
│   └── Footer.jsx
├── features/
│   └── cart/
│       └── cartSlice.js
├── pages/
│   ├── Home.jsx
│   ├── Cart.jsx
│   ├── ProductDetails.jsx
│   └── Checkout.jsx
├── services/
│   └── productApi.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Important Note

The checkout process is simulated for demonstration purposes. This application does not currently process real payments or create orders in a backend database.

## Author

Developed as a React e-commerce learning project.


## Screenshots

### Homepage
![NOVARA.CO Homepage](screenshots/homepage.png)

### Product Details
![Product Details](screenshots/product-details.png)

### Shopping Cart
![Shopping Cart](screenshots/cart.png)

### Checkout Success
![Checkout Success](screenshots/checkout-success.png)
