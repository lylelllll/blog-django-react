#!/bin/bash
# 博客一键部署脚本
# 用法: ./deploy-to-github.sh

set -e

echo "🚀 博客部署脚本"
echo "================"
echo ""

# 颜色定义
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# GitHub 信息（请修改为你的账号）
GITHUB_USERNAME="1179454895"
GITHUB_EMAIL="1179454895@qq.com"
REPO_NAME="my-blog"

echo -e "${YELLOW}GitHub 账号: $GITHUB_USERNAME${NC}"
echo ""

# 检查 git
echo "📦 检查 Git..."
if ! command -v git &> /dev/null; then
    echo -e "${RED}❌ Git 未安装${NC}"
    exit 1
fi
echo -e "${GREEN}✅ Git 已安装${NC}"

# 配置 git
echo ""
echo "⚙️  配置 Git..."
git config user.email "$GITHUB_EMAIL"
git config user.name "$GITHUB_USERNAME"
echo -e "${GREEN}✅ Git 配置完成${NC}"

# 检查是否有未提交的更改
if [ -n "$(git status --porcelain)" ]; then
    echo ""
    echo "📤 提交更改..."
    git add .
    git commit -m "Update for deployment"
    echo -e "${GREEN}✅ 更改已提交${NC}"
fi

# 创建 GitHub 仓库并推送
echo ""
echo "📡 推送到 GitHub..."
echo ""

# 检查是否已有 remote
if git remote | grep -q "origin"; then
    git remote remove origin
fi

# 添加 remote
git remote add origin "https://github.com/$GITHUB_USERNAME/$REPO_NAME.git"

# 推送到 main 分支
git branch -M main

# 提示用户输入密码
echo -e "${YELLOW}正在推送到 GitHub...${NC}"
echo -e "${YELLOW}如果提示输入密码，请输入: 1179454895.ls${NC}"
echo ""

if git push -u origin main; then
    echo ""
    echo -e "${GREEN}✅ 代码已推送到 GitHub!${NC}"
    echo ""
    echo "📋 仓库地址: https://github.com/$GITHUB_USERNAME/$REPO_NAME"
    echo ""
else
    echo ""
    echo -e "${RED}❌ 推送失败${NC}"
    echo ""
    echo "可能原因:"
    echo "1. GitHub 仓库不存在"
    echo "2. 密码错误"
    echo "3. 网络问题"
    echo ""
    echo "请手动创建仓库后重试:"
    echo "1. 访问 https://github.com/new"
    echo "2. 仓库名: $REPO_NAME"
    echo "3. 选择 Public"
    echo "4. 点击 Create repository"
    echo "5. 然后重新运行此脚本"
    exit 1
fi

echo ""
echo "🎉 完成!"
echo "========"
echo ""
echo "接下来请在浏览器中完成部署:"
echo ""
echo "1️⃣  部署后端 (Render):"
echo "   访问: https://dashboard.render.com/"
echo "   - 创建 PostgreSQL 数据库 (Free)"
echo "   - 创建 Web Service，连接 $REPO_NAME 仓库"
echo "   - 设置环境变量 (见 DEPLOY-GUIDE.md)"
echo ""
echo "2️⃣  部署前端 (Vercel):"
echo "   访问: https://vercel.com"
echo "   - Import $REPO_NAME 仓库"
echo "   - Root Directory: frontend"
echo "   - 添加 REACT_APP_API_URL 环境变量"
echo ""
echo "📖 详细步骤: cat DEPLOY-GUIDE.md"
echo ""
