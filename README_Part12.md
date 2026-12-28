# React Fundamentals – Questions & Answers

### 1. What is React, and why do we use it instead of manually updating the DOM for every UI change?
React is a JavaScript library used to build interactive UIs, making updates easier by automatically managing DOM changes.

### 2. What is a Single Page Application? How is it different from a traditional multi-page application?
An SPA loads one HTML page and updates content dynamically, whereas a traditional MPA loads a new page from the server for each navigation.

### 3. Does using React automatically mean an application is an SPA? Explain briefly.
No, React can also be used for individual components in traditional multi-page applications; it depends on how the application is structured.

### 4. What is the purpose of the root element, createRoot() and root.render()?
The root element is where React attaches, `createRoot()` creates the React root, and `root.render()` displays the application inside it.

```jsx
ReactDOM.createRoot(document.getElementById("root")).render(<App />);
```

### 5. What is JSX? Mention two differences between JSX and HTML.
JSX allows us to write HTML-like syntax inside JavaScript; it uses `className` instead of `class` and `{}` for JavaScript expressions.

### 6. What is the difference between props and state?
Props are read-only data passed from parent to child, while state is data managed inside a component that can change over time.

### 7. What happens when a state setter is called? Does every re-render necessarily change the DOM?
A state setter schedules a re-render, but React updates the actual DOM only when necessary.

### 8. What are the mounting, updating and unmounting phases?
Mounting means a component is created, updating means its data changes, and unmounting means it is removed from the DOM.

### 9. What is the difference between the render phase and the commit phase?
The render phase calculates what needs to change, while the commit phase applies the required changes to the DOM.

### 10. Why do we use keys when rendering lists?
Keys help React uniquely identify list items and efficiently update, add or remove elements.

```jsx
students.map(student => <p key={student.id}>{student.name}</p>)
```

### 11. What is useEffect? What does its dependency array control?
`useEffect` handles side effects, and its dependency array determines when the effect runs.

```jsx
useEffect(() => {
  console.log("Component mounted");
}, []);
```

### 12. Why is cleanup required for timers or subscriptions?
Cleanup stops unnecessary timers and subscriptions when a component is removed or an effect is re-run, preventing memory leaks.

### 13. What is prop drilling, and how can useContext help?
Prop drilling means passing props through multiple components unnecessarily; `useContext` allows components to access shared data directly.

### 14. Name the Rules of Hooks. Briefly explain the purpose of useRef and useReducer.
Hooks must be called at the top level of React components or custom Hooks, never inside loops, conditions or nested functions; `useRef` stores values without triggering re-renders, while `useReducer` manages complex state using actions and a reducer function.

### 15. What is Vite, and why do we use it to create a React project?
Vite is a frontend build tool that provides fast development startup, hot module replacement and optimized production builds.

### 16. What is a controlled input, and why do we use one?
A controlled input is an input whose value is managed by React state, allowing us to track and control user input.

```jsx
const [name, setName] = useState("");

<input value={name} onChange={(e) => setName(e.target.value)} />
```