import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Admin() {
  const navigate = useNavigate();
  
  // -------------------------
  // Form state
  // -------------------------
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");

  // -------------------------
  // Admin control state
  // -------------------------
  const [blogs, setBlogs] = useState([]);       // all blogs
  const [editingId, setEditingId] = useState(null); // blog being edited
  const [message, setMessage] = useState("");   // success/error message
  const [currentPage, setCurrentPage] = useState(1);
  const blogsPerPage = 5;
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [blogToDelete, setBlogToDelete] = useState(null);

  // -------------------------
  // Fetch all blogs when admin page loads
  // -------------------------
  useEffect(() => {
    fetchBlogs();
  }, []);

  async function fetchBlogs() {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/articles?limit=1000`);
      const data = await res.json();
      setBlogs(data.articles);
    } catch (error) {
      console.error("Failed to fetch blogs");
    }
  }

  // Calculate pagination
  const indexOfLastBlog = currentPage * blogsPerPage;
  const indexOfFirstBlog = indexOfLastBlog - blogsPerPage;
  const currentBlogs = blogs.slice(indexOfFirstBlog, indexOfLastBlog);
  const totalPages = Math.ceil(blogs.length / blogsPerPage);

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const goToPrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // -------------------------
  // Handle create OR update
  // -------------------------
  async function handleSubmit(e) {
    e.preventDefault();

    const blogData = {
      title,
      author,
      content,
      tags: tags.split(",").map(tag => tag.trim())
    };

    try {
      let url = `${import.meta.env.VITE_API_URL}/articles`;
      let method = "POST";

      // If editingId exists → update mode
      if (editingId) {
        url = `${import.meta.env.VITE_API_URL}/articles/${editingId}`;
        method = "PUT";
      }

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          "x-admin-password": sessionStorage.getItem("adminPassword")
        },
        body: JSON.stringify(blogData)
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setMessage(editingId ? "Blog updated successfully" : "Blog created successfully");
      
      // Auto-dismiss message after 3 seconds
      setTimeout(() => {
        setMessage("");
      }, 3000);

      resetForm();
      fetchBlogs(); // refresh list
    } catch (error) {
      setMessage("Something went wrong");
      
      // Auto-dismiss error after 3 seconds
      setTimeout(() => {
        setMessage("");
      }, 3000);
    }
  }

  // -------------------------
  // Fill form for editing
  // -------------------------
  function handleEdit(blog) {
    setEditingId(blog._id);
    setTitle(blog.title);
    setAuthor(blog.author);
    setContent(blog.content);
    setTags(blog.tags.join(", "));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // -------------------------
  // Delete a blog
  // -------------------------
  async function handleDelete(id) {
    setBlogToDelete(id);
    setShowDeleteModal(true);
  }

  async function confirmDelete() {
    if (!blogToDelete) return;

    try {
      await fetch(`${import.meta.env.VITE_API_URL}/articles/${blogToDelete}`, {
        method: "DELETE",
        headers: {
          "x-admin-password": sessionStorage.getItem("adminPassword")
        }
      });

      setMessage("Blog deleted successfully");
      
      // Auto-dismiss message after 3 seconds
      setTimeout(() => {
        setMessage("");
      }, 3000);
      
      fetchBlogs();
    } catch (error) {
      setMessage("Failed to delete blog");
      
      // Auto-dismiss error after 3 seconds
      setTimeout(() => {
        setMessage("");
      }, 3000);
    } finally {
      setShowDeleteModal(false);
      setBlogToDelete(null);
    }
  }

  function cancelDelete() {
    setShowDeleteModal(false);
    setBlogToDelete(null);
  }

  // -------------------------
  // Reset form after submit
  // -------------------------
  function resetForm() {
    setTitle("");
    setAuthor("");
    setContent("");
    setTags("");
    setEditingId(null);
  }

  return (
    <div className="blog-list-container">
      {/* Header */}
      <header className="blog-list-header">
        <div className="terminal-command">
          <span className="terminal-prompt">root@admin:~$</span>
          <span className="command-text">sudo manage-blog</span>
          <span className="cursor-blink"></span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h1 className="blog-title">ADMIN DASHBOARD</h1>
          <button
            onClick={() => {
              sessionStorage.removeItem("adminPassword");
              navigate("/admin-login");
            }}
            className="btn-logout"
          >
            → Logout
          </button>
        </div>
      </header>

      <main className="admin-content">
        {/* ------------------ FORM ------------------ */}
        <section className="admin-form-section">
          <h2 className="admin-section-title">
            <span className="terminal-prompt">#</span> {editingId ? "Edit Blog" : "Create Blog"}
          </h2>

          <form onSubmit={handleSubmit} className="admin-form">
            <div className="form-group">
              <label className="form-label">Title</label>
              <input 
                className="form-input"
                value={title} 
                onChange={e => setTitle(e.target.value)} 
                required 
                placeholder="Enter blog title..."
              />
            </div>

            <div className="form-group">
              <label className="form-label">Author</label>
              <input 
                className="form-input"
                value={author} 
                onChange={e => setAuthor(e.target.value)} 
                required 
                placeholder="Enter author name..."
              />
            </div>

            <div className="form-group">
              <label className="form-label">Content</label>
              <textarea 
                className="form-textarea"
                rows="10" 
                value={content} 
                onChange={e => setContent(e.target.value)} 
                required 
                placeholder="Write your blog content here..."
              />
            </div>

            <div className="form-group">
              <label className="form-label">Tags (comma separated)</label>
              <input 
                className="form-input"
                value={tags} 
                onChange={e => setTags(e.target.value)} 
                placeholder="react, javascript, coding..."
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-primary">
                {editingId ? "→ Update Blog" : "→ Create Blog"}
              </button>

              {editingId && (
                <button type="button" onClick={resetForm} className="btn-secondary">
                  ✕ Cancel Edit
                </button>
              )}
            </div>
          </form>

          {message && (
            <div className="admin-message">
              <span className="terminal-prompt">→</span> {message}
            </div>
          )}
        </section>

        <div className="admin-divider"></div>

        {/* ------------------ BLOG LIST ------------------ */}
        <section className="admin-blogs-section">
          <h2 className="admin-section-title">
            <span className="terminal-prompt">#</span> Existing Blogs ({blogs.length})
          </h2>

          <div className="admin-blogs-list">
            {currentBlogs.map(blog => (
              <div key={blog._id} className="admin-blog-item">
                <div className="blog-item-header">
                  <strong className="blog-item-title">{blog.title}</strong>
                  <span className="blog-item-meta">{blog.author}</span>
                </div>
                <div className="blog-item-actions">
                  <button onClick={() => handleEdit(blog)} className="btn-edit">
                    Edit
                  </button>
                  <button onClick={() => handleDelete(blog._id)} className="btn-delete">
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="pagination" style={{ marginTop: "2rem" }}>
              <button 
                onClick={goToPrevPage}
                disabled={currentPage === 1}
                className="pagination-btn"
              >
                <span className="terminal-prompt">←</span> prev
              </button>
              
              <span className="pagination-info">
                [{currentPage}/{totalPages}]
              </span>
              
              <button 
                onClick={goToNextPage}
                disabled={currentPage === totalPages}
                className="pagination-btn"
              >
                next <span className="terminal-prompt">→</span>
              </button>
            </div>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="blog-footer">
        <div>© 2024 admin.local</div>
        <div className="footer-stats">
          <span>ACCESS: ADMIN</span>
          <span>STATUS: AUTHORIZED</span>
        </div>
      </footer>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="modal-overlay" onClick={cancelDelete}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span className="terminal-prompt">#</span> Confirm Delete
            </div>
            <div className="modal-body">
              <p>Are you sure you want to delete this blog?</p>
              <p className="modal-warning">⚠ This action cannot be undone.</p>
            </div>
            <div className="modal-actions">
              <button onClick={confirmDelete} className="btn-delete">
                ✓ Delete
              </button>
              <button onClick={cancelDelete} className="btn-secondary">
                ✕ Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Admin;