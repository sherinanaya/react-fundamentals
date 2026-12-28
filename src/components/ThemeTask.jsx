import {
  createContext,
  useContext,
  useState
} from "react";

// 1. Create Context
const ThemeContext = createContext();

// 2. Header component
function Header() {

  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div>

      <h3>My Application</h3>

      <button onClick={toggleTheme}>
        Switch to {theme === "light" ? "Dark" : "Light"}
      </button>

    </div>
  );
}

// 3. Content component
function Content() {

  const { theme } = useContext(ThemeContext);

  return (
    <div>

      <h3>Welcome!</h3>

      <p>
        Current theme: {theme}
      </p>

      <p>
        This component reads the theme directly
        from ThemeContext.
      </p>

    </div>
  );
}

// 4. Main Task component
function ThemeTask() {

  const [theme, setTheme] = useState("light");

  // Toggle theme
  function toggleTheme() {

    setTheme((previousTheme) =>
      previousTheme === "light" ? "dark" : "light"
    );

  }

  return (
    <ThemeContext.Provider
      value={{ theme, toggleTheme }}
    >

      <div className={`theme-demo ${theme}`}>

        <Header />

        <Content />

      </div>

    </ThemeContext.Provider>
  );
}

export default ThemeTask;