import "./App.css";
import "./styles/container.css";
import ListManager from "./components/ListManager";

function App() {
  return (
    <div className="app-wrapper">
      <div className="app-card">
        <h1 className="app-title">Dynamic List Manager</h1>
        <ListManager />
      </div>
    </div>
  );
}

export default App;