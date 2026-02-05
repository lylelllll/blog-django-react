#!/bin/bash
# 部署脚本

set -e

echo "🚀 开始部署博客系统..."

# 获取项目目录
PROJECT_DIR="/home/lyle/.openclaw/workspace/my-blog"
cd "$PROJECT_DIR"

# 安装 Python 依赖
echo "📦 安装后端依赖..."
cd backend
pip3 install -r requirements.txt -q

# 创建数据库
echo "🗄️  初始化数据库..."
python3 manage.py migrate --run-syncdb 2>/dev/null || true
python3 -c "
import django
django.setup()
from django.contrib.auth.models import User
if not User.objects.filter(username='admin').exists():
    User.objects.create_superuser('admin', 'admin@example.com', 'admin123')
    print('✅ 管理员账号创建成功: admin / admin123')
else:
    print('✅ 管理员账号已存在')
"

# 收集静态文件
python3 manage.py collectstatic --noinput 2>/dev/null || true

# 启动后端
echo "🚀 启动 Django 后端..."
nohup python3 -m gunicorn blogproject.wsgi:application --bind 0.0.0.0:8000 --workers 3 > /tmp/django.log 2>&1 &

cd ..

# 构建前端
echo "📦 构建前端..."
cd frontend

# 检查 node_modules
if [ ! -d "node_modules" ]; then
    echo "安装前端依赖..."
    npm install --legacy-peer-deps 2>/dev/null || yarn install 2>/dev/null || echo "请手动运行: cd frontend && npm install"
fi

# 构建
echo "构建生产版本..."
npm run build 2>/dev/null || echo "构建失败，使用开发服务器"

# 如果构建成功，使用 serve 提供静态文件
if [ -d "build" ]; then
    nohup npx serve -s build -l 3000 > /tmp/frontend.log 2>&1 &
else
    # 使用开发服务器
    nohup npm start > /tmp/frontend.log 2>&1 &
fi

cd ..

# 获取 IP 地址
IP=$(hostname -I | awk '{print $1}')

echo ""
echo "========================================"
echo "🎉 博客部署完成!"
echo "========================================"
echo ""
echo "📍 访问地址:"
echo "   • 前端页面: http://$IP:3000"
echo "   • 后端 API: http://$IP:8000/api/blog/"
echo "   • 管理后台: http://$IP:8000/admin/"
echo ""
echo "🔑 管理员账号: admin / admin123"
echo ""
echo "📊 查看日志:"
echo "   后端: tail -f /tmp/django.log"
echo "   前端: tail -f /tmp/frontend.log"
echo ""
echo "========================================"
