import { Code, Database, Globe, Server, Terminal, Cpu, Award, Briefcase, GraduationCap } from 'lucide-react';
export const skills = [{
  category: 'Languages',
  icon: Terminal,
  items: [{
    name: 'Python',
    level: 85
  }, {
    name: 'Java',
    level: 85
  }, {
    name: 'JavaScript/TypeScript',
    level: 80
  }, {
    name: 'HTML5/CSS3',
    level: 95
  }]
}, {
  category: 'Frontend',
  icon: Globe,
  items: [{
    name: 'HTML/CSS',
    level: 90
  }, {
    name: 'React.js',
    level: 80
  }, {
    name: 'Tailwind CSS',
    level: 85
  }, {
    name: 'BootStrap CSS',
    level: 85
  }]
}, {
  category: 'Backend & AI',
  icon: Server,
  items: [{
    name: 'Django',
    level: 90
  }, {
    name: 'Spring Boot/ Spring MVC',
    level: 85
  }, {
    name: 'JWT Authentication',
    level: 70
  }, {
    name: 'REST API',
    level: 85
  }]
}, {
  category: 'Databases',
  icon: Database,
  items: [{
    name: 'MySQL',
    level: 85
  }, {
    name: 'SQLite',
    level: 80
  }, {
    name: 'Oracle SQL',
    level: 75
  }, {
    name: 'PostgreSQL',
    level: 50
  }]
}, {
  category: 'Machine Learning & AI',
  icon: Award,
  items: [{
    name: 'Open API/ GPT-5 Integration',
    level: 70
  }, {
    name: 'Pandas/Numpy',
    level: 90
  }, {
    name: 'TensorFlow/PyTorch',
    level: 65
  }, {
    name: 'Scikit-learn/Matplotlib',
    level: 80
  }]
}, {
  category: 'DevOps & Tools',
  icon: Cpu,
  items: [{
    name: 'Git/GitHub',
    level: 92
  }, {
    name: 'Docker',
    level: 65
  }, {
    name: 'AWS',
    level: 50
  }, {
    name: 'CI/CD',
    level: 48
  }]
}];
export const experience = [{
  id: 1,
  role: 'Intern Backend Developer',
  company: 'JSpiders',
  period: 'June 2025 - July 2025',
  description: 'Building backend applications using Spring Boot, integrating databases with MySQL and Oracle SQL, and collaborating with frontend teams to deliver efficient, user-focused solutions. Trained in Java backend development with practical exposure to real-world projects.',
  technologies: ['Java', 'Spring Boot', 'MySQL', 'Model-View-Controller (MVC)', 'RESTful APIs'],
  achievements: ['Developed a to-do list application utilizing Spring Boot for backend functionality.', 'Collaborated closely with frontend developers to ensure seamless integration and user experience.', 'Managed database interactions using MySQL and Oracle SQL to store and retrieve user data efficiently.','Gained hands-on experience in Java development within a dynamic training environment at JSpiders.']
}, {
  id: 2,
  role: 'Intern Backend Developer',
  company: 'Alpha Fly Computer Education',
  period: 'January 2025 - February 2025',
  description: 'Building backend-driven web applications using Python and Django. Skilled in MySQL integration, REST APIs, and writing clean, scalable code following MVT architecture.',
  technologies: ['Django', 'REST Framework', 'Python', 'MySQL', 'HTML/CSS'],
  achievements: ['Developed a dynamic wallpaper application using Python and Django, focusing on enhanced user experience and robust functionality.', 'Integrated MySQL database connectivity to ensure efficient data storage, management, and fast retrieval.', 'Actively engaged in continuous learning of emerging technologies to improve development practices, application performance, and scalability.']
},];
export const projects = [{
  id: 1,
  title: 'Gallarity - Wallpaper Application',
  description: 'Gallarity is a Django-based web application designed to create, manage, and display image galleries in a clean and structured way. The project follows Django’s MVT architecture and is suitable for learning, academic projects, and small production use cases.',
  image: '/Gallarity.png',
  tags: ['Python', 'Django', 'HTML5', 'CSS3', 'JavaScript', 'SQLite', 'Git & GitHub'],
  category: 'Web Development',
  githubUrl: 'https://github.com/harishsubburaj/Gallarity',
  featured: true
}, {
  id: 2,
  title: 'Agricultural Commodity Prices Forecasting using ARIMA & SARIMA',
  description: 'Agricultural commodity prices are influenced by seasonality, demand, and market dynamics. Forecasting these prices helps farmers, traders, and policymakers make informed decisions. This project integrates ARIMA and SARIMA forecasting models into a Django web application for interactive analysis.',
  image: '/Agricultural.png',
  tags: ['Python', 'Django', 'Pandas', 'NumPy', 'Matplotlib', 'Statsmodels', 'Seaborn', 'ARIMA', 'SARIMA', 'SQLite', 'Git & GitHub'],
  category: 'Data Analytics',
  githubUrl: 'https://github.com/harishsubburaj/agricultural-commodity-prices-forecasting-using-ARIMA-SARIMA',
  featured: true
}, {
  id: 3,
  title: 'E-Commerce Frontend',
  description: 'E-commerce frontend development involves creating responsive and user-friendly interfaces for online shopping platforms. This project focuses on building a modern, interactive frontend using React and Tailwind CSS, integrating with backend services for product listings, cart functionality, and user authentication.',
  image: '/Tech-Store.png',
  tags: ['React', 'Tailwind CSS', 'JavaScript', 'Git & GitHub'],
  category: 'Web Development',
  githubUrl: 'https://github.com/harishsubburaj/Tech-Store',
  featured: true
}, ];

export const certifications = [{
  id: 1,
  title: 'AWS Certified Solutions Architect',
  issuer: 'Amazon Web Services',
  date: '2023',
  image: 'https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?q=80&w=2070&auto=format&fit=crop'
}, {
  id: 2,
  title: 'Google Professional Machine Learning Engineer',
  issuer: 'Google Cloud',
  date: '2022',
  image: 'https://images.unsplash.com/photo-1596496050844-461ac73fd7b4?q=80&w=2070&auto=format&fit=crop'
}, {
  id: 3,
  title: 'Meta Front-End Developer Professional Certificate',
  issuer: 'Meta',
  date: '2021',
  image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2070&auto=format&fit=crop'
}];
