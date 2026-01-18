import { Link } from "react-router-dom";

function BlogCard({ blog }) {
  return (
    <div className="border" style={{ padding: "16px", marginBottom: "16px", background: "#16191b" }}>
      <Link to={`/blogs/${blog._id}`}>
        <h2 style={{ margin: "0 0 8px 0", color: "#fff" }}>
          <span className="prompt">#</span> {blog.title}
        </h2>
      </Link>

      <p className="muted" style={{ fontSize: "14px", marginBottom: "8px" }}>
        {blog.author}
      </p>

      <p style={{ fontSize: "15px" }}>
        {blog.content.slice(0, 120)}...
      </p>

      <div className="muted" style={{ fontSize: "13px", marginTop: "8px" }}>
        file: {blog.title.replace(/\s+/g, "_").toLowerCase()}.md
      </div>
    </div>
  );
}

export default BlogCard;
