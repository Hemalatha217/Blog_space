
function PostCard({ title, description, image, author }) {
  return (
    <div className="blog-card">
      <img src={image} alt={title} />
      <h3>{title}</h3>
      <p>{description}</p>
      <small>By {author}</small>
    </div>
  );
}

export default PostCard;
