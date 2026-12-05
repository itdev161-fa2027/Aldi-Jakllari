import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import PostCard from '../components/PostCard';
import SearchBar from '../components/SearchBar';
import { getPosts } from '../services/api';
import { AuthContext } from '../context/authContext';
import './Home.css';

const FILTER_CATEGORIES = ['All', 'General', 'Technology', 'Lifestyle', 'Tutorial', 'News'];

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const data = await getPosts({
          category: selectedCategory,
          search: debouncedSearch,
        });
        setPosts(data);
        setError(null);
      } catch (err) {
        setError(
          'Failed to load posts. Make sure the backend server is running.'
        );
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [selectedCategory, debouncedSearch]);

  const handleClearSearch = () => {
    setSearchTerm('');
    setDebouncedSearch('');
  };

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSearchTerm('');
    setDebouncedSearch('');
  };

  return (
    <div className="container">
      <div className="home-header">
        <h1>Recent Posts</h1>
        {user ? (
          <Link to="/posts/create" className="create-post-button">
            Create New Post
          </Link>
        ) : (
          <p className="auth-message">
            <Link to="/login">Login</Link> or <Link to="/register">register</Link> to create posts.
          </p>
        )}
      </div>

      <div className="filter-controls">
        <div className="category-filters" role="group" aria-label="Filter by category">
          {FILTER_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              className={`category-filter-btn ${
                selectedCategory === category ? 'active' : ''
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          onClear={handleClearSearch}
        />
      </div>

      {loading ? (
        <div className="loading">Loading posts...</div>
      ) : error ? (
        <div className="error">{error}</div>
      ) : posts.length === 0 ? (
        <div className="no-posts">
          <p>
            {debouncedSearch || selectedCategory !== 'All'
              ? 'No posts match your current search or category filter.'
              : 'No posts yet. Check back later!'}
          </p>
          {(debouncedSearch || selectedCategory !== 'All') && (
            <button
              type="button"
              className="reset-filters-button"
              onClick={handleResetFilters}
            >
              Show All Posts
            </button>
          )}
        </div>
      ) : (
        <div className="posts-list">
          {posts.map((post) => (
            <PostCard key={post._id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;