import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Save, X, Eye, Tag, FileText } from 'lucide-react';
import { API_URL } from '../config';

function EditPost() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: '',
        content: '',
        summary: '',
        tags: '',
        is_published: true
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [preview, setPreview] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchPost();
    }, [id]);

    const fetchPost = async () => {
        try {
            const response = await axios.get(`${API_URL}/posts/${id}/`);
            const post = response.data;
            setFormData({
                title: post.title || '',
                content: post.content || '',
                summary: post.summary || '',
                tags: post.tags ? post.tags.join(', ') : '',
                is_published: post.is_published !== false
            });
        } catch (err) {
            setMessage('加载文章失败: ' + (err.response?.data?.detail || err.message));
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? checked : value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setMessage('');

        try {
            const updateData = {
                ...formData,
                tags: formData.tags.split(',').map(t => t.trim()).filter(t => t)
            };
            await axios.put(`${API_URL}/posts/${id}/`, updateData);
            setMessage('✅ 文章更新成功！');
            setTimeout(() => {
                navigate(`/post/${id}`);
            }, 1000);
        } catch (err) {
            setMessage('⚠️ 更新失败: ' + (err.response?.data?.detail || err.message));
        } finally {
            setSaving(false);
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
        <div className="edit-post-container">
            <div className="edit-post-header">
                <h2><FileText /> 编辑文章</h2>
                <div className="header-actions">
                    <button 
                        type="button" 
                        className={`preview-toggle ${preview ? 'active' : ''}`}
                        onClick={() => setPreview(!preview)}
                    >
                        <Eye size={18} />
                        {preview ? '编辑' : '预览'}
                    </button>
                    <button 
                        type="button" 
                        className="cancel-btn"
                        onClick={() => navigate(`/post/${id}`)}
                    >
                        <X size={18} />
                        取消
                    </button>
                </div>
            </div>

            {message && (
                <div className={`alert ${message.includes('成功') ? 'alert-success' : 'alert-error'}`}>
                    {message}
                </div>
            )}

            <form onSubmit={handleSubmit} className="edit-post-form">
                {!preview ? (
                    <>
                        <div className="form-group">
                            <label>标题</label>
                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                required
                                placeholder="请输入文章标题"
                            />
                        </div>

                        <div className="form-group">
                            <label>
                                <Tag size={16} /> 标签（用逗号分隔）
                            </label>
                            <input
                                type="text"
                                name="tags"
                                value={formData.tags}
                                onChange={handleChange}
                                placeholder="技术, 教程, 生活"
                            />
                        </div>

                        <div className="form-group">
                            <label>摘要</label>
                            <textarea
                                name="summary"
                                value={formData.summary}
                                onChange={handleChange}
                                rows={3}
                                placeholder="文章摘要，会显示在列表页"
                            />
                        </div>

                        <div className="form-group">
                            <label>内容 (支持 Markdown)</label>
                            <textarea
                                name="content"
                                value={formData.content}
                                onChange={handleChange}
                                rows={20}
                                required
                                placeholder="# 标题

在这里输入文章内容...

支持 **粗体**、*斜体*、代码块等 Markdown 语法。"
                            />
                        </div>

                        <div className="form-group checkbox-group">
                            <label>
                                <input
                                    type="checkbox"
                                    name="is_published"
                                    checked={formData.is_published}
                                    onChange={handleChange}
                                />
                                发布文章
                            </label>
                        </div>
                    </>
                ) : (
                    <div className="preview-panel">
                        <h1>{formData.title || '无标题'}</h1>
                        {formData.tags && (
                            <div className="preview-tags">
                                {formData.tags.split(',').map((tag, i) => (
                                    tag.trim() && <span key={i} className="tag">#{tag.trim()}</span>
                                ))}
                            </div>
                        )}
                        <div className="preview-content">
                            <pre>{formData.content || '暂无内容'}</pre>
                        </div>
                    </div>
                )}

                {!preview && (
                    <div className="form-actions">
                        <button 
                            type="submit" 
                            className="save-btn"
                            disabled={saving}
                        >
                            <Save size={18} />
                            {saving ? '保存中...' : '保存修改'}
                        </button>
                    </div>
                )}
            </form>
        </div>
    );
}

export default EditPost;
