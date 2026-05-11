<div align="center">
  <h1>✂️ SortLink</h1>
  <p><strong>The Smartest Free URL Shortener — Built with Next.js 15 & MongoDB</strong></p>

  <p>
    <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js 15" /></a>
    <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19" /></a>
    <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind_CSS-v4-38BDF8?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS v4" /></a>
    <a href="https://www.mongodb.com/"><img src="https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" /></a>
    <a href="https://vercel.com/"><img src="https://img.shields.io/badge/Deployed_on-Vercel-black?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" /></a>
  </p>

  <p>
    <a href="#-demo">Live Demo</a> ·
    <a href="#-features">Features</a> ·
    <a href="#-tech-stack">Tech Stack</a> ·
    <a href="#-getting-started">Getting Started</a> ·
    <a href="#-api-reference">API Reference</a> ·
    <a href="#-contributing">Contributing</a>
  </p>
</div>

---

## 📖 About

**SortLink** is a modern, full-stack URL shortener that lets anyone shorten long, messy URLs into clean, shareable links in under a second — **no account required**. It supports custom slugs for branded links, persists your link history locally in the browser, and tracks click counts via MongoDB.

> Built as a full-stack project to demonstrate Next.js App Router, MongoDB integration, server-side API routes, and a premium responsive UI.

---

## 🌐 Demo

> 🔗 **Live:** [https://sort-link-five.vercel.app](https://sort-link-five.vercel.app)

---

## ✨ Features

| Feature | Description |
|---|---|
| ⚡ **Instant Shortening** | Shorten any URL in under a second via a Next.js API route |
| 🔗 **Custom Slugs** | Create branded links like `sortlink.com/your-name` |
| 📊 **Click Tracking** | Every redirect atomically increments a click counter in MongoDB |
| 💾 **Local History** | Your last 10 links are saved to `localStorage` — no login needed |
| 🛡️ **Collision Handling** | Race conditions handled with MongoDB unique indexes & retry logic |
| 🔄 **Duplicate Detection** | Re-shortening the same URL returns the existing link instantly |
| 📱 **Fully Responsive** | Pixel-perfect on mobile, tablet, and desktop |
| 🎨 **Premium UI** | Glassmorphism, gradient accents, micro-animations, and smooth hover effects |
| 🤖 **SEO Optimized** | Full Open Graph, Twitter Card, robots.txt, and sitemap.xml support |

---

## 🚀 Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) — App Router, Server Components, API Routes
- **UI Library:** [React 19](https://react.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Database:** [MongoDB Atlas](https://www.mongodb.com/atlas) via [Mongoose](https://mongoosejs.com/)
- **Fonts:** [Inter & Outfit](https://fonts.google.com/) via `next/font`
- **Deployment:** [Vercel](https://vercel.com/)

---

## 🗂️ Project Structure

```
sortlink/
├── app/
│   ├── [url]/
│   │   └── page.js          # Dynamic redirect route (slug → original URL)
│   ├── api/
│   │   └── generate/
│   │       └── route.js     # POST /api/generate — core shortening logic
│   ├── about/               # About page
│   ├── contact/             # Contact page
│   ├── generate/
│   │   └── page.js          # URL shortener UI with local history
│   ├── globals.css          # Global styles
│   ├── layout.js            # Root layout with metadata & Navbar
│   ├── robots.js            # robots.txt configuration
│   └── sitemap.js           # Dynamic sitemap
├── components/
│   └── Navbar.js            # Responsive navigation bar
├── lib/
│   ├── models/
│   │   └── Link.js          # Mongoose schema (url, customSlug, clicks)
│   └── mongodb.js           # Cached MongoDB connection helper
├── public/                  # Static assets (logo, favicon)
├── .env.local               # ⚠️ NOT committed — see Environment Variables
├── next.config.mjs
└── package.json
```

---

## 🛠️ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) **v18+**
- A [MongoDB Atlas](https://www.mongodb.com/atlas) cluster (free tier works great)
- [npm](https://www.npmjs.com/)

### 1. Clone the repository

```bash
git clone https://github.com/akashsingh062/Sort-Link.git
cd Sort-Link
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
# MongoDB connection string from MongoDB Atlas
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/?retryWrites=true&w=majority

# Base URL for generating short links (no trailing slash)
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

> ⚠️ **Never commit `.env.local` to version control.** It's already listed in `.gitignore`.

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The app is live!

---

## 📡 API Reference

### `POST /api/generate`

Shortens a URL and stores it in MongoDB.

**Request Body:**
```json
{
  "url": "https://your-very-long-url.com/some/deep/path",
  "customSlug": "my-brand"
}
```

| Field | Type | Required | Description |
|---|---|---|---|
| `url` | `string` | ✅ Yes | The original URL to shorten (must start with `http://` or `https://`) |
| `customSlug` | `string` | ❌ No | Custom alias (3–50 chars, alphanumeric & hyphens only). Auto-generated if omitted. |

**Responses:**

| Status | Meaning |
|---|---|
| `201 Created` | New short link created successfully |
| `200 OK` | URL already existed — returns the existing link |
| `400 Bad Request` | Missing or invalid URL / slug format |
| `409 Conflict` | Custom slug is already taken |
| `500 Internal Server Error` | Could not generate a unique slug or DB error |

**Success Response (201):**
```json
{
  "newLink": {
    "_id": "...",
    "url": "https://your-very-long-url.com/...",
    "customSlug": "my-brand",
    "clicks": 0,
    "createdAt": "2026-05-11T..."
  }
}
```

---

## 🗄️ Database Schema

**Collection: `links`**

```js
{
  url:        String,  // Original URL (indexed)
  customSlug: String,  // Unique short slug (unique index)
  clicks:     Number,  // Redirect count (default: 0)
  createdAt:  Date,    // Auto-managed by Mongoose timestamps
  updatedAt:  Date     // Auto-managed by Mongoose timestamps
}
```

---

## ☁️ Deployment (Vercel)

1. Push your code to a GitHub repository.
2. Go to [vercel.com](https://vercel.com), import your repository.
3. Add the following **Environment Variables** in the Vercel dashboard:
   - `MONGODB_URI` — your MongoDB Atlas connection string
   - `NEXT_PUBLIC_BASE_URL` — your production URL (e.g., `https://sort-link-five.vercel.app`)
4. Click **Deploy**. Done! 🎉

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. **Fork** the repository
2. **Create** your feature branch: `git checkout -b feature/amazing-feature`
3. **Commit** your changes: `git commit -m 'feat: add amazing feature'`
4. **Push** to the branch: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

Please make sure your code follows the existing code style and all changes are well-tested.

---

## 🐛 Known Issues / Roadmap

- [ ] QR code generation for each short link
- [ ] User authentication & personal dashboards
- [ ] Link expiration / password protection
- [ ] Detailed analytics (country, device, referrer)
- [ ] API rate limiting

---

## 📜 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Akash Singh**

- GitHub: [@akashsingh062](https://github.com/akashsingh062)
- LinkedIn: [linkedin.com/in/akashsingh062](https://linkedin.com/in/akashsingh062)

---

<div align="center">
  <p>If you found this project useful, please consider giving it a ⭐ on GitHub — it means a lot!</p>
</div>
