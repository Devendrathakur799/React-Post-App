import { usePost } from "./context/PostContext";
import PostList from "./components/PostList";

function App() {
  const { loading } = usePost();

  if (loading) {
    return (
      <div className="loading">
        Loading...
      </div>
    );
  }

  return (
    <div className="container">
      <PostList />
    </div>
  );
}

export default App;