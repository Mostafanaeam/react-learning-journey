# Padre Gino's - Pizza Ordering System

A production-ready React application for managing pizza orders, built as part of the "Complete Intro to React v9" course. This project demonstrates modern React patterns, state management, and a component-based architecture for a seamless user experience.

## ━━━━━━━━━━━━━━━━━━━━━━

## PROJECT OVERVIEW

## ━━━━━━━━━━━━━━━━━━━━━━

**Padre Gino's** is a lightweight, high-performance pizza ordering dashboard. It solves the problem of providing a clear, interactive interface for users to customize their pizza selections and manage their ordering flow.

The project is designed with a focus on:

- **Scalability**: Clean component separation for easy feature expansion.
- **Maintainability**: Strict linting and formatting rules.
- **Developer Experience**: Fast HMR (Hot Module Replacement) powered by Vite.

**Target Users**: Individual customers looking for a simplified pizza ordering experience and developers learning React 18 best practices.

---

## 🚀 FEATURES

- **Dynamic Order Configuration**: Real-time pizza type and size selection.
- **Interactive Menu**: Visual representation of pizzas with high-quality assets.
- **State Management**: Robust handling of order data using React Hooks (`useState`).
- **Responsive Components**: Modular design using functional components.
- **Developer Tooling**: Fully configured ESLint and Prettier for code consistency.

---

## 🛠 TECH STACK

- **Frontend**: [React 18](https://reactjs.org/) (Functional Components, Hooks)
- **Build Tool**: [Vite](https://vitejs.dev/) (Native ESM-based build tool)
- **Formatting & Linting**: ESLint, Prettier
- **Assets**: WebP formatted optimized images

### Why this stack?

Vite provides an extremely fast development environment compared to traditional bundlers. React 18's architectural improvements ensure the application remains performant as it scales.

---

## 🏗 PROJECT ARCHITECTURE

The codebase follows a modular structure where each component has a single responsibility.

```text
/src
├── App.jsx        # Root component, application entry point
├── Order.jsx      # Core logic for order state and form handling
├── Pizza.jsx      # Presentational component for individual pizza items
└── index.html      # HTML skeleton
```

| Component   | Responsibility                                                           |
| :---------- | :----------------------------------------------------------------------- |
| `App.jsx`   | Orchestrates the layout and renders the main `Order` view.               |
| `Order.jsx` | Manages the complex state of the order (type, size) and form submission. |
| `Pizza.jsx` | Renders individual pizza cards with details and images.                  |

---

## 🔧 INSTALLATION & SETUP

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS version recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Local Setup Instructions

1. **Clone the repository**:

   ```bash
   git clone <repository-url>
   cd mostafa-naeam2
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Run the development server**:

   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```

### Scripts

- `npm run dev`: Starts the Vite dev server at `http://localhost:5173`.
- `npm run build`: Generates optimized static assets in the `/dist` folder.
- `npm run lint`: Runs ESLint across the codebase.
- `npm run format`: Formats all source files using Prettier.

---

## 📝 USAGE

To use the application:

1. Select a **Pizza Type** from the dropdown menu.
2. Choose a **Pizza Size** (Small, Medium, or Large) using the radio buttons.
3. Review the pizza preview and click **Add to Cart**.
4. The system currently simulates the order submission flow.

---

## 💡 DEVELOPMENT NOTES

### Implementation Decisions

- **Radio Button Handling**: Size selection is implemented using an `onChange` handler on the container level (bubbling) for cleaner code, with an alternative inline method preserved in comments for educational reference.
- **Component Pattern**: We use a composition-heavy approach, where `Order` acts as a container for multiple `Pizza` instances.
- **Asset Management**: Images are served from `/public/pizzas/` using relative paths, ensuring they are correctly optimized during the build process.

---

## 🔮 FUTURE IMPROVEMENTS

- [ ] **Shopping Cart**: Implement a persistent cart using `Context API` or `Redux`.
- [ ] **Backend Integration**: Connect to a real REST/GraphQL API for order processing.
- [ ] **Unit Testing**: Add Vitest or Jest for component and logic testing.
- [ ] **Authentication**: Implement user login/signup for order history.

---

## 🤝 CONTRIBUTION GUIDELINES

1. Fork the project.
2. Create your feature branch (`git checkout -b feature/AmazingFeature`).
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

---

## 📄 LICENSE

This project is licensed under the **Apache-2.0 License** - see the [package.json](file:///d:/work/LEARNING/citr-v9-project/mostafa-naeam2/package.json) for details.
