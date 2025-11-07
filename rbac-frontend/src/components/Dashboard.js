// import React, { useContext } from "react";
// import { AuthContext } from "../components/AuthContext";
// import Posts from "./Posts";
// import './Dashboard.css';

// const Dashboard = () => {
//   const { user, logout } = useContext(AuthContext);
//   const canEdit = user.role === "admin" || user.role === "editor";
//   const canDelete = user.role === "admin";

//   return (
//     <div className="dashboard-wrapper">
//       <nav className="navbar">
//         <div className="navbar-brand">
//           RBAC Dashboard
//         </div>
        
//         <div className="navbar-center">
//           <h2>Welcome, {user.username}</h2>
//           <p>Role: {user.role}</p>
//         </div>

//         <button className="logout-btn" onClick={logout}>
//           Logout
//         </button>
//       </nav>

//       <div className="dashboard-content">
//         <Posts canEdit={canEdit} canDelete={canDelete} />
//       </div>
//     </div>
//   );
// };

// export default Dashboard;


// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import "./Dashboard.css";

// const Dashboard = () => {
//   const [user, setUser] = useState({});
//   const [posts, setPosts] = useState([]);

//   useEffect(() => {
//     const fetchUserData = async () => {
//       const token = localStorage.getItem("token");
//       try {
//         const res = await axios.get("http://localhost:7001/api/users/me", {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         setUser(res.data);
//       } catch (err) {
//         console.error(err);
//       }
//     };

//     const fetchPosts = async () => {
//       try {
//         const res = await axios.get("http://localhost:7001/api/posts");
//         setPosts(res.data);
//       } catch (err) {
//         console.error(err);
//       }
//     };

//     fetchUserData();
//     fetchPosts();
//   }, []);

//   return (
//     <div className="dashboard">
//       <header className="dashboard-header">
//         <h1>Welcome, {user.username || "User"} 👋</h1>
//         <p className="role">Role: {user.role || "N/A"}</p>
//         <button
//           className="logout-btn"
//           onClick={() => {
//             localStorage.clear();
//             window.location.reload();
//           }}
//         >
//           Logout
//         </button>
//       </header>

//       <section className="dashboard-content">
//         <h2>📋 Posts</h2>
//         <div className="post-grid">
//           {posts.map((post) => (
//             <div key={post._id} className="post-card">
//               <h3>{post.title}</h3>
//               <p>{post.content}</p>
//               <span className="post-author">By {post.author}</span>
//             </div>
//           ))}
//         </div>
//       </section>
//     </div>
//   );
// };

// export default Dashboard;

import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Dashboard.css";

const Dashboard = () => {
  const [user, setUser] = useState({});
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchUserData = async () => {
      const token = localStorage.getItem("token");
      try {
        const res = await axios.get("http://localhost:7001/api/users/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    const fetchPosts = async () => {
      try {
        const res = await axios.get("http://localhost:7001/api/posts");
        setPosts(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchUserData();
    fetchPosts();
  }, []);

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
          <a href="/posts">Posts</a>
          <a href="/users">Users</a>
        </nav>
        <button className="logout" onClick={handleLogout}>
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="topbar">
          <h1>Welcome, {user.username || "User"} 👋</h1>
          <p>Role: <b>{user.role || "N/A"}</b></p>
        </header>

        <section className="dashboard-section">
          <h2>📋 Latest Posts</h2>
          <div className="post-grid">
            {posts.length > 0 ? (
              posts.map((post) => (
                <div key={post._id} className="post-card">
                  <h3>{post.title}</h3>
                  <p>{post.content}</p>
                  <span className="post-author">By {post.author}</span>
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

export default Dashboard;

