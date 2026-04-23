// API基础URL
const API_BASE_URL = 'http://localhost:3001/api';

// 页面加载动画
window.addEventListener('load', function() {
    const loader = document.querySelector('.loader');
    if (loader) {
        setTimeout(function() {
            loader.classList.add('hidden');
        }, 1000);
    }
    
    // 初始化页面数据
    initPageData();
});

// 初始化页面数据
function initPageData() {
    const currentPage = window.location.pathname;
    
    if (currentPage === '/' || currentPage === '/index.html') {
        loadHomePageData();
    } else if (currentPage === '/blog.html') {
        loadBlogPageData();
    } else if (currentPage === '/projects.html') {
        loadProjectsPageData();
    } else if (currentPage === '/about.html') {
        loadAboutPageData();
    } else if (currentPage === '/contact.html') {
        loadContactPageData();
    }
}

// 通用API请求函数
async function fetchAPI(endpoint) {
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('API请求失败:', error);
        return null;
    }
}

// 加载首页数据
async function loadHomePageData() {
    // 加载博客数据
    const blogs = await fetchAPI('/blog');
    if (blogs && blogs.length > 0) {
        const featuredItems = document.querySelector('.featured-items');
        if (featuredItems) {
            featuredItems.innerHTML = '';
            blogs.slice(0, 3).forEach(blog => {
                const item = document.createElement('div');
                item.className = 'featured-item';
                item.innerHTML = `
                    <h3>${blog.title}</h3>
                    <p>${blog.description}</p>
                    <a href="blog.html">阅读更多</a>
                `;
                featuredItems.appendChild(item);
            });
        }
    }
    
    // 加载项目数据
    const projects = await fetchAPI('/projects');
    if (projects && projects.length > 0) {
        const projectItems = document.querySelector('.project-items');
        if (projectItems) {
            projectItems.innerHTML = '';
            projects.slice(0, 3).forEach(project => {
                const item = document.createElement('div');
                item.className = 'project-item';
                item.innerHTML = `
                    <h3>${project.title}</h3>
                    <p>${project.description}</p>
                    <a href="projects.html">查看详情</a>
                `;
                projectItems.appendChild(item);
            });
        }
    }
}

// 加载博客页面数据
async function loadBlogPageData() {
    const blogs = await fetchAPI('/blog');
    if (blogs && blogs.length > 0) {
        const blogPosts = document.querySelector('.blog-posts');
        if (blogPosts) {
            blogPosts.innerHTML = '';
            blogs.forEach(blog => {
                const post = document.createElement('div');
                post.className = 'blog-post';
                post.innerHTML = `
                    <h3>${blog.title}</h3>
                    <div class="date">${new Date(blog.date).toLocaleDateString()}</div>
                    <p>${blog.description}</p>
                    <a href="#" class="read-more">阅读更多</a>
                `;
                blogPosts.appendChild(post);
            });
        }
    }
}

// 加载项目页面数据
async function loadProjectsPageData() {
    const projects = await fetchAPI('/projects');
    if (projects && projects.length > 0) {
        const projectList = document.querySelector('.project-list');
        if (projectList) {
            projectList.innerHTML = '';
            projects.forEach(project => {
                const card = document.createElement('div');
                card.className = 'project-card';
                card.innerHTML = `
                    <h3>${project.title}</h3>
                    <p>${project.description}</p>
                    <a href="${project.link}">查看详情</a>
                `;
                projectList.appendChild(card);
            });
        }
    }
}

// 加载关于页面数据
async function loadAboutPageData() {
    const about = await fetchAPI('/about');
    if (about) {
        const sectionTitle = document.querySelector('.section-title h2');
        const sectionDesc = document.querySelector('.section-title p');
        const aboutContent = document.querySelector('.about-content');
        
        if (sectionTitle) sectionTitle.textContent = about.title;
        if (sectionDesc) sectionDesc.textContent = about.description;
        
        if (aboutContent) {
            aboutContent.innerHTML = '';
            about.sections.forEach(section => {
                const sectionDiv = document.createElement('div');
                sectionDiv.className = 'about-section';
                sectionDiv.innerHTML = `
                    <h3>${section.title}</h3>
                    <p>${section.content}</p>
                `;
                aboutContent.appendChild(sectionDiv);
            });
            
            // 添加技能部分
            if (about.skills && about.skills.length > 0) {
                const skillsSection = document.createElement('div');
                skillsSection.className = 'about-section';
                skillsSection.innerHTML = `
                    <h3>技能栈</h3>
                    <ul>
                        ${about.skills.map(skill => `<li>${skill}</li>`).join('')}
                    </ul>
                `;
                aboutContent.appendChild(skillsSection);
            }
        }
    }
}

// 加载联系页面数据
async function loadContactPageData() {
    const contact = await fetchAPI('/contact');
    if (contact) {
        const sectionTitle = document.querySelector('.section-title h2');
        const sectionDesc = document.querySelector('.section-title p');
        const contactInfo = document.querySelector('.contact-info');
        
        if (sectionTitle) sectionTitle.textContent = contact.title;
        if (sectionDesc) sectionDesc.textContent = contact.description;
        
        if (contactInfo) {
            contactInfo.innerHTML = `
                <h3>联系方式</h3>
                <p>邮箱：${contact.email}</p>
                <p>GitHub：${contact.github}</p>
                <p>LinkedIn：${contact.linkedin}</p>
            `;
        }
    }
}

// 导航栏滚动效果
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.backgroundColor = 'rgba(51, 51, 51, 0.9)';
    } else {
        header.style.backgroundColor = '#333';
    }
});

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// 项目卡片悬停效果
const projectCards = document.querySelectorAll('.project-card, .featured-item, .project-item');
projectCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px)';
    });
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// 联系表单提交
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.querySelector('input[name="name"]').value;
        const email = document.querySelector('input[name="email"]').value;
        const message = document.querySelector('textarea[name="message"]').value;
        
        if (name && email && message) {
            alert('表单提交成功！我们会尽快与您联系。');
            contactForm.reset();
        } else {
            alert('请填写所有必填字段。');
        }
    });
}

// 博客文章展开/收起
const blogPosts = document.querySelectorAll('.blog-post');
blogPosts.forEach(post => {
    const content = post.querySelector('p');
    const originalContent = content.textContent;
    const truncatedContent = originalContent.substring(0, 200) + '...';
    
    if (originalContent.length > 200) {
        content.textContent = truncatedContent;
        const readMore = document.createElement('a');
        readMore.href = '#';
        readMore.textContent = '阅读更多';
        readMore.className = 'read-more';
        post.appendChild(readMore);
        
        readMore.addEventListener('click', function(e) {
            e.preventDefault();
            if (content.textContent === truncatedContent) {
                content.textContent = originalContent;
                readMore.textContent = '收起';
            } else {
                content.textContent = truncatedContent;
                readMore.textContent = '阅读更多';
            }
        });
    }
});