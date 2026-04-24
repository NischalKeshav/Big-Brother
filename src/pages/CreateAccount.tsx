import { LogIn } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function CreateAccount() {
  const navigate = useNavigate();

  const handleCreateAccount = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/upload');
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Create Account</h1>
      
      <div className="card-wrapper">
        <form className="card" onSubmit={handleCreateAccount}>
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
          <button type="submit" className="submit-btn-circle" title="Create Account">
            <LogIn size={28} />
          </button>
        </form>
        
        <button 
          className="outline-btn"
          onClick={() => navigate('/')}
        >
          Login
        </button>
      </div>
    </div>
  );
}
