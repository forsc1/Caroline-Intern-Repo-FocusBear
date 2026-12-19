import Counter from './Counter.jsx';
import HabitList from './HabitList.jsx';

function App() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8 bg-orange-50">
      <h1 className="text-5xl font-bold text-amber-950">
        Hello, Focus Bear!
      </h1>
      <Counter />
      <HabitList />
    </div>
  );
}

export default App;