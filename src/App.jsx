import ProfileTask from "./components/ProfileTask";
import ProductTask from "./components/ProductTask";
import CounterTask from "./components/CounterTask";
import TextPreviewTask from "./components/TextPreviewTask";
import PasswordTask from "./components/PasswordTask";
import StudentTask from "./components/StudentTask";
import ClockTask from "./components/ClockTask";
import ThemeTask from "./components/ThemeTask";

function App() {
  return (
    <div className="app">

      <h1>React Fundamentals</h1>

      <p>Learning React through eight practical exercises.</p>

      <section>
        <h2>Task 1: JSX and Components</h2>
        <ProfileTask />
      </section>

      <section>
        <h2>Task 2: Props</h2>
        <ProductTask />
      </section>

      <section>
        <h2>Task 3: useState</h2>
        <CounterTask />
      </section>

      <section>
        <h2>Task 4: Controlled Inputs</h2>
        <TextPreviewTask />
      </section>

      <section>
        <h2>Task 5: Conditional Rendering</h2>
        <PasswordTask />
      </section>

      <section>
        <h2>Task 6: Lists and Keys</h2>
        <StudentTask />
      </section>

      <section>
        <h2>Task 7: useEffect</h2>
        <ClockTask />
      </section>

      <section>
        <h2>Task 8: useContext</h2>
        <ThemeTask />
      </section>

    </div>
  );
}

export default App;