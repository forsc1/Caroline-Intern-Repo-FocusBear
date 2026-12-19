import Counter from './Counter.jsx';
import HabitList from './HabitList.jsx';

function Home() {
  return (
    <div className="flex flex-col items-center gap-8 py-12">
      <h1 className="text-4xl font-bold text-amber-950">
        Hello, Focus Bear!
      </h1>

      <Counter />
      <HabitList />
    </div>
  );
}

export default Home;