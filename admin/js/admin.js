// API基础URL
const API_BASE_URL = 'http://localhost:3001/api';

// 页面加载完成后执行
window.addEventListener('load', function() {
    // 初始化标签页
    initTabs();
    
    // 加载数据
    loadBlogs();
    loadProjects();
    loadAbout();
    loadContact();
    
    // 初始化表单事件
    initForms();
    
    // 初始化模态框
    initModals();
});

// 初始化标签页
function initTabs() {
    const navItems = document.querySelectorAll('.nav-item');
    const tabContents = document.querySelectorAll('.tab-content');
    
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // 移除所有活动状态
            navItems.forEach(nav => nav.classList.remove('active'));
            tabContents.forEach(tab => tab.classList.remove('active'));
            
            // 添加当前活动状态
            this.classList.add('active');
            const tabId = this.getAttribute('data-tab');
            document.getElementById(`${tabId}-tab`).classList.add('active');
        });
    });
}

// 通用API请求函数
async function fetchAPI(endpoint, method = 'GET', data = null) {
    try {
        const options = {
            method,
            headers: {
                'Content-Type': 'application/json'
            }
        };
        
        if (data) {
            options.body = JSON.stringify(data);
        }
        
        const response = await fetch(`${API_BASE_URL}${endpoint}`, options);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('API请求失败:', error);
        alert('操作失败，请重试');
        return null;
    }
}

// 加载博客数据
async function loadBlogs() {
    const blogs = await fetchAPI('/blog');
    if (blogs && blogs.length > 0) {
        const blogList = document.getElementById('blogList');
        if (blogList) {
            blogList.innerHTML = '';
            blogs.forEach(blog => {
                const item = document.createElement('div');
                item.className = 'blog-item';
                item.innerHTML = `
                    <h3>${blog.title}</h3>
                    <div class="date">${new Date(blog.date).toLocaleDateString()}</div>
                    <p>${blog.description}</p>
                    <div class="item-actions">
                        <a href="#" class="edit-btn" data-id="${blog.id}">编辑</a>
                        <a href="#" class="delete-btn" data-id="${blog.id}">删除</a>
                    </div>
                `;
                blogList.appendChild(item);
            });
            
            // 添加编辑和删除事件
            addBlogEventListeners();
        }
    }
}

// 添加博客事件监听器
function addBlogEventListeners() {
    // 编辑按钮事件
    document.querySelectorAll('.edit-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const id = this.getAttribute('data-id');
            editBlog(id);
        });
    });
    
    // 删除按钮事件
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const id = this.getAttribute('data-id');
            if (confirm('确定要删除这篇博客吗？')) {
                deleteBlog(id);
            }
        });
    });
}

// 编辑博客
async function editBlog(id) {
    const blog = await fetchAPI(`/blog/${id}`);
    if (blog) {
        const modal = document.getElementById('blogModal');
        const blogId = document.getElementById('blogId');
        const blogTitle = document.getElementById('blogTitle');
        const blogDescription = document.getElementById('blogDescription');
        const blogContent = document.getElementById('blogContent');
        const blogDate = document.getElementById('blogDate');
        
        blogId.value = blog.id;
        blogTitle.value = blog.title;
        blogDescription.value = blog.description;
        blogContent.value = blog.content;
        blogDate.value = new Date(blog.date).toISOString().split('T')[0];
        
        modal.style.display = 'block';
    }
}

// 删除博客
async function deleteBlog(id) {
    const result = await fetchAPI(`/blog/${id}`, 'DELETE');
    if (result) {
        loadBlogs();
        alert('删除成功');
    }
}

// 加载项目数据
async function loadProjects() {
    const projects = await fetchAPI('/projects');
    if (projects && projects.length > 0) {
        const projectList = document.getElementById('projectList');
        if (projectList) {
            projectList.innerHTML = '';
            projects.forEach(project => {
                const item = document.createElement('div');
                item.className = 'project-item';
                item.innerHTML = `
                    <h3>${project.title}</h3>
                    <p>${project.description}</p>
                    <div class="item-actions">
                        <a href="#" class="edit-btn" data-id="${project.id}">编辑</a>
                        <a href="#" class="delete-btn" data-id="${project.id}">删除</a>
                    </div>
                `;
                projectList.appendChild(item);
            });
            
            // 添加编辑和删除事件
            addProjectEventListeners();
        }
    }
}

