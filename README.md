# 💻 BB's Blog CLI (Frontend)

A minimal terminal-inspired blog interface built with React. Experience blogging like navigating a command-line interface.

🔗 **Live Demo:** [bb-cli-blog.netlify.app](https://bb-cli-blog.netlify.app/)

---

## ✨ Features

- **Terminal UI** - Green terminal aesthetic with monospace fonts
- **Blog Reading** - Clean, distraction-free reading experience
- **Pagination** - Navigate through posts (5 per page)
- **Search** - Real-time search across all blog posts
- **Admin Panel** - Create, edit, and delete posts
- **Responsive** - Works perfectly on mobile and desktop
- **About Page** - Terminal-style profile with typing animation

---

## 🛠 Tech Stack

- **React** - UI library
- **Vite** - Build tool
- **React Router** - Client-side routing
- **CSS** - Custom terminal theme
- **JetBrains Mono** - Monospace font

---

## 📂 Project Structure

```
blog-frontend/
├── src/
│   ├── components/
│   │   ├── BlogCard.jsx       # Blog post card component
│   │   └── Navbar.jsx         # Navigation bar
│   ├── pages/
│   │   ├── BlogList.jsx       # Home page with blog list
│   │   ├── BlogDetail.jsx     # Individual blog post
│   │   ├── About.jsx          # About page
│   │   ├── Admin.jsx          # Admin dashboard
│   │   └── AdminLogin.jsx     # Admin authentication
│   ├── styles/
│   │   └── global.css         # Terminal styles
│   ├── App.jsx                # Main app component
│   ├── main.jsx               # Entry point
│   └── index.css              # Base styles
├── public/
│   └── _redirects             # SPA routing for Netlify
└── .env                       # Environment variables
```

---

## 🎨 Design Philosophy

- **Minimal** - No distractions, just content
- **Terminal-inspired** - Feels like using a CLI
- **Fast** - Optimized for quick loading
- **Accessible** - Clean typography and contrast

---

## 🌐 Pages

- **/** - Blog list with search and pagination
- **/blogs/:id** - Individual blog post
- **/about** - About me with typing animation
- **/admin-login** - Admin authentication
- **/admin** - Create/edit/delete posts (protected)

---

## ⚙️ Environment Variables

Create a `.env` file:

```env
VITE_API_URL=https://your-backend-url.onrender.com
```

---

## ▶️ Run Locally

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Open `http://localhost:5173`

---

## 🏗 Build for Production

```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

---

## 🔐 Admin Access

- Admin login validates password through backend
- Session stored in `sessionStorage` (cleared on tab close)
- All admin routes protected with authentication
- Clean terminal-style UI for managing posts

---

## 📱 Mobile Responsive

- Word-break on long URLs and filenames
- Flexible layouts for all screen sizes
- Touch-friendly buttons and links
- Optimized for iPhone and Android

---

## 📌 Author

**Baibhav Baidya**  
B.Tech CSE, 3rd Year  
Building products that solve real problems

---

## 🚀 Deployment

Deployed on **Netlify** with automatic HTTPS and CI/CD from GitHub.

**Live URL:** [bb-cli-blog.netlify.app](https://bb-cli-blog.netlify.app/)

