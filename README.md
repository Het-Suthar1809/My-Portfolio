# 🚀 Professional Portfolio Website

A stunning, fully responsive portfolio website built with **Node.js**, **Express**, and **EJS** — featuring a dark navy theme, animated mesh background, glassmorphism cards, and smooth scroll animations.

---

## 📁 Project Structure

```
portfolio/
├── server.js              ← All your data + Express routes
├── package.json
├── views/
│   └── index.ejs          ← HTML template
├── public/
│   ├── css/
│   │   └── style.css      ← All styles & animations
│   ├── js/
│   │   └── main.js        ← Canvas mesh, scroll effects, typed text
│   └── images/            ← Add YOUR photos here (see below)
└── README.md
```

---

## ⚡ Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Start the server
```bash
npm start
```

### 3. Open in browser
```
http://localhost:3000
```

---

## ✏️ How to Customize

All your personal data lives in **`server.js`** — just edit the `portfolioData` object:

### Personal Info
```js
personal: {
  name: "Your Full Name",
  title: "Your Job Title",
  email: "your@email.com",
  phone: "+91 00000 00000",
  location: "City, State, India",
  linkedin: "https://linkedin.com/in/yourprofile",
  github:   "https://github.com/yourusername",
}
```

### Adding Projects
```js
projects: [
  {
    title: "Project Name",
    description: "What you built and why it matters",
    tech: ["React", "Node.js", "MongoDB"],
    github: "https://github.com/you/project",
    live: "https://yourproject.com",
    image: "/images/project1.jpg",
    featured: true   // ← shows in big card layout
  }
]
```

### Adding Internships
```js
internships: [
  {
    role: "Software Engineer Intern",
    company: "Company Name",
    period: "Jun 2024 – Aug 2024",
    type: "Remote",
    description: "What you did...",
    achievements: ["Built X", "Improved Y by Z%"],
    tech: ["React", "Python"],
    logo: "/images/company1.png"
  }
]
```

---

## 🖼️ Adding Your Photos

Place these files in the `public/images/` folder:

| File | Description | Size |
|------|-------------|------|
| `profile.jpg` | Your profile photo | 400×400px |
| `project1.jpg` | AgileForge screenshot | 800×500px |
| `project2.jpg` | E-Commerce screenshot | 800×500px |
| `project3.jpg` | AI Chat screenshot | 800×500px |
| `company1.png` | Company logo 1 | 200×200px |
| `company2.png` | Company logo 2 | 200×200px |
| `company3.png` | Company logo 3 | 200×200px |
| `resume.pdf` | Your resume | Any size |

---

## 🎨 Changing Colors

Open `public/css/style.css` and edit the CSS variables at the top:

```css
:root {
  --bg-primary:   #0A0F1E;   /* Main dark background */
  --cobalt:       #2D6BE4;   /* Primary accent (blue) */
  --cobalt-light: #4A85F6;   /* Lighter blue */
  --gold:         #F5A623;   /* Gold accent (company names, grades) */
  --white:        #F8F9FF;   /* Text headings */
  --grey-100:     #C8D0E0;   /* Body text */
}
```

---

## 🌐 Deploying Online (Free Options)

### Render.com (Recommended)
1. Push to GitHub
2. Go to [render.com](https://render.com) → New → Web Service
3. Connect your repo
4. Start command: `npm start`
5. Done — free HTTPS URL!

### Railway.app
1. Install Railway CLI: `npm install -g @railway/cli`
2. `railway login` → `railway init` → `railway up`

### Heroku
1. `heroku create your-portfolio`
2. `git push heroku main`

---

## ✨ Features

- 🎨 **Animated mesh canvas** — interactive particle network in hero
- 🌓 **Dark professional theme** — Navy + Cobalt + Gold palette
- 📱 **Fully responsive** — mobile, tablet, desktop
- ✍️ **Typed text effect** — rotating job titles in hero
- 📊 **Animated skill bars** — triggered on scroll
- 🃏 **Glassmorphism cards** — for projects, experience, education
- ⚡ **Smooth scroll reveals** — elements animate in as you scroll
- 📬 **Contact form** — ready to connect to any email service
- 🔗 **Active nav highlighting** — tracks your scroll position
- 🖱️ **Cursor glow effect** — subtle blue glow follows cursor

---

## 📧 Connect Contact Form to Email (Optional)

Install nodemailer:
```bash
npm install nodemailer
```

Then in `server.js` add a POST route:
```js
const nodemailer = require('nodemailer');
app.use(express.json());

app.post('/contact', async (req, res) => {
  const { name, email, subject, message } = req.body;
  // configure your SMTP and send email
});
```

---

Built with ❤️ | Node.js + Express + EJS
