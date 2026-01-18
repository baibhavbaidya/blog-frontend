function Navbar() {
  return (
    <header className="border" style={{ borderBottom: "1px solid #4A5560" }}>
      <div className="container">
        <span className="prompt">
          user@blog:~$ <span style={{ color: "#fff" }}>ls posts</span>
        </span>
      </div>
    </header>
  );
}

export default Navbar;
