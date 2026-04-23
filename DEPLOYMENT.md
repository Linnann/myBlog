# 网站部署方案

本方案将指导您如何将个人网站部署到服务器上，让其他人也可以访问。

## 部署架构

- **前端**：静态网站，可部署到任何静态网站托管服务
- **后端**：Node.js应用，需要部署到支持Node.js的服务器

## 步骤1：准备服务器

### 前端部署选项

1. **GitHub Pages** (免费)
   - 适合个人网站，无需服务器
   - 支持自定义域名

2. **Vercel** (免费)
   - 适合静态网站和Serverless函数
   - 自动部署，支持自定义域名

3. **Netlify** (免费)
   - 适合静态网站
   - 自动部署，支持自定义域名

4. **传统Web服务器**
   - 如Nginx, Apache等
   - 需要自己管理服务器

### 后端部署选项

1. **Heroku** (免费)
   - 适合小型应用
   - 自动部署，支持Node.js

2. **Railway** (免费)
   - 适合小型应用
   - 自动部署，支持Node.js

3. **Vercel** (免费)
   - 支持Serverless函数
   - 自动部署

4. **传统VPS**
   - 如AWS EC2, DigitalOcean等
   - 需要自己管理服务器

## 步骤2：修改API地址配置

### 修改前端API地址

1. 打开 `js/script.js` 文件
2. 修改 `API_BASE_URL` 为后端服务器的实际地址

```javascript
// API基础URL
const API_BASE_URL = 'http://your-backend-server/api';
```

### 修改管理后台API地址

1. 打开 `admin/js/admin.js` 文件
2. 修改 `API_BASE_URL` 为后端服务器的实际地址

```javascript
// API基础URL
const API_BASE_URL = 'http://your-backend-server/api';
```

## 步骤3：部署前端

### GitHub Pages部署

1. 初始化Git仓库

```bash
cd /Users/wangyihao/Desktop/codes/vibe_test_1
git init
git add .
git commit -m "Initial commit"
```

2. 创建GitHub仓库并推送代码

```bash
git remote add origin https://github.com/your-username/your-repo.git
git push -u origin main
```

3. 在GitHub仓库设置中启用GitHub Pages
   - 选择 `main` 分支
   - 选择根目录
   - 点击保存

### Vercel部署

1. 访问 [Vercel](https://vercel.com/)
2. 登录并创建新项目
3. 选择GitHub仓库
4. 配置部署设置
   - 构建命令：`npm run build` (如果需要)
   - 输出目录：`/`
5. 点击部署

## 步骤4：部署后端

### Heroku部署

1. 安装Heroku CLI

```bash
# macOS
brew tap heroku/brew && brew install heroku

# 其他系统
# 参考 https://devcenter.heroku.com/articles/heroku-cli
```

2. 登录Heroku

```bash
heroku login
```

3. 初始化Heroku应用

```bash
cd /Users/wangyihao/Desktop/codes/vibe_test_1/backend
heroku create your-backend-app
```

4. 推送代码到Heroku

```bash
git init
git add .
git commit -m "Initial commit"
git push heroku main
```

5. 启动应用

```bash
heroku ps:scale web=1
```

### Railway部署

1. 访问 [Railway](https://railway.app/)
2. 登录并创建新项目
3. 选择GitHub仓库
4. 配置部署设置
   - 根目录：`backend`
   - 启动命令：`node index.js`
5. 点击部署

## 步骤5：配置域名（可选）

### 前端域名配置

1. 在域名注册商处购买域名
2. 配置DNS记录指向部署服务
   - GitHub Pages: 参考 [GitHub Pages文档](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)
   - Vercel: 参考 [Vercel文档](https://vercel.com/docs/concepts/projects/domains)

### 后端域名配置

1. 在部署服务中配置自定义域名
   - Heroku: 参考 [Heroku文档](https://devcenter.heroku.com/articles/custom-domains)
   - Railway: 参考 [Railway文档](https://docs.railway.app/deploy/exposing-your-app#custom-domains)

## 步骤6：测试部署

1. 访问前端网站，确保页面加载正常
2. 访问管理后台，确保可以登录和管理内容
3. 测试API接口，确保数据可以正常获取和修改

## 常见问题

### API跨域问题

如果遇到跨域问题，可以在后端添加CORS中间件：

```javascript
// 已在代码中添加
app.use(cors());
```

### 后端服务启动问题

- 确保端口配置正确
- 确保环境变量配置正确
- 检查服务器日志

### 前端API地址配置问题

- 确保API地址正确
- 确保后端服务正在运行
- 检查浏览器控制台错误信息

## 部署完成

部署完成后，您的个人网站将可以通过域名访问，其他用户也可以浏览您的网站和管理后台。