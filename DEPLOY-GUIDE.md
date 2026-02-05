# 🚀 博客公网部署指南 - Vercel + Render

## 📋 部署前准备

1. GitHub 账号
2. 将你的博客代码推送到 GitHub 仓库
3. Vercel 账号 (vercel.com)
4. Render 账号 (render.com)

---

## 🛠️ 第一步：后端部署到 Render

### 1.1 创建 PostgreSQL 数据库

1. 登录 [Render Dashboard](https://dashboard.render.com/)
2. 点击 **New +** → **PostgreSQL**
3. 配置：
   - Name: `blog-db`
   - Database: `blog`
   - User: `blog_user`
   - Plan: **Free**
4. 点击 **Create Database**
5. 保存 **Internal Database URL**（稍后使用）

### 1.2 创建 Web Service

1. 点击 **New +** → **Web Service**
2. 连接你的 GitHub 仓库
3. 配置：
   - Name: `blog-backend`
   - Runtime: **Python 3**
   - Build Command: `pip install -r requirements-render.txt`
   - Start Command: `gunicorn blogproject.wsgi:application`
   - Plan: **Free**
4. 点击 **Advanced** → 添加环境变量：

```
DEBUG=False
SECRET_KEY=your-random-secret-key-here (生成一个随机字符串)
DATABASE_URL=你的 PostgreSQL Internal Database URL
ALLOWED_HOSTS=blog-backend-xxx.onrender.com (部署后会显示)
CORS_ALLOWED_ORIGINS=https://your-frontend.vercel.app (部署前端后更新)
```

5. 点击 **Create Web Service**

### 1.3 获取后端地址

部署完成后，Render 会提供一个类似 `https://blog-backend-xxx.onrender.com` 的地址，保存这个地址。

---

## 🎨 第二步：前端部署到 Vercel

### 2.1 创建项目

1. 登录 [Vercel](https://vercel.com)
2. 点击 **Add New...** → **Project**
3. 导入你的 GitHub 仓库
4. 配置：
   - Framework: **Create React App**
   - Root Directory: `frontend`
   - Build Command: `npm run build`
   - Output Directory: `build`

### 2.2 添加环境变量

点击 **Environment Variables**，添加：

```
REACT_APP_API_URL=https://your-backend.onrender.com/api/blog/
```

（将 `your-backend.onrender.com` 替换为你的 Render 后端地址）

### 2.3 部署

点击 **Deploy**，等待部署完成。

部署后会获得类似 `https://blog-frontend-xxx.vercel.app` 的地址。

---

## 🔗 第三步：更新 CORS 配置

1. 回到 [Render Dashboard](https://dashboard.render.com/)
2. 进入你的 Web Service
3. 点击 **Environment** → 编辑 `CORS_ALLOWED_ORIGINS`
4. 更新为：
   ```
   CORS_ALLOWED_ORIGINS=https://your-frontend.vercel.app
   ```
5. 保存并重新部署

---

## 📝 第四步：更新定时任务

部署完成后，更新 BTC 日报的 API 地址：

```bash
# 编辑 cron 任务，更新 API_URL 环境变量
openclaw cron list
openclaw cron update <job-id> --env API_URL=https://your-backend.onrender.com/api/blog
```

或者在 Render 上创建一个新的 cron job：

1. 在 Render Dashboard 点击 **New +** → **Cron Job**
2. 配置：
   - Name: `btc-daily-report`
   - Schedule: `0 9 * * *` (每天9点)
   - Command: `python3 btc_daily_script.py`
   - 添加环境变量 `API_URL=https://your-backend.onrender.com/api/blog`

---

## ✅ 验证部署

1. 访问你的 Vercel 前端地址
2. 测试发布文章功能
3. 检查 BTC 日报是否正确显示

---

## 🐛 常见问题

### CORS 错误
确保 `CORS_ALLOWED_ORIGINS` 包含你的 Vercel 域名。

### 数据库连接失败
检查 `DATABASE_URL` 是否正确设置。

### 前端无法连接后端
检查 `REACT_APP_API_URL` 是否以 `/api/blog/` 结尾。

### 静态文件 404
在 Render 的 Web Service 中运行：
```bash
python manage.py collectstatic --noinput
```

---

## 📁 已创建的文件

- `render.yaml` - Render 服务配置
- `vercel.json` - Vercel 配置
- `requirements-render.txt` - 生产依赖
- `frontend/.env.example` - 前端环境变量模板
- `frontend/src/config.js` - API 地址配置

---

## 🎉 完成！

部署完成后，你将拥有：
- 🌍 公网可访问的博客
- 🔄 自动 HTTPS
- 📊 免费的 PostgreSQL 数据库
- ⏰ 定时 BTC 日报（需要单独配置 cron）

访问你的博客：`https://your-frontend.vercel.app`
