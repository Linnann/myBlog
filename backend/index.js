const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// 加载环境变量
dotenv.config();

// 初始化Express应用
const app = express();

// 配置中间件
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 内存存储
const memoryStore = {
    blogs: [],
    projects: [],
    about: null,
    contact: null
};

// 博客路由
app.get('/api/blog', (req, res) => {
    res.json(memoryStore.blogs.sort((a, b) => new Date(b.date) - new Date(a.date)));
});

app.get('/api/blog/:id', (req, res) => {
    const blog = memoryStore.blogs.find(b => b.id === req.params.id);
    if (blog) {
        res.json(blog);
    } else {
        res.status(404).json({ message: '博客不存在' });
    }
});

app.post('/api/blog', (req, res) => {
    const blog = {
        id: Date.now().toString(),
        title: req.body.title,
        content: req.body.content,
        date: req.body.date || new Date().toISOString(),
        description: req.body.description
    };
    memoryStore.blogs.push(blog);
    res.status(201).json(blog);
});

app.put('/api/blog/:id', (req, res) => {
    const index = memoryStore.blogs.findIndex(b => b.id === req.params.id);
    if (index !== -1) {
        memoryStore.blogs[index] = {
            ...memoryStore.blogs[index],
            title: req.body.title || memoryStore.blogs[index].title,
            content: req.body.content || memoryStore.blogs[index].content,
            date: req.body.date || memoryStore.blogs[index].date,
            description: req.body.description || memoryStore.blogs[index].description
        };
        res.json(memoryStore.blogs[index]);
    } else {
        res.status(404).json({ message: '博客不存在' });
    }
});

app.delete('/api/blog/:id', (req, res) => {
    const index = memoryStore.blogs.findIndex(b => b.id === req.params.id);
    if (index !== -1) {
        memoryStore.blogs.splice(index, 1);
        res.json({ message: '博客已删除' });
    } else {
        res.status(404).json({ message: '博客不存在' });
    }
});

// 项目路由
app.get('/api/projects', (req, res) => {
    res.json(memoryStore.projects);
});

app.get('/api/projects/:id', (req, res) => {
    const project = memoryStore.projects.find(p => p.id === req.params.id);
    if (project) {
        res.json(project);
    } else {
        res.status(404).json({ message: '项目不存在' });
    }
});

app.post('/api/projects', (req, res) => {
    const project = {
        id: Date.now().toString(),
        title: req.body.title,
        description: req.body.description,
        link: req.body.link || '#'
    };
    memoryStore.projects.push(project);
    res.status(201).json(project);
});

app.put('/api/projects/:id', (req, res) => {
    const index = memoryStore.projects.findIndex(p => p.id === req.params.id);
    if (index !== -1) {
        memoryStore.projects[index] = {
            ...memoryStore.projects[index],
            title: req.body.title || memoryStore.projects[index].title,
            description: req.body.description || memoryStore.projects[index].description,
            link: req.body.link || memoryStore.projects[index].link
        };
        res.json(memoryStore.projects[index]);
    } else {
        res.status(404).json({ message: '项目不存在' });
    }
});

app.delete('/api/projects/:id', (req, res) => {
    const index = memoryStore.projects.findIndex(p => p.id === req.params.id);
    if (index !== -1) {
        memoryStore.projects.splice(index, 1);
        res.json({ message: '项目已删除' });
    } else {
        res.status(404).json({ message: '项目不存在' });
    }
});

// 关于路由
app.get('/api/about', (req, res) => {
    res.json(memoryStore.about || {
        title: '关于我',
        description: '记录从前端开发到AI Agent工程师的转型历程',
        sections: [
            {
                title: '个人背景',
                content: '大家好，我是六一，一名前端开发工程师，拥有多年的前端开发经验。我熟悉React、Vue等主流前端框架，擅长构建响应式、高性能的Web应用。近年来，随着AI技术的快速发展，我开始关注AI Agent领域，并逐渐转型为AI Agent工程师。'
            },
            {
                title: '转型历程',
                content: '我的转型之旅始于对AI技术的浓厚兴趣。最初，我只是在工作中尝试使用一些AI工具来提高开发效率，比如使用ChatGPT来生成代码、解决问题等。随着对AI技术的深入了解，我开始学习机器学习、深度学习等相关知识，并尝试开发一些简单的AI应用。'
            }
        ],
        skills: ['前端技术：HTML5、CSS3、JavaScript、React、Vue、TypeScript', 'AI技术：机器学习、深度学习、自然语言处理、OpenAI API', '其他技能：Node.js、Python、Git、Docker']
    });
});

app.post('/api/about', (req, res) => {
    memoryStore.about = req.body;
    res.json(memoryStore.about);
});

// 联系路由
app.get('/api/contact', (req, res) => {
    res.json(memoryStore.contact || {
        title: '联系我',
        description: '如果您有任何问题或合作意向，欢迎随时联系我',
        email: 'liuyi@example.com',
        github: 'github.com/liuyi',
        linkedin: 'linkedin.com/in/liuyi'
    });
});

app.post('/api/contact', (req, res) => {
    memoryStore.contact = req.body;
    res.json(memoryStore.contact);
});

// 健康检查
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
});

// 启动服务器
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`服务器运行在端口 ${PORT}`);
    console.log('使用内存存储模拟数据库操作');
});