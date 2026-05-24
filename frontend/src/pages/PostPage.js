import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import ReactMarkdown from 'react-markdown';

const PostPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPost();
    fetchComments();
  }, [id]);

  const fetchPost = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/posts/${id}`);
      setPost(response.data);
    } catch (error) {
      toast.error('Failed to load post');
      navigate('/');
    }
  };

  const fetchComments = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/comments/post/${id}`);
      setComments(response.data);
    } catch (error) {
      console.error('Error fetching comments:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    try {
      const response = await axios.post('http://localhost:5000/api/comments', {
        content: newComment,
        postId: id,
      });
      setComments([response.data, ...comments]);
      setNewComment('');
      toast.success('Comment added!');
    } catch (error) {
      toast.error('Failed to add comment');
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (window.confirm('Delete this comment?')) {
      try {
        await axios.delete(`http://localhost:5000/api/comments/${commentId}`);
        setComments(comments.filter(c => c._id !== commentId));
        toast.success('Comment deleted');
      } catch (error) {
        toast.error('Failed to delete comment');
      }
    }
  };

  const handleDeletePost = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await axios.delete(`http://localhost:5000/api/posts/${id}`);
        toast.success('Post deleted');
        navigate('/');
      } catch (error) {
        toast.error('Failed to delete post');
      }
    }
  };

  if (loading) return <div className="text-center mt-20">Loading...</div>;
  if (!post) return null;

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <article className="bg-white rounded-lg shadow-md overflow-hidden">
        <img src={post.featuredImage} alt={post.title} className="w-full h-96 object-cover" />
        
        <div className="p-8">
          <div className="flex items-center gap-3 mb-4">
            <img src={post.author?.avatar} alt={post.author?.name} className="w-12 h-12 rounded-full" />
            <div>
              <p className="font-semibold">{post.author?.name}</p>
              <p className="text-sm text-gray-500">
                {new Date(post.createdAt).toLocaleDateString()} • {post.views} views
              </p>
            </div>
          </div>
          
          <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
          
          <div className="flex gap-2 mb-6">
            <span className="bg-purple-100 text-purple-600 px-3 py-1 rounded-full text-sm">
              {post.category}
            </span>
            {post.tags?.map((tag, idx) => (
              <span key={idx} className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm">
                #{tag}
              </span>
            ))}
          </div>
          
          <div className="prose max-w-none markdown-content">
            <ReactMarkdown>{post.content}</ReactMarkdown>
          </div>
          
          {user && user._id === post.author?._id && (
            <div className="flex gap-4 mt-8 pt-6 border-t">
              <button
                onClick={() => navigate(`/edit-post/${post._id}`)}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Edit Post
              </button>
              <button
                onClick={handleDeletePost}
                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
              >
                Delete Post
              </button>
            </div>
          )}
        </div>
      </article>

      <div className="mt-12">
        <h3 className="text-2xl font-bold mb-6">Comments ({comments.length})</h3>
        
        {user ? (
          <form onSubmit={handleComment} className="mb-8">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Write a comment..."
              rows="3"
              className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
            <button
              type="submit"
              className="mt-2 bg-purple-600 text-white px-6 py-2 rounded hover:bg-purple-700"
            >
              Post Comment
            </button>
          </form>
        ) : (
          <p className="text-center text-gray-600 mb-8">
            Please <a href="/login" className="text-purple-600">login</a> to leave a comment
          </p>
        )}
        
        <div className="space-y-4">
          {comments.map(comment => (
            <div key={comment._id} className="bg-gray-50 rounded-lg p-4">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-2 mb-2">
                  <img src={comment.author?.avatar} alt={comment.author?.name} className="w-8 h-8 rounded-full" />
                  <span className="font-semibold">{comment.author?.name}</span>
                  <span className="text-sm text-gray-500">
                    {new Date(comment.createdAt).toLocaleDateString()}
                  </span>
                </div>
                {user && (user._id === comment.author?._id || user._id === post.author?._id) && (
                  <button
                    onClick={() => handleDeleteComment(comment._id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <i className="fas fa-trash"></i>
                  </button>
                )}
              </div>
              <p className="text-gray-700">{comment.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PostPage;