// 添加项目事件监听器
function addProjectEventListeners() {
    // 编辑按钮事件
    document.querySelectorAll('.project-item .edit-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const id = this.getAttribute('data-id');
            editProject(id);
        });
    });
    
    // 删除按钮事件
    document.querySelectorAll('.project-item .delete-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const id = this.getAttribute('data-id');
            if (confirm('确定要删除这个项目吗？')) {
                deleteProject(id);
            }
        });
    });
}

// 编辑项目
async function editProject(id) {
    const project = await fetchAPI(`/projects/${id}`);
    if (project) {
        const modal = document.getElementById('projectModal');
        const projectId = document.getElementById('projectId');
        const projectTitle = document.getElementById('projectTitle');
        const projectDescription = document.getElementById('projectDescription');
        const projectLink = document.getElementById('projectLink');
        
        projectId.value = project.id;
        projectTitle.value = project.title;
        projectDescription.value = project.description;
        projectLink.value = project.link;
        
        modal.style.display = 'block';
    }
}

// 删除项目
async function deleteProject(id) {
    const result = await fetchAPI(`/projects/${id}`, 'DELETE');
    if (result) {
        loadProjects();
        alert('删除成功');
    }
}

// 加载关于信息
async function loadAbout() {
    const about = await fetchAPI('/about');
    if (about) {
        const aboutTitle = document.getElementById('aboutTitle');
        const aboutDescription = document.getElementById('aboutDescription');
        const aboutSkills = document.getElementById('aboutSkills');
        const sectionsContainer = document.getElementById('sectionsContainer');
        
        aboutTitle.value = about.title;
        aboutDescription.value = about.description;
        aboutSkills.value = about.skills.join('\n');
        
        // 清空sections容器
        sectionsContainer.innerHTML = '';
        
        // 添加sections
        about.sections.forEach(section => {
            const sectionItem = document.createElement('div');
            sectionItem.className = 'section-item';
            sectionItem.innerHTML = `
                <input type="text" class="section-title" value="${section.title}" placeholder="标题">
                <textarea class="section-content" placeholder="内容">${section.content}</textarea>
                <button type="button" class="remove-section-btn">删除</button>
            `;
            sectionsContainer.appendChild(sectionItem);
        });
        
        // 添加删除section事件
        addSectionEventListeners();
    }
}

// 加载联系信息
async function loadContact() {
    const contact = await fetchAPI('/contact');
    if (contact) {
        const contactTitle = document.getElementById('contactTitle');
        const contactDescription = document.getElementById('contactDescription');
        const contactEmail = document.getElementById('contactEmail');
        const contactGithub = document.getElementById('contactGithub');
        const contactLinkedin = document.getElementById('contactLinkedin');
        
        contactTitle.value = contact.title;
        contactDescription.value = contact.description;
        contactEmail.value = contact.email;
        contactGithub.value = contact.github;
        contactLinkedin.value = contact.linkedin;
    }
}

