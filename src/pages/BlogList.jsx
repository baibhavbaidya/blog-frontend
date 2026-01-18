import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function BlogList() {
    const [blogs, setBlogs] = useState([]);
    const [allBlogs, setAllBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalArticles, setTotalArticles] = useState(0);
    const [searchQuery, setSearchQuery] = useState("");
    const articlesPerPage = 5;

    useEffect(() => {
        async function fetchBlogs() {
            setLoading(true);
            try {
                const response = await fetch(
                    `${import.meta.env.VITE_API_URL}/articles?page=${currentPage}&limit=${articlesPerPage}`
                );
                const data = await response.json();

                setBlogs(data.articles);
                setTotalPages(data.totalPages);
                setTotalArticles(data.totalArticles);
            } catch (err) {
                setError("Failed to load blogs");
            } finally {
                setLoading(false);
            }
        }

        fetchBlogs();
    }, [currentPage]);

    // Fetch ALL blogs for search functionality
    useEffect(() => {
        async function fetchAllBlogs() {
            try {
                const response = await fetch(
                    `${import.meta.env.VITE_API_URL}/articles?limit=1000`
                );
                const data = await response.json();
                setAllBlogs(data.articles);
            } catch (err) {
                console.error("Failed to fetch all blogs for search");
            }
        }

        fetchAllBlogs();
    }, []);

    // Filter ALL blogs based on search query
    const filteredBlogs = searchQuery
        ? allBlogs.filter(blog =>
            blog.title.toLowerCase().includes(searchQuery.toLowerCase())
          )
        : blogs;

    // Handle search
    const handleSearch = (e) => {
        setSearchQuery(e.target.value);
    };

    // Clear search
    const clearSearch = () => {
        setSearchQuery("");
    };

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
    // Loading state
    // -------------------------
    if (loading) {
        return (
            <div className="blog-list-container">
                <p className="terminal-prompt">user@blog:~$</p>
                <p className="terminal-muted">loading posts...</p>
            </div>
        );
    }

    // -------------------------
    // Error state
    // -------------------------
    if (error) {
        return (
            <div className="blog-list-container">
                <p className="terminal-prompt">user@blog:~$</p>
                <p className="error-text">{error}</p>
            </div>
        );
    }

    // -------------------------
    // Empty state
    // -------------------------
    if (blogs.length === 0) {
        return (
            <div className="blog-list-container">
                <p className="terminal-prompt">user@blog:~$</p>
                <p className="terminal-muted">no posts found</p>
            </div>
        );
    }

    // -------------------------
    // Main UI
    // -------------------------
    return (
        <div className="blog-list-container">
            {/* Header */}
            <header className="blog-list-header">
                <div className="terminal-command">
                    <span className="terminal-prompt">user@blog:~$</span>
                    <span className="command-text">ls -l ./posts</span>
                    <span className="cursor-blink"></span>
                </div>
                <h1 className="blog-title">BB's BLOG CLI</h1>
                <nav className="blog-nav">
                    <a href="/">/home</a>
                    <Link to="/about">/about</Link>
                </nav>
            </header>

            {/* Blog Posts */}
            <main className="blog-posts">
                {/* Search Bar */}
                <div className="search-container">
                    <div className="search-wrapper">
                        <span className="terminal-prompt">$</span>
                        <input
                            type="text"
                            className="search-input"
                            placeholder="search posts..."
                            value={searchQuery}
                            onChange={handleSearch}
                        />
                        {searchQuery && (
                            <button onClick={clearSearch} className="search-clear">
                                ✕
                            </button>
                        )}
                    </div>
                    {searchQuery && (
                        <div className="search-results-info">
                            {filteredBlogs.length} {filteredBlogs.length === 1 ? 'result' : 'results'} found
                        </div>
                    )}
                </div>

                {/* Show filtered or all blogs */}
                {filteredBlogs.length > 0 ? (
                    filteredBlogs.map((blog) => (
                        <Link
                            key={blog._id}
                            to={`/blogs/${blog._id}`}
                            className="blog-post-link"
                        >
                            <span className="blog-post-title">
                                {blog.title}
                            </span>
                            <span className="blog-post-date">
                                {new Date(blog.createdAt).toLocaleDateString('en-US', {
                                    year: 'numeric',
                                    month: 'short',
                                    day: '2-digit'
                                })}
                            </span>
                        </Link>
                    ))
                ) : (
                    <div className="no-results">
                        <span className="terminal-prompt">→</span> No posts found matching "{searchQuery}"
                    </div>
                )}

                {!searchQuery && (
                    <>
                        <div className="end-marker">
                            -- page {currentPage} of {totalPages} ({blogs.length} {blogs.length === 1 ? 'entry' : 'entries'} shown, {totalArticles} total) --
                        </div>

                        {/* Pagination Controls */}
                        {totalPages > 1 && (
                            <div className="pagination">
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
                    </>
                )}
            </main>

            {/* Footer */}
            <footer className="blog-footer">
                <div>© 2026 blog.local</div>
                <div className="footer-stats">
                    <span>LATENCY: 14ms</span>
                    <span>STATUS: 200 OK</span>
                </div>
            </footer>
        </div>
    );
}

export default BlogList;