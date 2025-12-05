import { ArrowRight, ShieldCheck, PieChart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function App() {
  const navigate = useNavigate();

  return (
    <div className="app">
      <nav className="navbar">
        <div className="container navbar-content">
          <div className="brand">
            <div className="brand-icon">B</div>
            <span>Banque</span>
          </div>
          <div className="nav-actions">
            <button className="btn btn-ghost" onClick={() => navigate('/login')}>Login</button>
            <button className="btn btn-primary" onClick={() => navigate('/register')}>Open Account</button>
          </div>
        </div>
      </nav>

      <main>
        <div className="container hero-section">
          <div className="hero-content">
            <h1 className="hero-title">
              Banking for the <span className="text-highlight">Modern Era</span>.
            </h1>
            <p className="hero-subtitle">
              Experience the future of finance with our secure, fast, and intuitive implementation of enterprise banking.
            </p>
            <div className="hero-buttons">
              <button className="btn btn-primary" onClick={() => navigate('/register')}>
                Get Started <ArrowRight className="ml-2" size={18} />
              </button>
              <button className="btn btn-outline" onClick={() => navigate('/login')}>
                View Demo
              </button>
            </div>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon text-emerald-500">
                <ShieldCheck size={40} color="#10b981" />
              </div>
              <h3 className="mb-2 text-lg">Enterprise Security</h3>
              <p className="text-gray-500">Bank-grade encryption and security protocols to keep your data safe.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <PieChart size={40} color="#f59e0b" />
              </div>
              <h3 className="mb-2 text-lg">Smart Analytics</h3>
              <p className="text-gray-500">Visual insights into your spending and saving habits.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
