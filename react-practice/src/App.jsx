import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './Home.jsx';
import Profile from './Profile.jsx';
import CallbackDemo from "./CallbackDemo";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-orange-50 text-amber-950">
        <nav className="flex gap-8 bg-amber-950 p-5 text-white">
          <Link to="/" className="hover:text-orange-300">
            Home
          </Link>

          <Link to="/profile" className="hover:text-orange-300">
            Profile
          </Link>
          <Link to="/callback" className="hover:text-orange-300">
           Habit Tracker
          </Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/callback" element={<CallbackDemo />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;