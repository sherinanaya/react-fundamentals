# React Fundamentals

A beginner-friendly React project implementing eight practical tasks to understand the core concepts of React.js through reusable components and interactive examples.

## Project Overview

This project demonstrates fundamental React concepts with simple, practical implementations. The focus is on understanding component-based architecture, data handling, state management, event handling and React Hooks.

## Technologies Used

- **React.js** – Building reusable UI components.
- **JavaScript (ES6+)** – Application logic.
- **HTML5** – Application structure.
- **CSS3** – Styling and responsive layouts.
- **Vite** – Development server and build tool.
- **Node.js & npm** – Runtime and package management.

## Project Structure

```text
react-fundamentals/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── ProfileTask.jsx
│   │   ├── ProductTask.jsx
│   │   ├── CounterTask.jsx
│   │   ├── TextPreviewTask.jsx
│   │   ├── PasswordTask.jsx
│   │   ├── StudentTask.jsx
│   │   ├── ClockTask.jsx
│   │   └── ThemeTask.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
│
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## Tasks Implemented

### Task 1: JSX and Reusable Components
- Created reusable ProfileCard components.
- Displayed personal information such as name, role and email.
- Used JSX to structure the components.
- Demonstrated component reusability.

### Task 2: Props and Component Reusability
- Created a reusable ProductCard component.
- Passed product name, price, category and image through props.
- Used props destructuring.
- Rendered four different product cards using the same component.

### Task 3: useState and Event Handling
- Implemented an interactive counter.
- Added increment, decrement and reset functionality.
- Implemented selectable step sizes.
- Used event handlers to update component state.

### Task 4: Controlled Inputs
- Implemented a controlled textarea.
- Displayed live text preview.
- Added character count and remaining character count.
- Implemented a clear functionality.
- Used React state to manage input values.

### Task 5: Conditional Rendering
- Implemented a password input field.
- Added show/hide password functionality.
- Displayed conditional validation messages.
- Used ternary operators and logical AND (`&&`).

### Task 6: Lists and Keys
- Stored student information in an array of objects.
- Used JavaScript `map()` to render student cards dynamically.
- Used unique keys for list elements.
- Demonstrated reusable components with dynamic data.

### Task 7: useEffect and Cleanup
- Implemented a digital clock.
- Used `useEffect` to manage a timer.
- Updated the clock every second using `setInterval()`.
- Used `clearInterval()` in the cleanup function.
- Demonstrated component mounting and unmounting.

### Task 8: useContext and Context API
- Implemented a light/dark theme switcher.
- Created a context using `createContext()`.
- Used `ThemeContext.Provider` to share state.
- Used `useContext()` to access shared data.
- Demonstrated how Context API helps avoid prop drilling.

## Installation and Setup

### Prerequisites

Make sure the following are installed:

- Node.js
- npm
- Visual Studio Code

### 1. Clone the repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
```

### 2. Navigate to the project directory

```bash
cd react-fundamentals
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open in browser

Visit the local URL provided by Vite, usually:

```text
http://localhost:5173
```

## Build for Production

To generate a production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Key React Concepts Covered

| Concept | React Feature |
|---|---|
| Component-based architecture | Functional Components |
| Data passing | Props |
| Props destructuring | JavaScript Destructuring |
| State management | useState |
| Event handling | onClick, onChange |
| Conditional UI | Ternary Operator, Logical AND |
| Dynamic rendering | map() |
| List identification | key |
| Side effects | useEffect |
| Cleanup | clearInterval |
| Shared state | Context API |
| Context consumption | useContext |

## Learning Outcomes

Through this project, I gained practical understanding of:

- Creating and composing reusable React components.
- Understanding parent-child component relationships.
- Passing and accessing data through props.
- Managing component state using React Hooks.
- Handling user interactions and controlled inputs.
- Dynamically rendering lists and conditional content.
- Understanding the useEffect lifecycle and cleanup mechanism.
- Sharing application state using the Context API.

---
