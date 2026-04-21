import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-xl font-bold">
            🏪 InventoryHub Pro
          </Link>

          {isAuthenticated && (
            <div className="flex items-center space-x-6">
              <Link to="/products" className="hover:text-blue-200 transition">
                Products
              </Link>
              <Link to="/add-product" className="hover:text-blue-200 transition">
                Add Product
              </Link>
              <div className="flex items-center space-x-4">
                <span className="text-sm">
                  👋 Hi, {user?.name}
                </span>
                <button
                  onClick={handleLogout}
                  className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg transition"
                >
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;