
import Scoreboard from './components/Scoreboard';
import CardContainer from './components/CardContainer';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <header>
        <Scoreboard />
      </header>
      <main>
        <CardContainer />
      </main>
    </div>
  );
}

export default App;