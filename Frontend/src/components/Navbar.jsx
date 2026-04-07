import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Navbar = ({ title }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="h-16 bg-surface-900/80 backdrop-blur-xl border-b border-surface-700/50 flex items-center justify-between px-8 sticky top-0 z-20">
      <div>
        <h2 className="text-xl font-bold text-white">{title}</h2>
      </div>
      <div className="flex items-center gap-4">
        <span className="text-sm text-surface-400">
          Welcome, <span className="text-primary-400 font-medium">{user?.username}</span>
        </span>
        <button
          onClick={handleLogout}
          className="px-4 py-2 text-sm font-medium text-surface-300 hover:text-white bg-surface-800 hover:bg-surface-700 border border-surface-600/50 rounded-xl transition-all duration-300"
        >
          Logout
        </button>
      </div>
    </header>
  );
};

export default Navbar;
