import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Send, Tag, FileText, Eye, X } from 'lucide-react';
import { API_URL } from '../config';

function CreatePost() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: '',
        content: '',
        summary: '',
        tags: ''
    });
    const [submitting, setSubmitting] = useState(false);
    const [message, setMessage] = useState('');
    const [preview, setPreview] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setMessage('');

        try {
            const postData = {
                ...formData,
                tags: formData.tags.split(',').map(t => t.trim()).filter(t => t)
            };
            const response = await axios.post(`${API_URL}/posts/`, postData);
            setMessage('✅ 文章发布成功！');
            setTimeout(() => {
                navigate('/');
            }, 1500);
        } catch (error) {
            console.error('发布失败:', error);
            setMessage('⚠️ 发布失败: ' + (error.response?.data?.detail || error.message));
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="create-post-container">
            <div className="create-post-header">
                <h2><FileText /> 写文章</h2>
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
                        onClick={() => navigate('/')}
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

            <form onSubmit={handleSubmit} className="create-post-form">
                {!preview ? (
                    <>
                        <div className="form-group">
                            <label htmlFor="title">标题 *</label>
                            <input
                                type="text"
                                id="title"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                required
                                placeholder="请输入文章标题"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="tags">
                                <Tag size={16} /> 标签（用逗号分隔）
                            </label>
                            <input
                                type="text"
                                id="tags"
                                name="tags"
                                value={formData.tags}
                                onChange={handleChange}
                                placeholder="技术, 教程, 生活"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="summary">摘要</label>
                            <textarea
                                id="summary"
                                name="summary"
                                value={formData.summary}
                                onChange={handleChange}
                                rows={3}
                                placeholder="简短的摘要，会显示在文章列表中"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="content">内容 (支持 Markdown) *</label>
                            <textarea
                                id="content"
                                name="content"
                                value={formData.content}
                                onChange={handleChange}
                                required
                                rows={20}
                                placeholder={`# 标题

在这里输入文章内容...

## Markdown 语法支持

- **粗体文字**
- *斜体文字*
- \`代码\`
- [链接](https://example.com)
- 列表项

\`\`\`
代码块
\`\`\``}
                            />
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
                        {formData.summary && (
                            <div className="preview-summary">
                                <em>{formData.summary}</em>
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
                            className="submit-btn"
                            disabled={submitting || !formData.title || !formData.content}
                        >
                            <Send size={18} />
                            {submitting ? '发布中...' : '发布文章'}
                        </button>
                    </div>
                )}
            </form>
        </div>
    );
}

export default CreatePost;
