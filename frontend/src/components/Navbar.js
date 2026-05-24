import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/?search=${search}`);
      setSearch('');
    }
  };

  return (
    <nav className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-4 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold hover:text-purple-200">
          ✍️ BlogPlatform
        </Link>
        
        <form onSubmit={handleSearch} className="flex-1 max-w-md mx-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search posts..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-4 py-2 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-300"
            />
            <button type="submit" className="absolute right-3 top-2 text-gray-500">
              <i className="fas fa-search"></i>
            </button>
          </div>
        </form>
        
        <div className="flex gap-6 items-center">
          {user ? (
            <>
              <Link to="/create-post" className="hover:text-purple-200">
                <i className="fas fa-plus"></i> Write
              </Link>
              <Link to="/my-posts" className="hover:text-purple-200">
                <i className="fas fa-folder"></i> My Posts
              </Link>
              <Link to="/profile" className="flex items-center gap-2 hover:text-purple-200">
                <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full" />
                <span>{user.name}</span>
              </Link>
              <button onClick={logout} className="hover:text-purple-200">
                <i className="fas fa-sign-out-alt"></i> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-purple-200">Login</Link>
              <Link to="/register" className="bg-white text-purple-600 px-4 py-2 rounded-lg hover:bg-purple-100">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;