import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Login from './pages/Login';
import CreateAccount from './pages/CreateAccount';
import Upload from './pages/Upload';
import ControlPanel from './pages/ControlPanel';

function App() {
  return (
    <Router>
      <div className="app-container">
        <div className="bg-shapes"></div>
        <div className="nav-links" style={{ zIndex: 10 }}>
          <Link to="/">Login</Link>
          <Link to="/upload">Upload</Link>
          <Link to="/control-panel">Control Panel</Link>
        </div>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/create-account" element={<CreateAccount />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/control-panel" element={<ControlPanel />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
