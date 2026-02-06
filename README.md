# React Learning Journey: Padre Gino's Pizza

[![React](https://img.shields.io/badge/React-18.3-blue.svg)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-7.3-646CFF.svg)](https://vitejs.dev/)
[![License](https://img.shields.io/badge/License-Apache%202.0-orange.svg)](LICENSE)

A structured, versioned exploration of modern React development, following "The Complete Intro to React v9" curriculum. This repository documents the evolution from basic JSX concepts to advanced state management through a practical project: **Padre Gino's Pizza ordering system**.

## 🎯 Project Overview

Padre Gino's is a dynamic web application designed to handle pizza orders. It serves as a pedagogical vehicle for learning core React concepts while maintaining professional engineering standards.

- **Objective**: To build a performant, maintainable, and interactive ordering UI.
- **Problem Solved**: Demonstrates stateful UI management, component composition, and efficient rendering patterns in React.
- **Target Audience**: Developers learning React v9 or architects looking for standard boilerplate/structural references.

## 🚀 Features

- **Component-Based Architecture**: Modular design for Pizzas and Orders.
- **Stateful Forms**: Real-time order configuration using `useState`.
- **Dynamic Image Assets**: Visual representation of pizza types.
- **Type-Safe Linting**: Strict ESLint and Prettier configurations for code quality.
- **Fast HMR**: Powered by Vite for an optimized developer experience.

## 🛠 Tech Stack

| Component      | Technology  | Rationale                                                                 |
| :------------- | :---------- | :------------------------------------------------------------------------ |
| **Library**    | React 18.3  | Industry standard for building interactive UIs.                           |
| **Build Tool** | Vite 7.3    | Superior speed with ES Modules and Hot Module Replacement.                |
| **Linting**    | ESLint 9    | Ensures code consistency and catches programmatic errors.                 |
| **Formatting** | Prettier    | Enforces a standard code style across the team.                           |
| **Styling**    | Vanilla CSS | Focus on core fundamentals before introducing abstractions like Tailwind. |

## 🏗 Project Architecture

The repository follows a versioned structure to track learning progress:

```text
react-learning-journey/
├── v1-basic/         # Core JSX, React.createElement, and basic rendering
└── v2-useState/      # Introduction to Hooks and dynamic state management
    ├── public/       # Static assets (pizza images)
    └── src/
        ├── App.jsx   # Root component & entry point
        ├── Pizza.jsx # Presentational component for pizza items
        └── Order.jsx # Container component for order logic
```

### Folder Responsibilities

- `vX-folder`: Standalone Vite projects representing a specific learning phase.
- `src/`: Contains all functional React components and logic.
- `eslint.config.mjs`: Centralized linting rules for modern Flat Config.

## 🔧 Installation & Setup

### Prerequisites

- [Node.js](https://nodejs.org/) (v18.0.0 or higher)
- [npm](https://www.npmjs.com/) (v9.0.0 or higher)

### Local Setup

1.  **Clone the repository**:

    ```bash
    git clone https://github.com/Mostafanaeam/react-learning-journey.git
    cd react-learning-journey
    ```

2.  **Navigate to the latest version**:

    ```bash
    cd v2-useState
    ```

3.  **Install dependencies**:

    ```bash
    npm install
    ```

4.  **Run Development Server**:
    ```bash
    npm run dev
    ```
    Access the application at `http://localhost:5173`.

## 📖 Usage

### Ordering Flow

1. Select a **Pizza Type** (e.g., Pepperoni, Hawaiian).
2. Choose a **Pizza Size** (Small, Medium, Large) via radio buttons.
3. Observe the live update in the `Pizza` preview component.
4. Click **Add to Cart** (Current implementation handles local state only).

## 📝 Development Notes

### Implementation Decisions

- **Fragment vs. Div**: Used semantic `div` wrappers for layout stability.
- **Prop Drilling**: Currently using Props for communication between `Order` and `Pizza`; future versions will explore `useContext`.
- **Radio Button Handling**: Implemented two-way binding for form inputs to ensure state synchronization.

### Known Constraints

- The backend submission in `Order.jsx` is currently a placeholder for pedagogical focus.
- Asset paths are absolute based on the Vite development root (`/public`).

## 🗺 Future Improvements

- [ ] Implement `useEffect` for fetching pizza data from a mock API.
- [ ] Add `useContext` for global cart management.
- [ ] Integrate React Router for separate "Menu" and "Checkout" pages.
- [ ] Implement responsive design using modern CSS Grid/Flexbox.

## 🤝 Contribution Guidelines

1. Fork the project.
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`).
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

---

_Owned and maintained by [Mostafa Naeam](https://github.com/Mostafanaeam)._
