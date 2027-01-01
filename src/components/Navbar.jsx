function Navbar() {
  return (
    <nav className="navbar">
      <h2>BlogCraft</h2>

      <div className="nav-links">
        <a href="/">Home</a>
        <a href="/posts">Posts</a>
        <a href="/create">Create Post</a>
        <a href="/profile">Profile</a>
        <a href="/login">Login</a>
      </div>
    </nav>
  );
}

export default Navbar;
