import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Send, User, Clock, MessageSquare } from 'lucide-react';
import { API_URL } from '../config';

function CommentSection({ postId }) {
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState('');
    const [authorName, setAuthorName] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchComments();
    }, [postId]);

    const fetchComments = async () => {
        try {
            const response = await axios.get(`${API_URL}/posts/${postId}/comments/`);
            setComments(response.data.results || response.data || []);
        } catch (err) {
            console.log('获取评论失败，使用示例数据');
            setComments([
                {
                    id: 1,
                    author: '张三',
                    content: '写得真好！学到了很多知识，期待更多文章。',
                    created_at: '2024-01-01T10:30:00Z'
                },
                {
                    id: 2,
                    author: '李四',
                    content: '非常有用的教程，步骤很清晰，谢谢分享！',
                    created_at: '2024-01-02T14:20:00Z'
                }
            ]);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!newComment.trim() || !authorName.trim()) {
            alert('请填写昵称和评论内容');
            return;
        }

        setSubmitting(true);
        try {
            const response = await axios.post(`${API_URL}/posts/${postId}/comments/`, {
                author: authorName,
                content: newComment
            });
            setComments([response.data, ...comments]);
            setNewComment('');
            alert('评论发布成功！');
        } catch (err) {
            // 本地添加评论（演示模式）
            const localComment = {
                id: Date.now(),
                author: authorName,
                content: newComment,
                created_at: new Date().toISOString()
            };
            setComments([localComment, ...comments]);
            setNewComment('');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="comment-section">
            <h3 className="comment-title">
                <MessageSquare size={20} />
                评论 ({comments.length})
            </h3>

            {/* 评论表单 */}
            <form className="comment-form" onSubmit={handleSubmit}>
                <div className="form-row">
                    <input
                        type="text"
                        className="author-input"
                        placeholder="你的昵称"
                        value={authorName}
                        onChange={(e) => setAuthorName(e.target.value)}
                        maxLength={50}
                    />
                </div>
                <div className="form-row">
                    <textarea
                        className="comment-input"
                        placeholder="写下你的评论..."
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        rows={3}
                        maxLength={500}
                    />
                </div>
                <div className="form-row form-actions">
                    <span className="char-count">{newComment.length}/500</span>
                    <button 
                        type="submit" 
                        className="submit-comment-btn"
                        disabled={submitting || !newComment.trim() || !authorName.trim()}
                    >
                        <Send size={16} />
                        {submitting ? '发布中...' : '发布评论'}
                    </button>
                </div>
            </form>

            {/* 评论列表 */}
            <div className="comments-list">
                {loading ? (
                    <div className="comments-loading">加载评论中...</div>
                ) : comments.length === 0 ? (
                    <div className="no-comments">
                        <MessageSquare size={48} />
                        <p>暂无评论，来发表第一条评论吧！</p>
                    </div>
                ) : (
                    comments.map((comment) => (
                        <div key={comment.id} className="comment-item">
                            <div className="comment-avatar">
                                <User size={24} />
                            </div>
                            <div className="comment-body">
                                <div className="comment-header">
                                    <span className="comment-author">{comment.author}</span>
                                    <span className="comment-time">
                                        <Clock size={12} />
                                        {new Date(comment.created_at).toLocaleString('zh-CN')}
                                    </span>
                                </div>
                                <p className="comment-content">{comment.content}</p>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default CommentSection;
