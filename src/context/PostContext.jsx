import { createContext, useContext, useEffect, useState } from "react";
import { getPosts } from "../services/api";

const PostContext = createContext();

export const PostProvider = ({ children }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const data = await getPosts();

        setPosts(data);

        setTimeout(() => {
          setLoading(false);
        }, 5000);
      } catch (error) {
        console.log(error);
      }
    };

    fetchPosts();
  }, []);

  const removePost = (id) => {
    setPosts((prev) =>
      prev.filter((post) => post.id !== id)
    );
  };

  return (
    <PostContext.Provider
      value={{
        posts,
        loading,
        removePost,
      }}
    >
      {children}
    </PostContext.Provider>
  );
};

export const usePost = () => useContext(PostContext);