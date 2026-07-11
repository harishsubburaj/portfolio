import { image } from 'framer-motion/client';
import { link } from 'fs';
import { Code, Database, Globe, Server, Terminal, Cpu, Award, Briefcase, GraduationCap } from 'lucide-react';
import { title } from 'process';
import {
  Server,
  Network,
  HardDrive,
  Database,
  Shield,
  GitBranch,
  Workflow,
  Monitor,
  Code2,
  Wrench,
} from "lucide-react";

export const skills = [
  {
    category: "Compute",
    icon: Server,
    items: [
      { name: "Amazon EC2" },
      { name: "Auto Scaling Groups" },
      { name: "Launch Templates" },
      { name: "Elastic Load Balancer (ALB)" },
      { name: "Amazon ECS" },
      { name: "AWS Lambda" },
    ],
  },

  {
    category: "Networking",
    icon: Network,
    items: [
      { name: "Amazon VPC" },
      { name: "Public & Private Subnets" },
      { name: "Internet Gateway" },
      { name: "NAT Gateway" },
      { name: "Route Tables" },
      { name: "Security Groups" },
      { name: "Network ACL" },
      { name: "Transit Gateway (Basic)" },
      { name: "Elastic IP" },
    ],
  },

  {
    category: "Storage",
    icon: HardDrive,
    items: [
      { name: "Amazon S3" },
      { name: "S3 Versioning" },
      { name: "Lifecycle Policies" },
      { name: "Static Website Hosting" },
      { name: "Amazon CloudFront" },
    ],
  },

  {
    category: "Database",
    icon: Database,
    items: [
      { name: "Amazon RDS" },
      { name: "MySQL" },
      { name: "SQL Server (Basic)" },
    ],
  },

  {
    category: "Security & Monitoring",
    icon: Shield,
    items: [
      { name: "IAM" },
      { name: "IAM Roles" },
      { name: "IAM Policies" },
      { name: "AWS Config" },
      { name: "AWS CloudTrail" },
      { name: "Amazon CloudWatch" },
      { name: "AWS Systems Manager" },
      { name: "AWS KMS (Basic)" },
    ],
  },

  {
    category: "DevOps",
    icon: GitBranch,
    items: [
      { name: "AWS CloudFormation" },
      { name: "Terraform" },
      { name: "Docker" },
      { name: "Amazon ECR" },
      { name: "Git" },
      { name: "GitHub" },
      { name: "CI/CD Pipelines" },
    ],
  },

  {
    category: "Integration",
    icon: Workflow,
    items: [
      { name: "Amazon SNS" },
      { name: "Amazon API Gateway" },
    ],
  },

  {
    category: "Operating Systems",
    icon: Monitor,
    items: [
      { name: "Linux (Ubuntu)" },
      { name: "Amazon Linux 2023" },
      { name: "Windows Server (Basic)" },
    ],
  },

  {
    category: "Programming Languages",
    icon: Code2,
    items: [
      { name: "Python" },
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "JavaScript" },
    ],
  },

  {
    category: "Other Tools",
    icon: Wrench,
    items: [
      { name: "Power BI" },
      { name: "Microsoft Excel" },
      { name: "VS Code" },
      { name: "Postman" },
    ],
  },
];
export const experience = [{
  id: 1,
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
  title: 'Soft Skill Development Program ',
  issuer: 'SGBS UNNATI Foundation',
  date: 'Nov 2025',
  image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVwkNYcn09k84yESspd7JUm1iuB9huG1pj2w&s',
  link: 'https://media.licdn.com/dms/image/v2/D562DAQHaPF77jPPtmQ/profile-treasury-image-shrink_800_800/B56Zqw4OB9G0AY-/0/1763904121626?e=1770120000&v=beta&t=2P1R7aIb7wqoJttsh58e3TdLsBMbtMINN1U0-ZgErU8'
}, {
  id: 2,
  title: 'Certificate Program in Product Management Batch 3',
  issuer: 'Hero Vired',
  date: 'Oct 2025',
  image: 'https://static.theprint.in/wp-content/uploads/2024/10/ANI-20241010112113.jpg?compress=true&quality=80&w=376&dpr=2.6',
  link: 'https://herovired.certificate.givemycertificate.com/c/90d1eab1-e338-4ca2-9e4e-e2c06a44ce99'
}, {
  id: 3,
  title: 'Industrial Visit in AI ',
  issuer: 'C-DAC, Bangalore',
  date: 'Oct 2025',
  image: 'https://www.careerpower.in/blog/wp-content/uploads/2025/04/02142712/CDAC-Project-Associate-and-Technician-Result-2025.webp',
  link: 'https://c-huk.cdacb.in/certgen/certificateIV.php?hash=MDQtMDh8SEFSSVNIUkFKLlM%3D'
},{
  id: 4,
  title: 'Generative AI Literacy',
  issuer: 'NASSCOM IT-ITeS SSC',
  date: 'Sep 2025',
  image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTedHd12ZAnWcJY3XuEro0gJlYZVj3onZRPSw&s',
  link: 'https://media.licdn.com/dms/image/v2/D5622AQGJ8vA-5KlcaQ/feedshare-shrink_800/B56Zk9JWAUG0Ak-/0/1757667486058?e=1770854400&v=beta&t=o-je8mKedvgYWAF3YKp9w90NA1U4gbadB-vNDuraq_E'
}, {
  id: 5,
  title: 'National Level Conference on Geo Political Impacts on Trade and Commerce (GOITC-2025)',
  issuer:'Sri Vijay Vidyalaya College of Arts & Science, Dharmapuri',
  date:'Aug_2025',
  image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTLTkYiCnwKsRAqZjsyNd8-SD_BCcB6s34Bw&s',
  link:'https://media.licdn.com/dms/image/v2/D5622AQHptTJHvCimRg/feedshare-shrink_800/B56Zj.jPeCHMAg-/0/1756617366309?e=1770854400&v=beta&t=78gU4Sf-A02fLfe57edabyFa9btkH3htwdXUPAni5tU'
}, {
  id: 6,
  title: 'Certificate for Internship - Java Full Stack Development',
  issuer: 'JSpiders, Bangalore',
  date: 'Jul 2025',
  image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpAxeT43Wz2KGh7U-tjLiGRnxvnb9Znyuhvg&s',
  link:'https://media.licdn.com/dms/image/v2/D5622AQE8vYaxY8QhbQ/feedshare-shrink_1280/B56Zd4QFprGoAo-/0/1750069181086?e=1770854400&v=beta&t=JizcngxAxB5vig4HZkpvUv-WdfHuZNhb2CeyhTk1SLE'
}, {
  id: 7,
  title: 'Certificate for Internship - Django Development',
  issuer: 'Alpha Fly, Theni',
  date: 'Jun 2025',
  image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOpvJFiOraYmS1NuPgwETYsTU9iUqDT9Q2Dg&s',
  link:'https://media.licdn.com/dms/image/v2/D5622AQGcIS2NCLrXYA/feedshare-shrink_2048_1536/B56ZUPiXghGsAs-/0/1739722424872?e=1770854400&v=beta&t=xW3sToIjca4EjF9JcQPYISh_zVCmh-afe5FmeNaqegc'
}, {
  id: 8,
  title: 'ChatGPT For Everyone',
  issuer: 'GUVI',
  date: 'Jun 2025',
  image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQC8nVV4IYdqKt0wYOCYsd1oJKQjGy8lSI1uw&s',
  link:'https://media.licdn.com/dms/image/v2/D5622AQE7Oc12xz2zlQ/feedshare-shrink_800/B56ZeDu1mIHEAo-/0/1750261808188?e=1770854400&v=beta&t=z3Nr3UE6l6POYyoRsPQ6fXP-j54nMweoR9yIhhFaCkM'
}, {
  id: 9,
  title: 'Certificate of publication - Machine Learning for Climate Data Analysis',
  issuer: 'DOI Foundation',
  date: 'Nov 2024',
  image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKs--YZHF9Qk_i404zAEV2bCCfaYhf0gG0zg&s', 
  link: 'https://doi.org/10.59544/oqxm6494/icrcct24p122'
},{
  id: 10,
  title:'Certificate of Appreciation in Infographics at PRADYUT PARVA 1 2K24',
  issuer:'Sri Sairam College of Engineering, Bangalore',
  date:'Oct_2024',
  image:'https://media.licdn.com/dms/image/v2/D5622AQF1X-IhE3Xo8w/feedshare-shrink_1280/feedshare-shrink_1280/0/1731036287319?e=1770854400&v=beta&t=DnNRQAGQodRKReAxZypcnl7UYgDFgIAawGZv0Cq5-io',
  link:'https://media.licdn.com/dms/image/v2/D5622AQHrkN7MltQ__A/feedshare-shrink_2048_1536/feedshare-shrink_2048_1536/0/1731036259629?e=1770854400&v=beta&t=K6i4MClQmsZhv2vjW_x4b-ZpYm0fZtxRMtEgAzZLM0g'
},{
  id: 11,
  title:'Time Management',
  issuer:'Infosys Springboard',
  date:'Mar 2024',
  image: 'https://www.infosys.com/content/dam/infosys-web/en/global-resource/18/springboard-logo.png',
  link: 'https://media.licdn.com/dms/image/v2/D5622AQGjAgVjo2oCzQ/feedshare-shrink_1280/feedshare-shrink_1280/0/1712637702184?e=1770854400&v=beta&t=XF3j2ogiTPzTWsjYGPTSe0o4-dIcwUDXVHq-8Jx9h5A'
},{
  id: 12,
  title:'Basic of Python',
  issuer:'Infosys Springboard',
  date:'Dec 2023',
  image: 'https://www.infosys.com/content/dam/infosys-web/en/global-resource/18/springboard-logo.png',
  link: 'https://media.licdn.com/dms/image/v2/D5622AQHu_6jS9oMAzg/feedshare-shrink_1280/feedshare-shrink_1280/0/1712637703438?e=1770854400&v=beta&t=VUE2Hb1KYlGpJbrWHhH1iNYRXIdf6MQapi5TC7h6OZ0'
}, {
  id: 13,
  title: 'The Fundamentals of Digital marketing',
  issuer: 'Google Digital Unlocked',
  date: 'May 2023',
  image: 'https://res.cloudinary.com/jerrick/image/upload/d_642250b563292b35f27461a7.png,f_jpg,fl_progressive,q_auto,w_1024/62f8fea3e0ecf6001d50ec33.jpg',
  link: 'https://media.licdn.com/dms/image/v2/D562DAQFksQ9N0daRAA/profile-treasury-image-shrink_800_800/B56Zqw0L_LJ8AY-/0/1763903064253?e=1770120000&v=beta&t=Ic3KtlsYJroGHDgmnzd7zozfgMJHF0ZTvkNxfqEBpOo'
}, {
  id: 14,
  title:'Leadership for Planning and Decision Making with Adolescents',
  issuer: 'UNICEF AGORA',
  date: 'Jun 2023',
  image: 'https://agora.unicef.org/pluginfile.php/1707302/course/overviewfiles/Cover%20image_UNICEF_provider.png',
  link:'https://media.licdn.com/dms/image/v2/D5622AQHxDBK3oZEtfg/feedshare-shrink_2048_1536/feedshare-shrink_2048_1536/0/1687143115347?e=1770854400&v=beta&t=C_F4cNSpsFbn_9aKza_p13U7w46MybpIiW3KuumTv1A'
}, {
  id: 15,
  title: 'Value added Course on Industrial Based Android Application Development with IOT',
  issuer: 'National Small Industries Corp (NSIC)',
  date: 'Feb 2023',
  image: 'https://5.imimg.com/data5/SELLER/Default/2022/10/RV/MY/FP/1365426/nsic-registration-service.png',
  link: 'https://media.licdn.com/dms/image/v2/D562DAQENdN2oFHQFOQ/profile-treasury-image-shrink_8192_8192/B56Zp5W9lVJ8Ag-/0/1762972666303?e=1770120000&v=beta&t=blNKdZGDLWDPfESEHQmG1lOeblogU4-NliVvtk967t4'
}, {
  id: 16,
  title: 'Certificate in C++ Programming under School University Industry Tie Up Scheme (SUITUS)',
  issuer: 'Bharathidasan University',
  date: 'Feb 2019',
  image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyUJa-QZ7DxxOztThvZkOYbYbD8_EelpKLfA&s',
  link: 'https://media.licdn.com/dms/image/v2/D562DAQEoTQvyqbR7Ew/profile-treasury-image-shrink_1280_1280/B56Zp7Hm4BJQAU-/0/1763002184606?e=1770120000&v=beta&t=YZWY6N4-9nAEOwLLPIWbYZpiwWmCG90NH6306snThp8'
}];
