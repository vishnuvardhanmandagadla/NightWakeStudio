// BlogPost.js
import React, { useEffect, useState } from "react";
import { ref, onValue } from "firebase/database";
import { database } from "../config/firebaseConfig";
import { FiClock, FiUser, FiArrowLeft } from "react-icons/fi";
import { Link, useParams } from "react-router-dom";
import './BlogPost.css';

const BlogPost = () => {
  const [blog, setBlog] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const { id } = useParams();

  useEffect(() => {
    const blogRef = ref(database, `blogs/${id}`);
    onValue(blogRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        setBlog({
          id,
          ...data,
          image: data.coverImage || 'https://source.unsplash.com/random/800x600/?writing,tech'
        });
      }
      setIsLoading(false);
    });
  }, [id]);

  const handleImageError = (e) => {
    e.target.src = 'https://source.unsplash.com/random/800x600/?error,placeholder';
  };

  if (isLoading) {
    return (
      <div className="loading-state">
        <div className="loading-spinner"></div>
        <p>Loading article...</p>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="empty-state">
        <h3>Article not found</h3>
        <p>The requested blog post doesn't exist or may have been removed.</p>
        <Link to="/blog" className="back-button">
          <FiArrowLeft /> Back to all articles
        </Link>
      </div>
    );
  }

  return (
    <div className="blog-post-container">
      {/* Animated Background */}
      <div className="gradient-bg">
        <div className="gradient-circle one"></div>
        <div className="gradient-circle two"></div>
        <div className="gradient-circle three"></div>
      </div>

      <article className="blog-post">
        <div className="post-header">
          <Link to="/blog" className="back-button">
            <FiArrowLeft /> Back to all articles
          </Link>
          <div className="post-meta">
            <span className="category-badge">{blog.category}</span>
            <span className="date"><FiClock /> {blog.date}</span>
          </div>
          <h1 className="post-title">{blog.title}</h1>
          <div className="author-info">
            <FiUser className="author-icon" />
            <span>{blog.author || "The Editor"}</span>
          </div>
        </div>

        <div className="post-image-container">
          <img 
            src={blog.image} 
            alt={blog.title}
            onError={handleImageError}
            className="post-image"
          />
        </div>

        <div className="post-content">
          {blog.content.split('\n').map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </article>
    </div>
  );
};

export default BlogPost;