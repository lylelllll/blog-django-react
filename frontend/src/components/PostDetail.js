import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Eye, Calendar, User, MessageCircle, Edit, Trash2, ArrowLeft, Share2, Heart } from 'lucide-react';
import CommentSection from './CommentSection';
import { API_URL } from '../config';

const samplePosts = {
    1: {
        id: 1,
        title: '欢迎来到我的博客',
        content: `# 欢迎来到我的博客

这是我的第一篇博客文章，感谢你的访问！

## 关于这个博客

这个博客使用 **Django** + **React** 构建，是一个全栈个人博客系统。

### 功能特性

- ✅ 文章发布和管理
- ✅ Markdown 支持
- ✅ 评论系统
- ✅ 响应式设计

感谢你的访问！`,
        author_name: '管理员',
        created_at: '2024-01-01T00:00:00Z',
        views: 100,
        tags: ['welcome', 'intro']
    },
    2: {
        id: 2,
        title: 'Django + React 全栈开发指南',
        content: `# Django + React 全栈开发指南

本文介绍如何使用 Django REST Framework 和 React 构建现代化的 Web 应用程序。

## 技术栈

- **后端**: Django + Django REST Framework
- **前端**: React + React Router
- **数据库**: SQLite

## 项目结构

\`\`\`
my-blog/
├── backend/          # Django后端
└── frontend/         # React前端
\`\`\`

开始学习吧！`,
        author_name: '管理员',
        created_at: '2024-01-02T00:00:00Z',
        views: 200,
        tags: ['django', 'react', 'tutorial']
    },
    3: {
        id: 3,
        title: '深度学习入门笔记',
        content: `# 深度学习入门笔记

从零开始学习深度学习。

## 什么是深度学习？

深度学习是机器学习的一个分支，使用多层神经网络来学习数据的表示。

## 基础概念

1. 神经网络
2. 反向传播
3. 优化算法

继续学习...`,
        author_name: '管理员',
        created_at: '2024-01-03T00:00:00Z',
        views: 350,
        tags: ['ai', 'deep-learning']
    }
};

function PostDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [post, setPost] = useState(samplePosts[id] || samplePosts[1]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [liked, setLiked] = useState(false);

    useEffect(() => {
        fetchPost();
    }, [id]);

    const fetchPost = async () => {
        setLoading(true);
        try {
            const response = await axios.get(`${API_URL}/posts/${id}/`);
            setPost(response.data);
            setError(null);
        } catch (err) {
            console.log('使用示例数据');
            setPost(samplePosts[id] || samplePosts[1]);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!window.confirm('确定要删除这篇文章吗？此操作不可撤销。')) {
            return;
        }
        try {
            await axios.delete(`${API_URL}/posts/${id}/`);
            navigate('/');
        } catch (err) {
            alert('删除失败: ' + (err.response?.data?.detail || err.message));
        }
    };

    const handleShare = () => {
        if (navigator.share) {
            navigator.share({
                title: post.title,
                text: post.summary || post.content?.slice(0, 100) + '...',
                url: window.location.href
            });
        } else {
            navigator.clipboard.writeText(window.location.href);
            alert('链接已复制到剪贴板！');
        }
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="loading-spinner"></div>
                <p>加载中...</p>
            </div>
        );
    }

    return (
        <div className="post-detail-container">
            {/* 导航栏 */}
            <nav className="breadcrumb">
                <Link to="/" className="breadcrumb-link">
                    <ArrowLeft size={18} />
                    返回首页
                </Link>
                <div className="post-actions">
                    <Link to={`/edit/${id}`} className="action-btn edit-btn">
                        <Edit size={18} />
                        编辑
                    </Link>
                    <button onClick={handleDelete} className="action-btn delete-btn">
                        <Trash2 size={18} />
                        删除
                    </button>
                    <button onClick={handleShare} className="action-btn share-btn">
                        <Share2 size={18} />
                        分享
                    </button>
                </div>
            </nav>

            {/* 文章头部 */}
            <header className="post-header">
                <h1 className="post-title">{post.title}</h1>
                
                <div className="post-meta-bar">
                    <span className="meta-item">
                        <User size={16} />
                        {post.author_name || '匿名'}
                    </span>
                    <span className="meta-item">
                        <Calendar size={16} />
                        {new Date(post.created_at).toLocaleDateString('zh-CN')}
                    </span>
                    <span className="meta-item">
                        <Eye size={16} />
                        {post.views || 0} 次浏览
                    </span>
                    <span className="meta-item">
                        <MessageCircle size={16} />
                        {post.comment_count || 0} 条评论
                    </span>
                </div>

                {post.tags && post.tags.length > 0 && (
                    <div className="post-tags">
                        {post.tags.map((tag, index) => (
                            <span key={index} className="tag">#{tag}</span>
                        ))}
                    </div>
                )}
            </header>

            {/* 文章内容 */}
            <article className="post-content-wrapper">
                <div className="markdown-content">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {post.content || post.summary || '暂无内容'}
                    </ReactMarkdown>
                </div>
            </article>

            {/* 互动区 */}
            <div className="post-interactions">
                <button 
                    className={`like-btn ${liked ? 'liked' : ''}`}
                    onClick={() => setLiked(!liked)}
                >
                    <Heart size={20} fill={liked ? '#ff4757' : 'none'} />
                    <span>{liked ? '已点赞' : '点赞'}</span>
                </button>
            </div>

            {/* 评论区 */}
            <CommentSection postId={id} />
        </div>
    );
}

export default PostDetail;
