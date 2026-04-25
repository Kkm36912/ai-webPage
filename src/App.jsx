import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Iucare from './pages/Iucare';
import Academics from './pages/Academics';
import StudentInnovation from './pages/StudentInnovation';
import Faculty from './pages/Faculty';
import Research from './pages/Research';
import SearchResults from './pages/SearchResults';


export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/iucare" element={<Iucare />} />
            <Route path="/academics" element={<Academics />} />
            <Route path="/student-innovation" element={<StudentInnovation />} />
            <Route path = "/faculty" element={<Faculty />} />
            <Route path="/research" element={<Research />} />
            <Route path="/search" element={<SearchResults />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}