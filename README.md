# 🚀 Ravi Kant — Developer Portfolio

A full-stack portfolio website built with the **MERN stack** (MongoDB, Express, React, Node.js). Features a dynamic projects section powered by a REST API, clean dark UI, and seamless deployment.



---

## ✨ Features

- Responsive dark-themed UI
- Dynamic projects fetched from MongoDB via REST API
- Animated Hero section with profile photo
- Skills showcase in About section
- Add/Delete projects via API (no hardcoding)
- Fully deployed — frontend on Vercel, backend on Render

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Deployment | Vercel (frontend), Render (backend) |

---

## 📁 Project Structure

```
mern-portfolio/
├── client/                  # React frontend
│   └── src/
│       ├── components/
│       │   ├── Hero.jsx     # Landing section with photo
│       │   ├── About.jsx    # Skills and bio
│       │   └── Projects.jsx # Dynamic project cards
│       ├── App.js
│       └── index.js
│
└── server/                  # Express backend
    ├── models/
    │   └── Project.js       # MongoDB schema
    ├── routes/
    │   └── project.js       # API routes
    └── server.js            # Entry point
```

---

## 🚀 Getting Started Locally

### Prerequisites
- Node.js v18+
- MongoDB Atlas account (free tier)

### 1. Clone the repo
```bash
git clone https://github.com/RAVIKANT-X/mern-portfolio.git
cd mern-portfolio
```

### 2. Setup Backend
```bash
cd server
npm install
```

Create a `.env` file inside `server/`:
```
MONGO_URI=your_mongodb_atlas_connection_string
```

Start the server:
```bash
node server.js
```
Server runs on `http://localhost:5000`

### 3. Setup Frontend
```bash
cd ../client
npm install
npm start
```
App runs on `http://localhost:3000`

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/projects` | Get all projects |
| POST | `/api/projects` | Add a new project |
| DELETE | `/api/projects/:id` | Delete a project |

### Sample POST request body:
```json
{
  "title": "Project Name",
  "description": "What this project does",
  "tech": ["React", "Node.js", "MongoDB"],
  "github": "https://github.com/username/repo",
  "live": "https://yoursite.com"
}
```

---

## 🌐 Deployment

| Service | Purpose | URL |
|---|---|---|
| Vercel | Frontend hosting | [Live Site](https://your-vercel-url.vercel.app) |
| Render | Backend API | [API](https://your-render-url.onrender.com) |
| MongoDB Atlas | Cloud Database | AWS / Mumbai |

--

---

## 👨‍💻 Author

**Ravi Kant**
- GitHub: [@RAVIKANT-X](https://github.com/RAVIKANT-X)
- Location: Kanpur, UP

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
