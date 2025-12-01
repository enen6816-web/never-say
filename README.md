# 小米酱智能助手项目

## 项目介绍
这是一个集成了智能助手功能的网页应用，基于Python实现，使用了Qwen3模型提供对话能力。

## 本地运行
1. 确保安装了Python 3.6+
2. 运行 `python start_server.py`
3. 访问 http://localhost:8005

## 功能特点
- 智能对话助手
- 弹幕显示
- 响应式设计

## GitHub仓库创建步骤
1. 登录您的GitHub账号
2. 点击右上角的'+'号，选择'New repository'
3. 输入仓库名称（如'modao-assistant'）
4. 选择仓库可见性（公开或私有）
5. 不要勾选'Initialize this repository with a README'选项
6. 点击'Create repository'按钮

## 推送代码到GitHub
创建仓库后，运行以下命令将代码推送：
```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin master
```

## 在线部署选项
- **GitHub Pages**: 仅支持静态网站，需要修改为纯前端实现
- **Vercel/Netlify**: 支持静态网站部署，适合前端部分
- **Heroku/AWS/阿里云**: 可部署完整的Python后端服务，支持API调用
- **Replit**: 简单易用的在线IDE，可以运行Python项目

## 部署注意事项
- 如需部署在线，需要修改API调用相关配置
- 对于需要后端服务的完整功能，建议使用支持Python的云服务