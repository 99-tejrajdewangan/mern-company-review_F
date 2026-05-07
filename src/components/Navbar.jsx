import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FaBuilding, FaPlusCircle, FaSignOutAlt, FaSignInAlt, FaUserPlus, FaUser } from 'react-icons/fa';
import { logout } from '../store/authSlice';
import toast from 'react-hot-toast';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  
  const handleLogout = async () => {
    await dispatch(logout());
    toast.success('Logged out successfully');
    navigate('/');
  };
  
  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50 transition-all">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4 gap-4 flex-wrap">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center shadow-md shadow-indigo-200">
              <FaBuilding className="text-white text-lg" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
              Review&RATE
            </span>
          </Link>
          
          <div className="flex items-center gap-3 flex-wrap">
            {user ? (
              <>
                <div className="hidden md:flex items-center gap-2 bg-slate-100 rounded-full px-4 py-2">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 flex items-center justify-center">
                    <FaUser className="text-white text-xs" />
                  </div>
                  <span className="text-sm font-medium text-slate-700">{user.name}</span>
                </div>
                {location.pathname !== '/add-company' && (
                  <Link
                    to="/add-company"
                    className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 text-white px-5 py-2.5 rounded-xl hover:shadow-lg hover:shadow-indigo-200 transition-all duration-200 text-sm font-medium"
                  >
                    <FaPlusCircle className="text-sm" />
                    <span className="hidden sm:inline">Add Company</span>
                    <span className="sm:hidden">Add</span>
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors duration-200 px-3 py-2 rounded-xl hover:bg-slate-50"
                >
                  <FaSignOutAlt />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="flex items-center gap-2 text-slate-600 hover:text-indigo-600 transition-colors duration-200 px-3 py-2 rounded-xl hover:bg-slate-50"
                >
                  <FaSignInAlt />
                  <span>Login</span>
                </Link>
                <Link
                  to="/signup"
                  className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-xl hover:bg-slate-800 transition-all duration-200 text-sm font-medium shadow-sm"
                >
                  <FaUserPlus />
                  <span>Signup</span>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;