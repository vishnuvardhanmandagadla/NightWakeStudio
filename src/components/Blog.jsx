import React, { useEffect, useState } from "react";
import { ref, onValue } from "firebase/database";
import { database } from "../config/firebaseConfig";
import { FiClock, FiUser, FiSearch, FiArrowRight } from "react-icons/fi";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import './Blog.css';

const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const blogsRef = ref(database, "blogs/");
    onValue(blogsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const blogArray = Object.entries(data).map(([id, value]) => ({
          id,
          ...value,
          image: value.coverImage || 'https://source.unsplash.com/random/800x600/?writing,tech'
        }));
        setBlogs(blogArray.reverse());
      } else {
        setBlogs([]);
      }
      setIsLoading(false);
    });
  }, []);

  const filteredBlogs = blogs.filter(blog => {
    const matchesSearch = blog.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         blog.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = activeFilter === "all" || blog.category === activeFilter;
    return matchesSearch && matchesFilter;
  });

  const categories = ["all", ...new Set(blogs.map(blog => blog.category))];

  const handleImageError = (e) => {
    e.target.src = 'https://source.unsplash.com/random/800x600/?error,placeholder';
  };

  return (
    <div className="dark-blog">
      {/* Animated Background */}
      <div className="gradient-bg">
        <div className="gradient-circle one"></div>
        <div className="gradient-circle two"></div>
        <div className="gradient-circle three"></div>
      </div>

      {/* Header */}
      <motion.header 
        className="blog-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="header-content">
          <h1 className="blog-title">
            <span className="title-gradient">Our Blogs</span>
          </h1>
          <p className="blog-subtitle">
            Where Strategy Never Sleeps
          </p>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="blog-main">
        {/* Search and Filter */}
        <motion.section 
          className="controls-section"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <div className="search-container">
            <FiSearch className="search-icon" />
            <input
              type="text"
              placeholder="Discover articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
          
          <div className="filter-container">
            {categories.map((category, index) => (
              <motion.button
                key={category}
                className={`filter-button ${activeFilter === category ? 'active' : ''}`}
                onClick={() => setActiveFilter(category)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </motion.button>
            ))}
          </div>
        </motion.section>

        {/* Content Area */}
        {isLoading ? (
          <div className="loading-state">
            <div className="loading-spinner"></div>
            <p>Loading knowledge...</p>
          </div>
        ) : (
          <>
            {/* Featured Post */}
            {filteredBlogs.length > 0 && (
              <motion.article 
                className="featured-article"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                whileHover={{ scale: 1.01 }}
              >
                <Link to={`/blog/${filteredBlogs[0].id}`} className="featured-link">
                  <div className="featured-image-container">
                    <img 
                      src={filteredBlogs[0].image} 
                      alt={filteredBlogs[0].title}
                      onError={handleImageError}
                      className="featured-image"
                    />
                    <div className="image-overlay"></div>
                  </div>
                  <div className="featured-content">
                    <div className="article-meta">
                      <span className="category-badge">{filteredBlogs[0].category}</span>
                      <span className="date"><FiClock /> {filteredBlogs[0].date}</span>
                    </div>
                    <h2 className="featured-title">{filteredBlogs[0].title}</h2>
                    <p className="featured-excerpt">
                      {filteredBlogs[0].content.substring(0, 250)}...
                    </p>
                    <div className="read-more">
                      <span>Read full article</span>
                      <FiArrowRight className="arrow-icon" />
                    </div>
                    <div className="author-info">
                      <FiUser className="author-icon" />
                      <span>{filteredBlogs[0].author || "The Editor"}</span>
                    </div>
                  </div>
                </Link>
              </motion.article>
            )}

            {/* Articles Grid */}
            <motion.section 
              className="articles-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              {filteredBlogs.length === 0 ? (
                <div className="empty-state">
                  <h3>No articles match your search</h3>
                  <p>Try different keywords or categories</p>
                </div>
              ) : (
                filteredBlogs.slice(1).map((blog, index) => (
                  <motion.article 
                    key={blog.id}
                    className="article-card"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6 + index * 0.05, duration: 0.3 }}
                    whileHover={{ y: -5 }}
                  >
                    <Link to={`/blog/${blog.id}`} className="article-link">
                      <div className="article-image-container">
                        <img 
                          src={blog.image} 
                          alt={blog.title}
                          onError={handleImageError}
                          className="article-image"
                        />
                        <div className="image-overlay"></div>
                      </div>
                      <div className="article-content">
                        <div className="article-meta">
                          <span className="category-badge">{blog.category}</span>
                          <span className="date"><FiClock /> {blog.date}</span>
                        </div>
                        <h3 className="article-title">{blog.title}</h3>
                        <p className="article-excerpt">
                          {blog.content.substring(0, 150)}...
                        </p>
                        <div className="read-more">
                          <span>Read more</span>
                          <FiArrowRight className="arrow-icon" />
                        </div>
                        <div className="author-info">
                          <FiUser className="author-icon" />
                          <span>{blog.author || "The Editor"}</span>
                        </div>
                      </div>
                    </Link>
                  </motion.article>
                ))
              )}
            </motion.section>
          </>
        )}
      </main>
    </div>
  );
};

export default Blog;