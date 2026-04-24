import { LogIn } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/upload');
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Login</h1>
      
      <div className="card-wrapper">
        <form className="card" onSubmit={handleLogin}>
          <div className="form-column">
            <input 
              type="text" 
              placeholder="Username" 
              className="input-field"
              required
            />
            <input 
              type="password" 
              placeholder="Password" 
              className="input-field"
              required
            />
          </div>
          <button type="submit" className="submit-btn-circle" title="Login">
            <LogIn size={28} />
          </button>
        </form>
        
        <button 
          className="outline-btn"
          onClick={() => navigate('/create-account')}
        >
          Create Account
        </button>
      </div>
    </div>
  );
}
