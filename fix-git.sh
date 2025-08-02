#!/bin/bash

echo "🚀 开始修复GitHub上传问题..."

# 检查是否在正确的目录
if [ ! -f "package.json" ]; then
    echo "❌ 错误：请在项目根目录运行此脚本"
    exit 1
fi

# 备份当前代码
echo "📦 备份当前代码..."
cp -r . ../TravelAgent_backup_$(date +%Y%m%d_%H%M%S)

# 删除当前的Git仓库
echo "🗑️ 删除当前Git仓库..."
rm -rf .git

# 重新初始化Git
echo "🔄 重新初始化Git仓库..."
git init

# 添加.gitignore
echo "📝 添加.gitignore..."
git add .gitignore
git commit -m "Initial commit: Add .gitignore"

# 添加所有源代码文件
echo "📦 添加源代码文件..."
git add .

# 提交更改
echo "💾 提交更改..."
git commit -m "feat: Add EuroStay Travel Agent with Host Integration System

- Add Host detail pages with personal stories
- Integrate Host recommendations in itinerary pages  
- Create Host listing with filtering and search
- Implement matching score system
- Add responsive design for mobile optimization

Features:
- Local host integration for authentic travel experience
- Personalized matching system with visual scoring
- Responsive design optimized for mobile devices
- Real-time host recommendations and contact system"

# 连接到GitHub仓库
echo "🔗 连接到GitHub仓库..."
git remote add origin https://github.com/qinxinren1/EuroStay_TravelAgent.git

# 推送到GitHub
echo "🌐 推送到GitHub..."
git branch -M main
git push -u origin main

echo "✅ 修复完成！"
echo "📁 备份保存在: ../TravelAgent_backup_$(date +%Y%m%d_%H%M%S)" 