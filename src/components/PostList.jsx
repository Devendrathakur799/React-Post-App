import { useState } from "react";
import { usePost } from "../context/PostContext";
import PostCard from "./PostCard";
import Pagination from "./Pagination";

const PostList = () => {
  const { posts, removePost } = usePost();

  const [currentPage, setCurrentPage] =
    useState(1);

  const postsPerPage = 6;

  const indexOfLastPost =
    currentPage * postsPerPage;

  const indexOfFirstPost =
    indexOfLastPost - postsPerPage;

  const currentPosts = posts.slice(
    indexOfFirstPost,
    indexOfLastPost
  );

  return (
    <>
      <div className="grid">
        {currentPosts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            onDelete={removePost}
          />
        ))}
      </div>

      <Pagination
        totalPosts={posts.length}
        postsPerPage={postsPerPage}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </>
  );
};

export default PostList;