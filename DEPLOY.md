# Blog 公网部署配置 - Vercel + Render

## 架构
- **前端**: Vercel (React) - https://vercel.com
- **后端**: Render (Django) - https://render.com
- **数据库**: Render PostgreSQL (免费额度)

## 部署步骤

### 1. 后端部署到 Render

1. 注册 Render账号: https://dashboard.render.com/
2. 创建 PostgreSQL 数据库 (Free tier)
3. 创建 Web Service
   - 选择你的 GitHub 仓库
   - 选择 `backend` 目录
   - 运行时: Python 3
   - 启动命令: `gunicorn blogproject.wsgi:application`
   - 添加环境变量 (见下方)

### 2. 环境变量配置

在 Render Dashboard → Web Service → Environment 中添加:

```
DEBUG=False
SECRET_KEY=your-secure-secret-key-here
DATABASE_URL=your-render-postgres-url
ALLOWED_HOSTS=your-service-name.onrender.com
CORS_ALLOWED_ORIGINS=https://your-frontend.vercel.app
```

### 3. 前端部署到 Vercel

1. 注册 Vercel: https://vercel.com
2. Import GitHub 仓库
3. 设置:
   - Framework: Create React App
   - Build Command: `npm run build`
   - Output Directory: `build`
   - Root Directory: `frontend`
4. 添加环境变量:
   - `REACT_APP_API_URL=https://your-backend.onrender.com/api/blog/`

### 4. 部署后更新

部署完成后，你需要更新 btc_daily_script.py 中的 API 地址。

## 文件说明

- `render.yaml` - Render 服务配置
- `vercel.json` - Vercel 配置
- `requirements-render.txt` - 生产环境依赖
