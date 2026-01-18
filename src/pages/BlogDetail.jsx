import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function BlogDetail() {
  const { id } = useParams();

  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchBlog() {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/articles/${id}`
        );
        const data = await response.json();
        setBlog(data);
      } catch (err) {
        setError("Failed to load blog");
      } finally {
        setLoading(false);
      }
    }

    fetchBlog();
  }, [id]);

  // -------------------------
  // Loading state
  // -------------------------
  if (loading) {
    return (
      <div className="container">
        <p className="prompt">user@blog:~/posts$</p>
        <p className="muted">loading content...</p>
      </div>
    );
  }

  // -------------------------
  // Error state
  // -------------------------
  if (error) {
    return (
      <div className="container">
        <p className="prompt">user@blog:~/posts$</p>
        <p className="error-text">{error}</p>
      </div>
    );
  }

  // -------------------------
  // Not found state
  // -------------------------
  if (!blog) {
    return (
      <div className="container">
        <p className="prompt">user@blog:~/posts$</p>
        <p className="muted">blog not found</p>
      </div>
    );
  }

  // -------------------------
  // Main blog UI
  // -------------------------
  const fileName = blog.title
    .replace(/\s+/g, "_")
    .toLowerCase();

  return (
    <div className="container">
      {/* Back Navigation */}
      <div className="about-footer" style={{ marginTop: 0, paddingTop: 0, marginBottom: "2rem" }}>
        <Link to="/" className="back-link">
          <span className="terminal-prompt">←</span> cd /home
        </Link>
      </div>

      {/* Breadcrumb */}
      <nav className="prompt">
        <span>~/posts/{fileName}</span>
      </nav>

      {/* Terminal command */}
      <p className="prompt">
        user@blog:~/posts${" "}
        <span style={{ color: "#fff" }}>
          cat {fileName}.md
        </span>
      </p>

      {/* Blog header */}
      <header>
        <div className="blog-meta">
          <div>author: {blog.author}</div>
          <div>published: {new Date(blog.createdAt).toDateString()}</div>
        </div>

        <h1>
          {blog.title}
        </h1>
      </header>

      {/* Content */}
      <article className="blog-content">
        {blog.content}
      </article>

      {/* Tags */}
      {blog.tags && blog.tags.length > 0 && (
        <div className="tags-container">
          <span className="muted">tags:</span>{" "}
          {blog.tags.map((tag, index) => (
            <span key={index} className="tag">
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* Footer */}
      <footer className="footer-prompt">
        <hr />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span className="prompt">user@blog:~$</span>
          <span className="muted">EOF</span>
        </div>
      </footer>
    </div>
  );
}

export default BlogDetail;