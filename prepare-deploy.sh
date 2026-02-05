#!/bin/bash
# 博客公网部署准备脚本

echo "🚀 博客公网部署准备"
echo "==================="
echo ""

# 检查 git
echo "📦 检查 Git..."
if ! command -v git &> /dev/null; then
    echo "❌ Git 未安装，请先安装 Git"
    exit 1
fi

# 检查是否在 git 仓库
if [ ! -d .git ]; then
    echo "⚠️  当前目录不是 Git 仓库"
    echo ""
    echo "请按以下步骤操作："
    echo "1. 在 GitHub 创建新仓库 (如: my-blog)"
    echo "2. 运行以下命令："
    echo ""
    echo "   git init"
    echo "   git add ."
    echo "   git commit -m 'Initial commit'"
    echo "   git branch -M main"
    echo "   git remote add origin https://github.com/YOUR_USERNAME/my-blog.git"
    echo "   git push -u origin main"
    echo ""
    exit 1
fi

echo "✅ Git 检查通过"
echo ""

# 创建 .env 文件
echo "📝 创建环境变量模板..."

if [ ! -f frontend/.env ]; then
    cp frontend/.env.example frontend/.env
    echo "✅ 已创建 frontend/.env"
    echo "⚠️  请编辑 frontend/.env，填入你的 Render 后端地址"
else
    echo "⚠️  frontend/.env 已存在"
fi

echo ""
echo "📋 部署检查清单："
echo "=================="
echo ""
echo "✅ 后端配置:"
echo "   - render.yaml (Render 服务配置)"
echo "   - requirements-render.txt (依赖)"
echo "   - blogproject/settings.py (已更新支持生产环境)"
echo ""
echo "✅ 前端配置:"
echo "   - vercel.json (Vercel 配置)"
echo "   - src/config.js (API 地址配置)"
echo "   - .env.example → .env (需要手动填写)"
echo ""
echo "✅ BTC日报脚本:"
echo "   - btc_daily_script.py (支持远程API)"
echo ""

echo "🚀 下一步操作："
echo "=============="
echo ""
echo "1. 确保代码已推送到 GitHub"
echo "   git add ."
echo "   git commit -m 'Prepare for deployment'"
echo "   git push"
echo ""
echo "2. 阅读详细部署指南:"
echo "   cat DEPLOY-GUIDE.md"
echo ""
echo "3. 按指南在 Render 和 Vercel 上创建服务"
echo ""
echo "📚 参考文档："
echo "   - DEPLOY-GUIDE.md - 完整部署指南"
echo "   - DEPLOY.md - 架构说明"
echo ""

echo "✨ 准备完成！"
