import axios from "axios";
import { useEffect, useState } from "react";

function Posts() {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios
      .get(
        "https://jsonplaceholder.typicode.com/posts"
      )
      .then((res) => {
        setPosts(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  const filteredPosts = posts.filter(
    (post) =>
      post.title
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
  );

  return (
    <div className="container">
      <h1>Latest Posts</h1>

      <input
        type="text"
        placeholder="Search posts..."
        className="search"
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      <div className="post-grid">
        {filteredPosts
          .slice(0, 20)
          .map((post) => (
            <div
              className="post-card"
              key={post.id}
            >
              <h3>
                {post.title}
              </h3>

              <p>
                {post.body}
              </p>
            </div>
          ))}
      </div>
    </div>
  );
}

export default Posts;