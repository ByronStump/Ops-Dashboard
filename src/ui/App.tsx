import "./App.css";
import { ResourceStats } from "./components/ResourceStats";

function App() {
  return (
    <>
      <div>
        <img src="./desktopIcon.png" alt="Desktop Icon" />
        <h1>Personal Ops Dashboard</h1>
      </div>
      <div>
        <ResourceStats />
      </div>
    </>
  );
}

export default App;
