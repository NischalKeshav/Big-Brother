import { Download } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Upload() {
  const navigate = useNavigate();

  return (
    <>
      <div className="top-dots">
        {[...Array(7)].map((_, i) => (
          <div key={i} className="dot"></div>
        ))}
      </div>
      
      <div className="page-container">
        <h1 className="page-title">Upload File</h1>
        
        <div 
          className="upload-zone"
          onClick={() => navigate('/control-panel')}
        >
          <Download size={64} className="upload-icon" strokeWidth={2.5} />
          <span className="upload-text">Select file or drag it in</span>
        </div>
      </div>
    </>
  );
}
