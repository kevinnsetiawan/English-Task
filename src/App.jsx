import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import MemberDetail from './pages/MemberDetail';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/member/:id" element={<MemberDetail />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
