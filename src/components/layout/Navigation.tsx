import React from 'react';
import { Button } from '../ui';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../../store/store';
import { logout } from '../../services/authService';
import { clearUser } from '../../store/authSlice';
import { Link, useLocation } from 'react-router-dom';

const Navigation: React.FC = () => {
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    dispatch(clearUser());
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <h1 className="text-xl font-bold text-gray-800">My App</h1>

            {isAuthenticated && user && (
              <div className="flex space-x-4">
                {user.role === 'admin' && (
                  <Link to="/admin">
                    <Button
                      variant={location.pathname === '/admin' ? 'primary' : 'ghost'}
                      className="text-sm"
                    >
                      Admin Dashboard
                    </Button>
                  </Link>
                )}
                {user.role === 'user' && (
                  <Link to="/user">
                    <Button
                      variant={location.pathname === '/user' ? 'primary' : 'ghost'}
                      className="text-sm"
                    >
                      User Dashboard
                    </Button>
                  </Link>
                )}
              </div>
            )}
          </div>
          <div className="flex space-x-4">
            {!isAuthenticated ? (
              <Link to="/login">
                <Button
                  variant={location.pathname === '/login' ? 'primary' : 'ghost'}
                  className="text-sm"
                >
                  Login
                </Button>
              </Link>
            ) : (
              <Button
                variant="danger"
                onClick={handleLogout}
                className="text-sm"
              >
                Logout
              </Button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
