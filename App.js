import "./App.css";
import PlayersList from "./components/PlayersList";

function App() {
  return (
    <div className="app">
      <h1 className="app-title">FIFA Player Cards</h1>

      <PlayersList />
    </div>
  );
}

export default App;