import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

const HomePage = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('All');
  const [searchParams] = useSearchParams();
  const search = searchParams.get('search');

  const categories = ['All', 'Technology', 'Lifestyle', 'Travel', 'Food', 'Health', 'Business'];

  useEffect(() => {
    fetchPosts();
  }, [category, search]);

  const fetchPosts = async () => {
    try {
      let url = `http://localhost:5000/api/posts?category=${category}`;
      if (search) {
        url += `&search=${search}`;
      }
      const response = await axios.get(url);
      setPosts(response.data.posts);
    } catch (error) {
      toast.error('Failed to fetch posts');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center mt-20">Loading posts...</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-center mb-4">
          {search ? `Search Results: "${search}"` : 'Welcome to BlogPlatform'}
        </h1>
        <p className="text-center text-gray-600">Share your thoughts and ideas with the world</p>
      </div>

      <div className="flex justify-center gap-4 mb-8 flex-wrap">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded-full transition ${
              category === cat
                ? 'bg-purple-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {posts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500">No posts found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map(post => (
            <article key={post._id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
              <img src={post.featuredImage} alt={post.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <img src={post.author?.avatar} alt={post.author?.name} className="w-8 h-8 rounded-full" />
                  <span className="text-sm text-gray-600">{post.author?.name}</span>
                  <span className="text-sm text-gray-400">•</span>
                  <span className="text-sm text-gray-600">{new Date(post.createdAt).toLocaleDateString()}</span>
                </div>
                <h2 className="text-xl font-bold mb-2 hover:text-purple-600">
                  <Link to={`/post/${post._id}`}>{post.title}</Link>
                </h2>
                <p className="text-gray-600 mb-4 line-clamp-3">{post.content.substring(0, 150)}...</p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-purple-600">{post.category}</span>
                  <Link to={`/post/${post._id}`} className="text-purple-600 hover:text-purple-800">
                    Read More →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

export default HomePage;