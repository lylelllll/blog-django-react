import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './index.css';
import PostList from './components/PostList';
import PostDetail from './components/PostDetail';
import CreatePost from './components/CreatePost';
import EditPost from './components/EditPost';

function App() {
    return (
        <Router>
            <div className="app">
                <header className="header">
                    <div className="header-content">
                        <h1><Link to="/">📝 我的博客</Link></h1>
                        <nav className="main-nav">
                            <Link to="/" className="nav-link">首页</Link>
                            <Link to="/create" className="nav-link create-link">写文章</Link>
                        </nav>
                    </div>
                </header>
                
                <main className="main">
                    <Routes>
                        <Route path="/" element={<PostList />} />
                        <Route path="/post/:id" element={<PostDetail />} />
                        <Route path="/create" element={<CreatePost />} />
                        <Route path="/edit/:id" element={<EditPost />} />
                    </Routes>
                </main>
                
                <footer className="footer">
                    <div className="footer-content">
                        <p>© 2024 我的博客 - Powered by Django + React</p>
                        <div className="footer-links">
                            <a href="#" onClick={(e) => {e.preventDefault(); alert('关于页面开发中');}}>关于</a>
                            <span>|</span>
                            <a href="#" onClick={(e) => {e.preventDefault(); alert('联系页面开发中');}}>联系</a>
                        </div>
                    </div>
                </footer>
            </div>
        </Router>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);
