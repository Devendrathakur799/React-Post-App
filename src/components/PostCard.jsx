import { FaTimes } from "react-icons/fa";

const PostCard = ({ post, onDelete }) => {
  return (
    <div className="card">
      <FaTimes
        className="delete-icon"
        onClick={() => onDelete(post.id)}
      />

      <h3>{post.title}</h3>

      <p>{post.body}</p>

      <span>
        Mon, 21 Dec 2020 14:57 GMT
      </span>

      <img
        src={`https://picsum.photos/300/200?random=${post.id}`}
        alt={post.title}
      />
    </div>
  );
};

export default PostCard;