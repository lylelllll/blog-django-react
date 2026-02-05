import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Search, TrendingUp, Clock, Eye, MessageSquare, Plus, Tag, Filter } from 'lucide-react';
import { API_URL } from '../config';

const samplePosts = [
    {
        id: 1,
        title: '欢迎来到我的博客',
        summary: '这是我的第一篇博客文章，感谢你的访问！这里将分享技术、生活和思考。',
        author_name: '管理员',
        created_at: '2024-01-01T00:00:00Z',
        views: 100,
        comment_count: 5,
        tags: ['welcome', 'intro']
    },
    {
        id: 2,
        title: 'Django + React 全栈开发指南',
        summary: '如何使用 Django REST Framework 和 React 构建现代化的 Web 应用程序。',
        author_name: '管理员',
        created_at: '2024-01-02T00:00:00Z',
        views: 200,
        comment_count: 10,
        tags: ['django', 'react', 'tutorial']
    },
    {
        id: 3,
        title: '深度学习入门笔记',
        summary: '从零开始学习深度学习，包括神经网络、反向传播和优化算法。',
        author_name: '管理员',
        created_at: '2024-01-03T00:00:00Z',
        views: 350,
        comment_count: 15,
        tags: ['ai', 'deep-learning']
    }
];

function PostList() {
    const [posts, setPosts] = useState(samplePosts);
    const [filteredPosts, setFilteredPosts] = useState(samplePosts);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedTag, setSelectedTag] = useState('');
    const [sortBy, setSortBy] = useState('newest');
    const [stats, setStats] = useState({ total_posts: 3, total_views: 650 });

    // 提取所有标签
    const allTags = [...new Set(posts.flatMap(post => post.tags || []))];

    useEffect(() => {
        fetchPosts();
        fetchStats();
    }, []);

    useEffect(() => {
        filterAndSortPosts();
    }, [posts, searchQuery, selectedTag, sortBy]);

    const fetchPosts = async () => {
        try {
            const response = await axios.get(`${API_URL}/posts/`);
            const data = response.data.results || response.data || [];
            if (data.length > 0) {
                setPosts(data);
            }
        } catch (err) {
            console.log('使用示例数据');
        } finally {
            setLoading(false);
        }
    };

    const fetchStats = async () => {
        try {
            const response = await axios.get(`${API_URL}/stats/`);
            setStats(response.data);
        } catch (err) {
            console.log('使用默认统计');
        }
    };

    const filterAndSortPosts = () => {
        let result = [...posts];

        // 搜索过滤
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            result = result.filter(post => 
                post.title?.toLowerCase().includes(query) ||
                post.summary?.toLowerCase().includes(query) ||
                post.content?.toLowerCase().includes(query)
            );
        }

        // 标签过滤
        if (selectedTag) {
            result = result.filter(post => 
                post.tags?.includes(selectedTag)
            );
        }

        // 排序
        switch (sortBy) {
            case 'newest':
                result.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
                break;
            case 'oldest':
                result.sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
                break;
            case 'popular':
                result.sort((a, b) => (b.views || 0) - (a.views || 0));
                break;
            case 'comments':
                result.sort((a, b) => (b.comment_count || 0) - (a.comment_count || 0));
                break;
            default:
                break;
        }

        setFilteredPosts(result);
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const now = new Date();
        const diff = now - date;
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        
        if (days === 0) return '今天';
        if (days === 1) return '昨天';
        if (days < 7) return `${days} 天前`;
        if (days < 30) return `${Math.floor(days / 7)} 周前`;
        return date.toLocaleDateString('zh-CN');
    };

    return (
        <div className="post-list-container">
            {/* 统计横幅 */}
            <div className="stats-banner">
                <div className="stat-item">
                    <div className="stat-number">{stats.total_posts}</div>
                    <div className="stat-label">文章总数</div>
                </div>
                <div className="stat-item">
                    <div className="stat-number">{stats.total_views}</div>
                    <div className="stat-label">总浏览量</div>
                </div>
                <div className="stat-item">
                    <div className="stat-number">{allTags.length}</div>
                    <div className="stat-label">标签数量</div>
                </div>
                <Link to="/create" className="create-post-btn">
                    <Plus size={20} />
                    写文章
                </Link>
            </div>

            {/* 搜索和过滤工具栏 */}
            <div className="toolbar">
                <div className="search-box">
                    <Search size={18} />
                    <input
                        type="text"
                        placeholder="搜索文章..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                <div className="filter-group">
                    <select 
                        value={selectedTag} 
                        onChange={(e) => setSelectedTag(e.target.value)}
                        className="filter-select"
                    >
                        <option value=""><Tag size={14} /> 所有标签</option>
                        {allTags.map(tag => (
                            <option key={tag} value={tag}>#{tag}</option>
                        ))}
                    </select>

                    <select 
                        value={sortBy} 
                        onChange={(e) => setSortBy(e.target.value)}
                        className="filter-select"
                    >
                        <option value="newest"><Clock size={14} /> 最新发布</option>
                        <option value="oldest">最早发布</option>
                        <option value="popular"><TrendingUp size={14} /> 最受欢迎</option>
                        <option value="comments"><MessageSquare size={14} /> 评论最多</option>
                    </select>
                </div>
            </div>

            {/* 标签快速筛选 */}
            {allTags.length > 0 && (
                <div className="tag-cloud">
                    <button 
                        className={`tag-btn ${selectedTag === '' ? 'active' : ''}`}
                        onClick={() => setSelectedTag('')}
                    >
                        全部
                    </button>
                    {allTags.map(tag => (
                        <button 
                            key={tag}
                            className={`tag-btn ${selectedTag === tag ? 'active' : ''}`}
                            onClick={() => setSelectedTag(tag === selectedTag ? '' : tag)}
                        >
                            #{tag}
                        </button>
                    ))}
                </div>
            )}

            {/* 文章列表 */}
            <div className="post-list">
                {loading ? (
                    <div className="loading-container">
                        <div className="loading-spinner"></div>
                    </div>
                ) : filteredPosts.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-icon">🔍</div>
                        <h3>没有找到相关文章</h3>
                        <p>尝试调整搜索条件或标签筛选</p>
                        <button onClick={() => {setSearchQuery(''); setSelectedTag('');}} >
                            清除筛选
                        </button>
                    </div>
                ) : (
                    filteredPosts.map(post => (
                        <article key={post.id} className="post-card">
                            <div className="post-card-content">
                                {post.tags && post.tags.length > 0 && (
                                    <div className="post-card-tags">
                                        {post.tags.slice(0, 3).map((tag, i) => (
                                            <span key={i} className="post-tag">#{tag}</span>
                                        ))}
                                    </div>
                                )}
                                
                                <h2 className="post-card-title">
                                    <Link to={`/post/${post.id}`}>{post.title}</Link>
                                </h2>
                                
                                <p className="post-card-summary">
                                    {post.summary || post.content?.slice(0, 150) + '...' || '暂无摘要'}
                                </p>
                                
                                <div className="post-card-meta">
                                    <span className="meta-item">
                                        <Clock size={14} />
                                        {formatDate(post.created_at)}
                                    </span>
                                    <span className="meta-item">
                                        <Eye size={14} />
                                        {post.views || 0}
                                    </span>
                                    <span className="meta-item">
                                        <MessageSquare size={14} />
                                        {post.comment_count || 0}
                                    </span>
                                </div>
                            </div>
                            
                            <Link to={`/post/${post.id}`} className="read-more-btn">
                                阅读全文 →
                            </Link>
                        </article>
                    ))
                )}
            </div>
        </div>
    );
}

export default PostList;
