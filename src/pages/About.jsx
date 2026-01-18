import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

function About() {
    const [displayedText, setDisplayedText] = useState("");
    const [currentLineIndex, setCurrentLineIndex] = useState(0);
    const [isTyping, setIsTyping] = useState(true);

    const aboutLines = [
        "Initializing profile...",
        "Loading user data...",
        "",
        "NAME: Baibhav Baidya",
        "STUDENT: B.Tech CSE, 3rd Year",
        "STATUS: Available for opportunities",
        "",
        "ABOUT:",
        "Passionate developer who loves building things with code.",
        "Focused on creating clean, efficient, and user-friendly applications.",
        "Always learning, always coding, always improving.",
        "",
        "EXPERIENCE:",
        "→ Full Stack Developer Intern @ eQube Energy & Research Services LLP",
        "  May 2025 - July 2025",
        "  • Built Flask automation tool (60% faster deployments)",
        "  • Designed company website with Next.js + Framer Motion",
        "  • Deployed on Linux VPS with Apache + WSGI",
        "  • Reduced configuration errors by 40% with MySQL integration",
        "",
        "TECH STACK:",
        "Languages:",
        "  C++ | Python | JavaScript | TypeScript | SQL",
        "Frontend:",
        "  React | Next.js | Tailwind CSS | Framer Motion",
        "Backend:",
        "  Node.js | Flask | Express | MySQL",
        "Tools:",
        "  Git | Linux | Firebase | Apache | WSGI | Streamlit | Expo",
        "",
        "Profile loaded successfully.",
        "Ready to build something awesome."
    ];
    useEffect(() => {
        if (currentLineIndex < aboutLines.length) {
            const timeout = setTimeout(() => {
                setDisplayedText(prev => prev + aboutLines[currentLineIndex] + "\n");
                setCurrentLineIndex(prev => prev + 1);
            }, 100);
            return () => clearTimeout(timeout);
        } else {
            setIsTyping(false);
        }
    }, [currentLineIndex]);

    return (
        <div className="blog-list-container">
            {/* Header */}
            <header className="blog-list-header">
                <div className="terminal-command">
                    <span className="terminal-prompt">user@blog:~$</span>
                    <span className="command-text">cat about.txt</span>
                    <span className="cursor-blink"></span>
                </div>
                <h1 className="blog-title">BB's BLOG CLI</h1>
                <nav className="blog-nav">
                    <Link to="/">/home</Link>
                    <Link to="/about">/about</Link>
                </nav>
            </header>

            {/* About Content */}
            <main className="about-content">
                <pre className="about-text">
{displayedText}
                </pre>

                {!isTyping && (
                    <>
                        {/* Social Links Section */}
                        <div className="socials-section">
                            <div className="terminal-prompt" style={{ marginBottom: "1rem" }}>
                                user@blog:~$ ls ./socials
                            </div>

                            <div className="socials-grid">
                                <a 
                                    href="https://linkedin.com/in/baibhav-baidya-29374527a/" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="social-link"
                                >
                                    <span className="social-icon">→</span>
                                    <div className="social-info">
                                        <span className="social-name">linkedin.sh</span>
                                        <span className="social-desc">Professional network</span>
                                    </div>
                                    <span className="social-arrow">↗</span>
                                </a>

                                <a 
                                    href="https://github.com/baibhavbaidya" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="social-link"
                                >
                                    <span className="social-icon">→</span>
                                    <div className="social-info">
                                        <span className="social-name">github.sh</span>
                                        <span className="social-desc">Code repositories</span>
                                    </div>
                                    <span className="social-arrow">↗</span>
                                </a>

                                <a 
                                    href="https://instagram.com/baibhav_baidya" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="social-link"
                                >
                                    <span className="social-icon">→</span>
                                    <div className="social-info">
                                        <span className="social-name">instagram.sh</span>
                                        <span className="social-desc">Photos & updates</span>
                                    </div>
                                    <span className="social-arrow">↗</span>
                                </a>

                                <a 
                                    href="mailto:baidyabaibhav@email.com" 
                                    className="social-link"
                                >
                                    <span className="social-icon">→</span>
                                    <div className="social-info">
                                        <span className="social-name">email.sh</span>
                                        <span className="social-desc">Get in touch</span>
                                    </div>
                                    <span className="social-arrow">↗</span>
                                </a>
                            </div>
                        </div>

                        {/* Back Navigation */}
                        <div className="about-footer">
                            <Link to="/" className="back-link">
                                <span className="terminal-prompt">←</span> cd /home
                            </Link>
                        </div>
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

export default About;