// 初始化表单事件
function initForms() {
    // 博客表单
    const blogForm = document.getElementById('blogForm');
    if (blogForm) {
        blogForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const id = document.getElementById('blogId').value;
            const title = document.getElementById('blogTitle').value;
            const description = document.getElementById('blogDescription').value;
            const content = document.getElementById('blogContent').value;
            const date = document.getElementById('blogDate').value;
            
            const blogData = {
                title,
                description,
                content,
                date
            };
            
            let result;
            if (id) {
                // 更新博客
                result = await fetchAPI(`/blog/${id}`, 'PUT', blogData);
            } else {
                // 创建博客
                result = await fetchAPI('/blog', 'POST', blogData);
            }
            
            if (result) {
                document.getElementById('blogModal').style.display = 'none';
                loadBlogs();
                alert('保存成功');
            }
        });
    }
    
    // 项目表单
    const projectForm = document.getElementById('projectForm');
    if (projectForm) {
        projectForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const id = document.getElementById('projectId').value;
            const title = document.getElementById('projectTitle').value;
            const description = document.getElementById('projectDescription').value;
            const link = document.getElementById('projectLink').value;
            
            const projectData = {
                title,
                description,
                link
            };
            
            let result;
            if (id) {
                // 更新项目
                result = await fetchAPI(`/projects/${id}`, 'PUT', projectData);
            } else {
                // 创建项目
                result = await fetchAPI('/projects', 'POST', projectData);
            }
            
            if (result) {
                document.getElementById('projectModal').style.display = 'none';
                loadProjects();
                alert('保存成功');
            }
        });
    }
    
    // 关于表单
    const aboutForm = document.getElementById('aboutForm');
    if (aboutForm) {
        aboutForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const title = document.getElementById('aboutTitle').value;
            const description = document.getElementById('aboutDescription').value;
            const skills = document.getElementById('aboutSkills').value.split('\n').filter(skill => skill.trim() !== '');
            
            // 获取sections
            const sections = [];
            document.querySelectorAll('.section-item').forEach(item => {
                const sectionTitle = item.querySelector('.section-title').value;
                const sectionContent = item.querySelector('.section-content').value;
                if (sectionTitle && sectionContent) {
                    sections.push({ title: sectionTitle, content: sectionContent });
                }
            });
            
            const aboutData = {
                title,
                description,
                sections,
                skills
            };
            
            const result = await fetchAPI('/about', 'POST', aboutData);
            if (result) {
                alert('保存成功');
            }
        });
    }
    
    // 联系表单
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const title = document.getElementById('contactTitle').value;
            const description = document.getElementById('contactDescription').value;
            const email = document.getElementById('contactEmail').value;
            const github = document.getElementById('contactGithub').value;
            const linkedin = document.getElementById('contactLinkedin').value;
            
            const contactData = {
                title,
                description,
                email,
                github,
                linkedin
            };
            
            const result = await fetchAPI('/contact', 'POST', contactData);
            if (result) {
                alert('保存成功');
            }
        });
    }
    
    // 添加section按钮
    const addSectionBtn = document.getElementById('addSectionBtn');
    if (addSectionBtn) {
        addSectionBtn.addEventListener('click', function() {
            const sectionsContainer = document.getElementById('sectionsContainer');
            const sectionItem = document.createElement('div');
            sectionItem.className = 'section-item';
            sectionItem.innerHTML = `
                <input type="text" class="section-title" placeholder="标题">
                <textarea class="section-content" placeholder="内容"></textarea>
                <button type="button" class="remove-section-btn">删除</button>
            `;
            sectionsContainer.appendChild(sectionItem);
            
            // 添加删除事件
            addSectionEventListeners();
        });
    }
    
    // 添加博客按钮
    const addBlogBtn = document.getElementById('addBlogBtn');
    if (addBlogBtn) {
        addBlogBtn.addEventListener('click', function() {
            document.getElementById('blogId').value = '';
            document.getElementById('blogTitle').value = '';
            document.getElementById('blogDescription').value = '';
            document.getElementById('blogContent').value = '';
            document.getElementById('blogDate').value = new Date().toISOString().split('T')[0];
            document.getElementById('blogModal').style.display = 'block';
        });
    }
    
    // 添加项目按钮
    const addProjectBtn = document.getElementById('addProjectBtn');
    if (addProjectBtn) {
        addProjectBtn.addEventListener('click', function() {
            document.getElementById('projectId').value = '';
            document.getElementById('projectTitle').value = '';
            document.getElementById('projectDescription').value = '';
            document.getElementById('projectLink').value = '';
            document.getElementById('projectModal').style.display = 'block';
        });
    }
}

// 添加section事件监听器
function addSectionEventListeners() {
    document.querySelectorAll('.remove-section-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            this.parentElement.remove();
        });
    });
}

// 初始化模态框
function initModals() {
    // 博客模态框
    const blogModal = document.getElementById('blogModal');
    if (blogModal) {
        const closeBtn = blogModal.querySelector('.close');
        closeBtn.addEventListener('click', function() {
            blogModal.style.display = 'none';
        });
    }
    
    // 项目模态框
    const projectModal = document.getElementById('projectModal');
    if (projectModal) {
        const closeBtn = projectModal.querySelector('.close');
        closeBtn.addEventListener('click', function() {
            projectModal.style.display = 'none';
        });
    }
    
    // 点击模态框外部关闭
    window.addEventListener('click', function(e) {
        if (e.target === document.getElementById('blogModal')) {
            document.getElementById('blogModal').style.display = 'none';
        }
        if (e.target === document.getElementById('projectModal')) {
            document.getElementById('projectModal').style.display = 'none';
        }
    });
}