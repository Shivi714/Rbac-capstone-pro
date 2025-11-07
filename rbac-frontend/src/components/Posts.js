// // import React, { useEffect, useState, useContext, useCallback } from "react";
// // import { AuthContext } from "../components/AuthContext";
// // import { getPosts, createPost, deletePost,updatePost } from "../api/api";
// // import "./Posts.css"; // import the CSS file
// // import PostEditModal from "./PostEditModal";
// // export default function Posts() {
// //   const { user } = useContext(AuthContext);
// //   const [posts, setPosts] = useState([]);
// //   const [form, setForm] = useState({ title: "", body: "" });
// // const [editingPost, setEditingPost] = useState(null); // track post being edited
// //   const token = user?.token;
// //   const role = user?.role;

// //   const fetchPosts = useCallback(async () => {
// //     try {
// //       const { data } = await getPosts(token);
// //       setPosts(data);
// //     } catch (err) {
// //       console.error("Failed to load posts:", err);
// //     }
// //   }, [token]); // token as dependency since it's used inside fetchPosts

// //   useEffect(() => {
// //     fetchPosts();
// //   }, [fetchPosts]); // Now fetchPosts is a dependency

// //   const handleCreate = async (e) => {
// //     e.preventDefault();
// //     try {
// //       await createPost(form, token);
// //       setForm({ title: "", body: "" });
// //       fetchPosts();
// //     } catch (err) {
// //       console.error("Failed to create post:", err);
// //     }
// //   };
// //   const handleEdit = (post) => {
// //     setEditingPost(post); // open modal
// //   };

// //   const handleSave = async (id, updatedData) => {
// //     try {
// //       await updatePost(id, updatedData);
// //       fetchPosts();
// //     } catch (err) {
// //       console.error("Failed to update post:", err);
// //     }
// //   };

// //   const handleDelete = async (id) => {
// //     try {
// //       await deletePost(id, token);
// //       fetchPosts();
// //     } catch (err) {
// //       console.error("Failed to delete post:", err);
// //     }
// //   };

// //   return (
// //     <div className="posts-container">
// //       <h2>POSTS DASHBOARD ({role})</h2>

// //       {(role === "admin" || role === "editor") && (
// //         <>
         
// //           <form onSubmit={handleCreate} className="posts-form">
// //             <input
// //               name="title"
// //               placeholder="Title"
// //               value={form.title}
// //               onChange={(e) => setForm({ ...form, title: e.target.value })}
// //             />
// //             <textarea
// //               name="body"
// //               placeholder="Body"
// //               value={form.body}
// //               onChange={(e) => setForm({ ...form, body: e.target.value })}
// //             />
// //             <button type="submit">Create Post</button>
// //           </form>
// //         </>
// //       )}

// //       <ul className="posts-list">
// //        {posts.map((p) => (
// //           <li key={p._id}>
// //             <strong>{p.title}</strong>
// //             <div className="post-author">
// //               by {p.authorId?.username} ({p.authorId?.role})
// //             </div>
// //             <p>{p.body}</p>
// //             <div className="post-actions">
// //               {(role === "admin" || (role === "editor" && p.authorId?.username === user.username)) && (
// //                 <button className="edit-button" onClick={() => handleEdit(p)}>Edit</button>
// //               )}
// //               {role === "admin" && (
// //                 <button className="delete-button" onClick={() => handleDelete(p._id)}>Delete</button>
// //               )}
// //             </div>
// //           </li>
// //         ))}
// //       </ul>

// //       {editingPost && (
// //         <PostEditModal
// //           post={editingPost}
// //           onClose={() => setEditingPost(null)}
// //           onSave={handleSave}
// //         />
// //       )}
// //     </div>
// //   );
// // }

// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import "./Posts.css";

// const Posts = () => {
//   const [posts, setPosts] = useState([]);
//   const [form, setForm] = useState({ title: "", content: "" });
//   const role = localStorage.getItem("role");
//   const token = localStorage.getItem("token");

//   useEffect(() => {
//     fetchPosts();
//   }, []);

//   const fetchPosts = async () => {
//     try {
//       const res = await axios.get("http://localhost:7001/api/posts");
//       setPosts(res.data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await axios.post("http://localhost:7001/api/posts", form, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setForm({ title: "", content: "" });
//       fetchPosts();
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   return (
//     <div className="posts-container">
//       <h2>Manage Posts</h2>

//       {(role === "admin" || role === "editor") && (
//         <form className="post-form" onSubmit={handleSubmit}>
//           <input
//             type="text"
//             placeholder="Title"
//             value={form.title}
//             onChange={(e) => setForm({ ...form, title: e.target.value })}
//             required
//           />
//           <textarea
//             placeholder="Content"
//             value={form.content}
//             onChange={(e) => setForm({ ...form, content: e.target.value })}
//             required
//           ></textarea>
//           <button type="submit">Add Post</button>
//         </form>
//       )}

//       <div className="post-list">
//         {posts.map((p) => (
//           <div key={p._id} className="post-item">
//             <h3>{p.title}</h3>
//             <p>{p.content}</p>
//             <span>Author: {p.author}</span>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Posts;

import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Dashboard.css"; // same CSS for layout and styles

const Posts = () => {
  const [posts, setPosts] = useState([]);
  const [form, setForm] = useState({ title: "", content: "" });
  const role = localStorage.getItem("role");
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await axios.get("http://localhost:7001/api/posts");
      setPosts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:7001/api/posts", form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setForm({ title: "", content: "" });
      fetchPosts();
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  return (
    <div className="layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">RBAC App</h2>
        <nav>
          <a href="/dashboard">Dashboard</a>
          <a href="/posts" className="active-link">Posts</a>
          <a href="/users">Users</a>
        </nav>
        <button className="logout" onClick={handleLogout}>
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="topbar">
          <h1>Manage Posts 📝</h1>
          <p>
            Role: <b>{role || "Guest"}</b>
          </p>
        </header>

        <section className="dashboard-section">
          {(role === "admin" || role === "editor") && (
            <form className="post-form" onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Enter title"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
              />
              <textarea
                placeholder="Enter content"
                value={form.content}
                onChange={(e) => setForm({ ...form, content: e.target.value })}
                required
              ></textarea>
              <button type="submit">Add Post</button>
            </form>
          )}

          <div className="post-grid">
            {posts.length > 0 ? (
              posts.map((p) => (
                <div key={p._id} className="post-card">
                  <h3>{p.title}</h3>
                  <p>{p.content}</p>
                  <span className="post-author">Author: {p.author}</span>
                </div>
              ))
            ) : (
              <p>No posts available.</p>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Posts;
