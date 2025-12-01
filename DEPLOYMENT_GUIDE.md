# 部署指南：小米酱智能助手项目

本项目包含Python后端服务和前端页面，要实现完整的在线访问功能，需要选择合适的部署方案。以下是几种推荐的部署选项：

## 选项1：GitHub Pages (仅静态前端)

**优点**：免费、简单
**缺点**：不支持Python后端，无法使用聊天功能

**步骤**：
1. 将项目推送到GitHub仓库
2. 创建一个`gh-pages`分支，只包含static文件夹和HTML文件
3. 修改前端代码，移除对`/api/chat`接口的调用或改为模拟数据
4. 在GitHub仓库设置中启用GitHub Pages，选择gh-pages分支

## 选项2：Vercel/Netlify (仅静态前端)

**优点**：免费、自动部署、CDN加速
**缺点**：不支持Python后端，无法使用聊天功能

**步骤**：
1. 将项目推送到GitHub仓库
2. 注册Vercel或Netlify账号
3. 连接GitHub仓库
4. 配置部署设置，指向包含HTML文件的根目录
5. 部署完成后获取在线URL

## 选项3：Heroku (支持完整功能)

**优点**：支持Python后端，免费套餐可用
**缺点**：免费套餐有使用限制

**步骤**：
1. 创建`requirements.txt`文件，列出项目依赖
2. 创建`Procfile`文件，内容为：`web: python start_server.py`
3. 修改`start_server.py`，使用环境变量获取端口：`PORT = int(os.environ.get('PORT', 8005))`
4. 安装Heroku CLI
5. 登录Heroku：`heroku login`
6. 创建应用：`heroku create your-app-name`
7. 推送代码：`git push heroku master`
8. 访问应用：`heroku open`

## 选项4：Replit (简单易用)

**优点**：在线IDE，无需本地配置，支持Python
**缺点**：免费版有使用限制

**步骤**：
1. 注册Replit账号
2. 创建新的Python Repl
3. 上传项目文件
4. 修改`start_server.py`，设置端口为8080
5. 点击"Run"按钮启动服务
6. 获取生成的在线URL

## 选项5：阿里云ECS/腾讯云CVM (完全控制)

**优点**：完全控制环境，无使用限制
**缺点**：需要付费，配置复杂

**步骤**：
1. 购买云服务器
2. 安装Python环境
3. 上传项目文件
4. 安装依赖
5. 启动服务
6. 配置防火墙和域名解析

## 环境变量配置

部署时需要配置以下环境变量：
- `OPENAI_API_KEY`: OpenAI API密钥（如果使用OpenAI模式）
- `MODEL_NAME`: 模型名称，如`qwen/Qwen3-Next-80B-A3B-Instruct`
- `PORT`: 服务端口

## 推荐方案

对于这个项目，推荐使用**Replit**进行快速部署和演示，或使用**Heroku**获得更好的稳定性。如果需要长期稳定运行，建议选择云服务器方案。