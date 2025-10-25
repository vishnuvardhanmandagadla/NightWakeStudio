import { useState, useEffect } from 'react';
import { database } from "../../config/firebaseConfig";
import { ref, onValue, push, set, remove, serverTimestamp } from 'firebase/database';
import { 
  FiCopy, FiMail, FiPhone, FiGlobe, FiUser, 
  FiMessageSquare, FiBell, FiTrash2, FiEdit, 
  FiFilter, FiSave, FiX, FiClock, FiStar,
  FiTrendingUp
} from 'react-icons/fi';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [contacts, setContacts] = useState([]);
  const [filteredContacts, setFilteredContacts] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [blogForm, setBlogForm] = useState({
    title: '',
    author: '',
    coverImage: '',
    authorImage: '',
    summary: '',
    category: '',
    tags: '',
    content: '',
    featured: false,
    isPublished: false
  });
  const [projectCounters, setProjectCounters] = useState({
   
    yearsExp:0,
projects:0,
clients:0, 
retention:0,
  });
  const [activeTab, setActiveTab] = useState('contacts');
  const [serviceFilter, setServiceFilter] = useState('');
  const [editingBlogId, setEditingBlogId] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCounterEditing, setIsCounterEditing] = useState(false);

  // Fetch project counters
  useEffect(() => {
    const countersRef = ref(database, 'projectCounters/');
    onValue(countersRef, (snapshot) => {
      const data = snapshot.val() || {
        
         yearsExp:0,
         projects:0,
         clients:0, 
         retention:0,
      };
      setProjectCounters(data);
    });
  }, []);

  const handleCounterChange = (e) => {
    const { name, value } = e.target;
    setProjectCounters((prev) => ({
      ...prev,
      [name]: Number(value)
    }));
  };

  const saveProjectCounters = async () => {
    try {
      const countersRef = ref(database, 'projectCounters/');
      await set(countersRef, projectCounters);
      alert("✅ Project counters updated successfully!");
      setIsCounterEditing(false);
    } catch (error) {
      console.error("Error updating project counters:", error);
      alert("❌ Failed to update counters.");
    }
  };

  // Fetch contact forms
  useEffect(() => {
    const contactRef = ref(database, 'contactSubmissions/');
    onValue(contactRef, (snapshot) => {
      const data = snapshot.val() || {};
      const contactList = Object.entries(data).map(([id, val]) => ({ 
        id, 
        ...val,
        date: new Date(val.timestamp).toLocaleString()
      }));
      
      // Sort by timestamp in descending order (newest first)
      const sortedContacts = contactList.sort((a, b) => 
        new Date(b.timestamp) - new Date(a.timestamp)
      );
      
      setContacts(sortedContacts);
      setFilteredContacts(sortedContacts);
    });
  }, []);

  // Apply service filter
  useEffect(() => {
    if (serviceFilter === '') {
      setFilteredContacts(contacts);
    } else {
      setFilteredContacts(contacts.filter(contact => contact.service === serviceFilter));
    }
  }, [serviceFilter, contacts]);

  // Fetch blogs
  useEffect(() => {
    const blogRef = ref(database, 'blogs/');
    onValue(blogRef, snapshot => {
      const data = snapshot.val() || {};
      const blogList = Object.entries(data).map(([id, val]) => ({ 
        id, 
        ...val,
        date: new Date(val.publishedAt).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        })
      }));
      setBlogs(blogList.reverse());
    });
  }, []);

  const handleInputChange = e => {
    const { id, value, type, checked } = e.target;
    setBlogForm(prev => ({ ...prev, [id]: type === 'checkbox' ? checked : value }));
  };

  const handleBlogSubmit = async e => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const blogData = {
        ...blogForm,
        tags: blogForm.tags.split(',').map(t => t.trim()),
        slug: blogForm.title.toLowerCase().replace(/\s+/g, '-'),
        readingTime: Math.ceil(blogForm.content.split(' ').length / 200)
      };

      if (editingBlogId) {
        // Update existing blog
        const blogRef = ref(database, `blogs/${editingBlogId}`);
        await set(blogRef, {
          ...blogData,
          publishedAt: blogs.find(b => b.id === editingBlogId)?.publishedAt || 
                      (blogForm.isPublished ? serverTimestamp() : null)
        });
      } else {
        // Create new blog
        const blogRef = push(ref(database, 'blogs/'));
        await set(blogRef, {
          ...blogData,
          publishedAt: blogForm.isPublished ? serverTimestamp() : null
        });
      }

      // Reset form
      setBlogForm({
        title: '', author: '', coverImage: '', authorImage: '', summary: '',
        category: '', tags: '', content: '', featured: false, isPublished: false
      });
      setEditingBlogId(null);
    } catch (error) {
      console.error("Error saving blog:", error);
      alert("An error occurred while saving the blog. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEditBlog = (blog) => {
    setBlogForm({
      title: blog.title,
      author: blog.author,
      coverImage: blog.coverImage,
      authorImage: blog.authorImage,
      summary: blog.summary,
      category: blog.category,
      tags: blog.tags?.join(', '),
      content: blog.content,
      featured: blog.featured || false,
      isPublished: blog.isPublished || false
    });
    setEditingBlogId(blog.id);
    setActiveTab('blogs');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteBlog = async (blogId) => {
    if (window.confirm('Are you sure you want to delete this blog post? This action cannot be undone.')) {
      try {
        const blogRef = ref(database, `blogs/${blogId}`);
        await remove(blogRef);
      } catch (error) {
        console.error("Error deleting blog:", error);
        alert("An error occurred while deleting the blog. Please try again.");
      }
    }
  };

  const cancelEdit = () => {
    setBlogForm({
      title: '', author: '', coverImage: '', authorImage: '', summary: '',
      category: '', tags: '', content: '', featured: false, isPublished: false
    });
    setEditingBlogId(null);
  };

  const copyToClipboard = (text) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  // Local image error handler
  const handleImageError = (e) => {
    e.target.style.display = 'none';
    const errorMsg = document.createElement('div');
    errorMsg.textContent = 'Image not available';
    errorMsg.style.color = 'var(--error-color)';
    errorMsg.style.padding = '1rem';
    errorMsg.style.textAlign = 'center';
    e.target.parentNode.appendChild(errorMsg);
  };

  return (
    <div className="admin-dashboard">
      <header className="admin-header">
        <h1>Admin Dashboard</h1>
        <div className="admin-tabs">
          <button 
            className={`tab-button ${activeTab === 'contacts' ? 'active' : ''}`}
            onClick={() => setActiveTab('contacts')}
          >
            Contact Forms
          </button>
          <button 
            className={`tab-button ${activeTab === 'blogs' ? 'active' : ''}`}
            onClick={() => setActiveTab('blogs')}
          >
            Blog Management
          </button>
          <button 
            className={`tab-button ${activeTab === 'counters' ? 'active' : ''}`}
            onClick={() => setActiveTab('counters')}
          >
            <FiTrendingUp className="icon" /> Project Counters
          </button>
        </div>
      </header>

      {activeTab === 'contacts' && (
        <section className="dashboard-section">
          <div className="section-header">
            <h2 className="section-title">
              <FiMessageSquare className="icon" /> Contact Messages ({filteredContacts.length})
            </h2>
            <div className="filter-control">
              <FiFilter className="filter-icon" />
              <select 
                value={serviceFilter}
                onChange={(e) => setServiceFilter(e.target.value)}
                className="service-filter"
              >
                <option value="">All Services</option>
                <option value="SEO">SEO</option>
                <option value="SMM">Social Media Marketing</option>
                <option value="Ads">Paid Advertising</option>
                <option value="Website">Website Development</option>
                <option value="LinkedIn">LinkedIn Growth</option>
                <option value="PR">Content & PR</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>
          
          {filteredContacts.length === 0 ? (
            <p className="no-data">No contact submissions found{serviceFilter ? ` for ${serviceFilter}` : ''}.</p>
          ) : (
            <div className="contact-grid">
              {filteredContacts.map(c => (
                <div key={c.id} className="contact-card">
                  <div className="contact-header">
                    <div className="contact-title">
                      <FiUser className="icon" />
                      <h3>{c.name}</h3>
                      <span className={`service-tag ${c.service?.toLowerCase()}`}>
                        {c.service || 'Other'}
                      </span>
                    </div>
                    <button 
                      className="copy-button"
                      onClick={() => copyToClipboard(
                        `Name: ${c.name}\nEmail: ${c.email}\nPhone: ${c.phone}\nBusiness: ${c.business}\nWebsite: ${c.website}\nService: ${c.service}\nMessage: ${c.message}`
                      )}
                      title="Copy full form"
                    >
                      <FiCopy /> Copy
                    </button>
                  </div>
                  
                  <div className="contact-details">
                    <div className="contact-field">
                      <FiMail className="icon" />
                      <span>{c.email}</span>
                      <button 
                        className="copy-icon"
                        onClick={() => copyToClipboard(c.email)}
                        title="Copy email"
                      >
                        <FiCopy />
                      </button>
                    </div>
                    
                    <div className="contact-field">
                      <FiPhone className="icon" />
                      <span>{c.phone || 'N/A'}</span>
                      {c.phone && (
                        <button 
                          className="copy-icon"
                          onClick={() => copyToClipboard(c.phone)}
                          title="Copy phone"
                        >
                          <FiCopy />
                        </button>
                      )}
                    </div>
                    
                    {c.business && (
                      <div className="contact-field">
                        <span className="label">Business:</span>
                        <span>{c.business}</span>
                      </div>
                    )}
                    
                    <div className="contact-field">
                      <FiGlobe className="icon" />
                      {c.website ? (
                        <>
                          <a href={c.website} target="_blank" rel="noreferrer" className="website-link">
                            {c.website}
                          </a>
                          <button 
                            className="copy-icon"
                            onClick={() => copyToClipboard(c.website)}
                            title="Copy website"
                          >
                            <FiCopy />
                          </button>
                        </>
                      ) : (
                        <span>N/A</span>
                      )}
                    </div>
                    
                    {c.updates !== undefined && (
                      <div className="contact-field">
                        <FiBell className="icon" />
                        <span>Wants updates: {c.updates ? 'Yes' : 'No'}</span>
                      </div>
                    )}
                  </div>
                  
                  {c.message && (
                    <div className="contact-message">
                      <p>{c.message}</p>
                    </div>
                  )}
                  
                  <div className="contact-footer">
                    <span>{c.date}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {activeTab === 'blogs' && (
        <>
          <section className="dashboard-section">
            <h2 className="section-title">
              {editingBlogId ? (
                <>
                  <FiEdit className="icon" /> Edit Blog Post
                </>
              ) : (
                <>
                  <FiEdit className="icon" /> Add New Blog Post
                </>
              )}
            </h2>
            <form onSubmit={handleBlogSubmit} className="blog-form">
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="title">
                    Title <span className="required">*</span>
                  </label>
                  <input 
                    id="title" 
                    value={blogForm.title} 
                    onChange={handleInputChange} 
                    placeholder="Blog title" 
                    required 
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="author">
                    Author <span className="required">*</span>
                  </label>
                  <input 
                    id="author" 
                    value={blogForm.author} 
                    onChange={handleInputChange} 
                    placeholder="Author name" 
                    required 
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="coverImage">
                    Cover Image URL <span className="required">*</span>
                  </label>
                  <input 
                    id="coverImage" 
                    value={blogForm.coverImage} 
                    onChange={handleInputChange} 
                    placeholder="https://example.com/image.jpg" 
                    required 
                  />
                  {blogForm.coverImage && (
                    <div className="image-preview">
                      <img 
                        src={blogForm.coverImage} 
                        alt="Cover preview" 
                        onError={handleImageError}
                      />
                    </div>
                  )}
                </div>
                
                <div className="form-group">
                  <label htmlFor="authorImage">Author Image URL</label>
                  <input 
                    id="authorImage" 
                    value={blogForm.authorImage} 
                    onChange={handleInputChange} 
                    placeholder="https://example.com/author.jpg" 
                  />
                  {blogForm.authorImage && (
                    <div className="image-preview small">
                      <img 
                        src={blogForm.authorImage} 
                        alt="Author preview" 
                        onError={handleImageError}
                      />
                    </div>
                  )}
                </div>
                
                <div className="form-group full-width">
                  <label htmlFor="summary">
                    Summary <span className="required">*</span>
                  </label>
                  <textarea 
                    id="summary" 
                    value={blogForm.summary} 
                    onChange={handleInputChange} 
                    placeholder="Short summary of the blog (appears in listings)" 
                    rows={3}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="category">Category</label>
                  <input 
                    id="category" 
                    value={blogForm.category} 
                    onChange={handleInputChange} 
                    placeholder="Blog category" 
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="tags">Tags</label>
                  <input 
                    id="tags" 
                    value={blogForm.tags} 
                    onChange={handleInputChange} 
                    placeholder="tag1, tag2, tag3" 
                  />
                  <small className="hint">Separate with commas</small>
                </div>
                
                <div className="form-group full-width">
                  <label htmlFor="content">
                    Content <span className="required">*</span>
                  </label>
                  <textarea 
                    id="content" 
                    value={blogForm.content} 
                    onChange={handleInputChange} 
                    placeholder="Write your blog content here..." 
                    rows={12}
                    required
                  />
                  <div className="content-stats">
                    <span>
                      <FiClock className="icon" /> 
                      Estimated reading time: {Math.ceil(blogForm.content.split(' ').length / 200)} min
                    </span>
                    <span>{blogForm.content.split(' ').length} words</span>
                  </div>
                </div>
                
                <div className="checkbox-group">
                  <label className="checkbox-label">
                    <input 
                      id="featured" 
                      type="checkbox" 
                      checked={blogForm.featured} 
                      onChange={handleInputChange} 
                    />
                    <span>
                      <FiStar className="icon" /> Featured Post
                    </span>
                  </label>
                  
                  <label className="checkbox-label">
                    <input 
                      id="isPublished" 
                      type="checkbox" 
                      checked={blogForm.isPublished} 
                      onChange={handleInputChange} 
                    />
                    <span>Publish Immediately</span>
                  </label>
                </div>
                
                <div className="form-actions">
                  <button 
                    type="submit" 
                    className="submit-button primary"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      'Processing...'
                    ) : editingBlogId ? (
                      <>
                        <FiSave className="icon" /> Update Blog
                      </>
                    ) : (
                      <>
                        <FiSave className="icon" /> Publish Blog
                      </>
                    )}
                  </button>
                  
                  {editingBlogId && (
                    <button 
                      type="button" 
                      className="submit-button secondary"
                      onClick={cancelEdit}
                      disabled={isSubmitting}
                    >
                      <FiX className="icon" /> Cancel
                    </button>
                  )}
                </div>
              </div>
            </form>
          </section>
          
          <section className="dashboard-section">
            <h2 className="section-title">
              <FiMessageSquare className="icon" /> Blog Posts ({blogs.length})
            </h2>
            {blogs.length === 0 ? (
              <p className="no-data">No blog posts yet.</p>
            ) : (
              <div className="blog-list">
                {blogs.map(blog => (
                  <div key={blog.id} className={`blog-card ${blog.featured ? 'featured' : ''} ${!blog.isPublished ? 'draft' : ''}`}>
                    <div className="blog-header">
                      <div className="blog-title-wrapper">
                        <h3>{blog.title}</h3>
                        <div className="blog-meta">
                          <span className="blog-author">By {blog.author}</span>
                          <span className="blog-date">{blog.date}</span>
                          <span className="blog-reading-time">
                            <FiClock className="icon" /> {blog.readingTime || 1} min read
                          </span>
                          {blog.featured && (
                            <span className="blog-featured-tag">
                              <FiStar className="icon" /> Featured
                            </span>
                          )}
                          {!blog.isPublished && (
                            <span className="blog-draft-tag">Draft</span>
                          )}
                        </div>
                      </div>
                      <div className="blog-actions">
                        <button 
                          className="action-button edit"
                          onClick={() => handleEditBlog(blog)}
                          title="Edit"
                        >
                          <FiEdit />
                        </button>
                        <button 
                          className="action-button delete"
                          onClick={() => handleDeleteBlog(blog.id)}
                          title="Delete"
                        >
                          <FiTrash2 />
                        </button>
                      </div>
                    </div>
                    
                    {blog.summary && (
                      <p className="blog-summary">{blog.summary}</p>
                    )}
                    
                    <div className="blog-footer">
                      {blog.tags?.length > 0 && (
                        <div className="blog-tags">
                          {blog.tags.map((tag, index) => (
                            <span key={index} className="blog-tag">{tag}</span>
                          ))}
                        </div>
                      )}
                      
                      {blog.category && (
                        <span className="blog-category">{blog.category}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      )}

      {activeTab === 'counters' && (
        <section className="dashboard-section">
          <div className="counters-container">
            <h2 className="section-title">
              <FiTrendingUp className="icon" /> Project Counters
            </h2>
            <button 
              className="edit-btn" 
              onClick={() => setIsCounterEditing(!isCounterEditing)}
            >
              {isCounterEditing ? "Cancel Editing ✖" : "Edit Counters ✎"}
            </button>

            <div className="counter-grid">
              {Object.entries(projectCounters).map(([key, value]) => (
                <div key={key} className="counter-box">
                  <label className="counter-label">
                    {key.charAt(0).toUpperCase() + key.slice(1)}
                  </label>
                  <input
                    type="number"
                    name={key}
                    value={value}
                    onChange={handleCounterChange}
                    disabled={!isCounterEditing}
                    className="counter-input"
                  />
                </div>
              ))}
            </div>

            {isCounterEditing && (
              <button 
                className="save-btn" 
                onClick={saveProjectCounters}
              >
                Save Changes 💾
              </button>
            )}
          </div>
        </section>
      )}
    </div>
  );
};

export default AdminDashboard;