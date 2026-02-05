// API 配置文件
// 自动检测环境并使用正确的 API 地址

const getApiUrl = () => {
    // 优先使用环境变量
    if (process.env.REACT_APP_API_URL) {
        return process.env.REACT_APP_API_URL.replace(/\/$/, ''); // 移除末尾斜杠
    }
    
    // 开发环境默认值
    if (process.env.NODE_ENV === 'development') {
        return 'http://localhost:8000/api/blog';
    }
    
    // 生产环境需要设置环境变量
    console.warn('警告: 未设置 REACT_APP_API_URL 环境变量');
    return '/api/blog'; // 相对路径（如果同域部署）
};

export const API_URL = getApiUrl();

export default API_URL;
