<a id="top"></a>

<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=0:020617,50:164E63,100:06B6D4&height=130&section=header" alt="Portfolio header" />

<div align="center">

# Samal Kumar Choudhary

### Full-Stack Developer & Software Engineer

Building web applications, backend systems and AI-powered products.

<br>

[![Portfolio](https://img.shields.io/badge/Visit_Portfolio-0891B2?style=for-the-badge&logo=vercel&logoColor=white)](https://my-portfolio-website-chi-jet.vercel.app/)
[![Resume](https://img.shields.io/badge/View_Resume-0F766E?style=for-the-badge&logo=googledocs&logoColor=white)](./public/Samal-Kumar-Resume.pdf)
[![GitHub](https://img.shields.io/badge/GitHub-18181B?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Samal-kr-101)

<br>

![React](https://img.shields.io/badge/React-19-0891B2?style=flat-square&logo=react)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-EAB308?style=flat-square&logo=javascript&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-Custom-2563EB?style=flat-square)
![Deployment](https://img.shields.io/badge/Deployment-Vercel-171717?style=flat-square&logo=vercel)

<br>

[Overview](#overview) ·
[Features](#features) ·
[Projects](#projects) ·
[Technology](#technology) ·
[Setup](#setup) ·
[Contact](#contact)

</div>

---

<a id="overview"></a>

## 01 &nbsp; / &nbsp; Overview

Welcome to the source code of my personal developer portfolio.

I'm **Samal Kumar Choudhary**, a Full-Stack Developer and final-year Information Technology student from India.

My experience includes developing web applications, integrating REST APIs, implementing authentication and building features for real-world products.

This portfolio brings together my engineering experience, technical skills, selected projects and educational background.

> I enjoy building applications that connect thoughtful user interfaces with reliable backend systems.

---

<a id="features"></a>

## 02 &nbsp; / &nbsp; Portfolio Experience

### ✦ Interactive Interface

- Responsive page layouts
- Smooth scrolling with Lenis
- Section-based navigation
- Custom CSS styling
- Interactive project cards
- Scroll-to-top navigation

### ✦ Professional Profile

- Personal introduction
- Engineering experience
- Technical skills
- Education timeline
- Downloadable resume

### ✦ Project Showcase

- Application screenshots
- Technology tags
- Project descriptions
- Source code links
- Live application links

### ✦ Contact & Networking

- Direct email access
- LinkedIn integration
- GitHub profile access

---

<a id="projects"></a>

## 03 &nbsp; / &nbsp; Selected Projects

A collection of applications exploring full-stack development, artificial intelligence and business workflows.

### 01 — Stayo

**Full-Stack Hotel Booking Platform**

<img src="./public/projects/stayo.png" width="100%" alt="Stayo hotel booking application preview" />

A hotel booking application supporting property listings, user authentication and booking workflows.

**Engineering highlights**

- Property listing management
- Session-based authentication
- Booking workflows
- Cloud-based image uploads
- MVC architecture

`JavaScript` `Node.js` `Express.js` `MongoDB` `Cloudinary`

[![Live Demo](https://img.shields.io/badge/Live_Demo-0891B2?style=flat-square&logo=googlechrome&logoColor=white)](https://stayo-project.onrender.com/listings)
[![Source](https://img.shields.io/badge/Source_Code-18181B?style=flat-square&logo=github)](https://github.com/Samal-kr-101/Stayo-Project)

---

### 02 — Thumblify

**AI-Powered Thumbnail Generator**

<img src="./public/projects/thumblify.png" width="100%" alt="Thumblify AI thumbnail generator preview" />

An AI-integrated application that helps creators generate YouTube thumbnail concepts using natural language and customizable visual preferences.

**Engineering highlights**

- AI image generation
- Dynamic prompt composition
- Creative style customization
- User authentication
- Personal generation history

`React` `TypeScript` `Node.js` `Express.js` `MongoDB` `Generative AI`

[![Source](https://img.shields.io/badge/Source_Code-18181B?style=flat-square&logo=github)](https://github.com/Samal-kr-101/Thumblify-AI-Thumbnail-Generator)

---

### 03 — Smart CRM

**Customer Relationship Management Dashboard**

<img src="./public/projects/crm.png" width="100%" alt="Smart CRM dashboard preview" />

A business application for organizing customer information, tracking leads and monitoring sales activity.

**Engineering highlights**

- Customer relationship management
- Lead tracking
- Dashboard visualization
- Business analytics

`React` `Node.js` `Express.js` `MongoDB`

[![Source](https://img.shields.io/badge/Source_Code-18181B?style=flat-square&logo=github)](https://github.com/Samal-kr-101/smart-lead-dashboard)

---

<div align="center">

### Explore More Work

Discover my other full-stack applications, backend projects and experiments.

[![Repositories](https://img.shields.io/badge/View_All_Repositories-0891B2?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Samal-kr-101?tab=repositories)

</div>

---

<a id="technology"></a>

## 04 &nbsp; / &nbsp; Technology Stack

### Frontend

<p>
  <img src="https://skillicons.dev/icons?i=react,js,html,css&perline=4" alt="Frontend stack" />
</p>

| Technology | Purpose |
|---|---|
| React 19 | Component-based interface |
| JavaScript | Application logic |
| HTML5 | Page structure |
| CSS3 | Styling and responsive layouts |
| Lenis | Smooth scrolling |
| React Icons | Interface icons |

### Development & Deployment

<p>
  <img src="https://skillicons.dev/icons?i=git,github,vscode,npm,vercel&perline=5" alt="Development tools" />
</p>

- Git and GitHub
- Visual Studio Code
- npm
- React Scripts
- Vercel

---

## 05 &nbsp; / &nbsp; Component Architecture

The portfolio is organized into independent React components representing individual sections of the website.

```mermaid
flowchart TD
    A[Portfolio Application] --> B[Navigation]
    A --> C[Introduction]
    A --> D[Professional Profile]
    A --> E[Project Showcase]
    A --> F[Contact]

    B --> G[Navbar]
    B --> H[Scroll To Top]

    C --> I[Hero]
    C --> J[About]

    D --> K[Experience]
    D --> L[Skills]
    D --> M[Education]

    E --> N[Projects]
    F --> O[Contact & Footer]

    style A fill:#0891B2,color:#FFFFFF
    style C fill:#164E63,color:#FFFFFF
    style D fill:#1D4ED8,color:#FFFFFF
    style E fill:#047857,color:#FFFFFF
    style F fill:#7C3AED,color:#FFFFFF
```

---

## 06 &nbsp; / &nbsp; Project Structure

```text
My-Portfolio-Website/
│
├── public/
│   ├── projects/
│   │   ├── stayo.png
│   │   ├── thumblify.png
│   │   └── crm.png
│   │
│   ├── Samal-Kumar-Resume.pdf
│   └── index.html
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Experience.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Education.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   └── ScrollToTop.jsx
│   │
│   └── styles/
│
├── package.json
├── package-lock.json
└── README.md
```

---

<a id="setup"></a>

## 07 &nbsp; / &nbsp; Local Development

### Prerequisites

- Node.js
- npm
- Git

### Clone the repository

```bash
git clone https://github.com/Samal-kr-101/My-Portfolio-Website.git
```

### Navigate to the project

```bash
cd My-Portfolio-Website
```

### Install dependencies

```bash
npm ci
```

### Start the development server

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Create a production build

```bash
npm run build
```

The optimized production files are generated inside the `build` directory.

### Run tests

```bash
npm test
```

---

## 08 &nbsp; / &nbsp; Future Improvements

- [ ] Detailed engineering case studies
- [ ] Additional full-stack projects
- [ ] Project filtering by technology
- [ ] Accessibility improvements
- [ ] Image optimization
- [ ] SEO and metadata improvements
- [ ] Dark and light theme support
- [ ] Performance monitoring

---

<a id="contact"></a>

## 09 &nbsp; / &nbsp; Let's Connect

<div align="center">

### Samal Kumar Choudhary

**Full-Stack Developer · Software Engineer**

Raipur, Chhattisgarh, India

Open to full-time software engineering opportunities.

<br>

[![Portfolio](https://img.shields.io/badge/Portfolio-0891B2?style=for-the-badge&logo=vercel&logoColor=white)](https://my-portfolio-website-chi-jet.vercel.app/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/samal-kumar-dev/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Samal-kr-101)
[![Email](https://img.shields.io/badge/Email-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:samalkr7739@gmail.com)

<br>

---

**Thanks for exploring my work.**

<br>

[![Back to Top](https://img.shields.io/badge/↑_Back_to_Top-0891B2?style=for-the-badge)](#top)

</div>

<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=0:020617,50:164E63,100:06B6D4&height=100&section=footer" alt="Portfolio footer" />
