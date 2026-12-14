# ✨ ContentAI — AI Content Generation Platform

<p align="center">
  <strong>Create engaging content with the power of Artificial Intelligence.</strong>
</p>

<p align="center">
  A full-stack AI-powered content generation platform that helps users create blogs, YouTube descriptions, and social media captions with ease.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express.js-API-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express" />
  <img src="https://img.shields.io/badge/PostgreSQL-Database-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/Prisma-ORM-2D3748?style=for-the-badge&logo=prisma&logoColor=white" alt="Prisma" />
</p>

---

## 📌 Overview

**ContentAI** is a modern AI content generation web application designed to simplify content creation.

Users can register, log in securely, generate AI-written content based on their topics and custom instructions, and manage their previously generated content from a personalized dashboard.

The platform features a clean **Midnight Emerald** interface, secure authentication, and an organized content management experience.

## 🚀 Features

### 🔐 Authentication & Security
- User registration and login with email and password
- JWT-based authentication
- Secure HTTP-only authentication cookies
- Protected routes and API endpoints
- Password hashing
- User-specific content access

### 🤖 AI Content Generation
Generate high-quality content using Google Gemini AI.

| Content Type | Description |
|---|---|
| 📝 Blog Generator | Generate structured blog articles with headings, introductions, and conclusions |
| 🎥 YouTube Description | Create engaging video descriptions with keywords, CTAs, and hashtags |
| 📱 Social Media Caption | Generate attention-grabbing captions with emojis and hashtags |

Additional generation options:
- Topic-based content generation
- Optional keywords
- Custom instructions
- AI-generated content saved automatically

### 📊 Personalized Dashboard
- Welcome section with user information
- AI writing tool cards
- View previously generated content
- Search saved content
- Filter content by type
- Sort content by creation date
- Paginated content listing

### 📄 Content Management
- Preview generated content
- Copy content to clipboard
- Delete saved content with confirmation
- View content creation date and type
- Access only your own generated content

### 🎨 Modern UI/UX
- Midnight Emerald color theme
- Responsive layout for desktop, tablet, and mobile
- Clean dashboard design
- Reusable UI components
- Consistent styling with Tailwind CSS and shadcn/ui

---

## 🛠️ Tech Stack

### Frontend
- React
- Vite
- React Router DOM
- Axios
- Tailwind CSS
- shadcn/ui
- Lucide React

### Backend
- Node.js
- Express.js
- Prisma ORM
- PostgreSQL
- JSON Web Token (JWT)
- bcrypt
- Cookie Parser

### AI Integration
- Google Gemini AI
- LangChain Google integration

---

## 📂 Project Structure

```text
pern-stack-content-ai/
│
├── backend/
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   └── content.controller.js
│   │
│   ├── middlewares/
│   │   └── auth.middleware.js
│   │
│   ├── routes/
│   │   ├── auth.routes.js
│   │   └── content.routes.js
│   │
│   ├── lib/
│   │   └── config.js
│   │
│   ├── prisma/
│   │   └── schema.prisma
│   │
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   │
│   └── src/
│       ├── components/
│       │   ├── ui/
│       │   └── Navbar.jsx
│       │
│       ├── pages/
│       │   ├── Dashboard.jsx
│       │   ├── GenerateContent.jsx
│       │   ├── Login.jsx
│       │   └── Register.jsx
│       │
│       ├── services/
│       │   ├── auth.service.js
│       │   └── content.service.js
│       │
│       ├── api.js
│       ├── App.jsx
│       └── main.jsx
│
├── README.md
└── .gitignore
```

*Note: The structure above represents the main application files. Your actual folder structure may contain additional files.*

---

## ⚙️ Installation & Setup

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- npm
- PostgreSQL
- A Google Gemini API key

### 1. Clone the Repository

```bash
git clone https://github.com/yeasin-riyad/pern-stack-content-ai.git
cd pern-stack-content-ai
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` directory.

```env
PORT=5000

DATABASE_URL="postgresql://username:password@localhost:5432/contentai"

JWT_SECRET=your_jwt_secret

GOOGLE_API_KEY=your_google_gemini_api_key

FRONTEND_URL=http://localhost:5173
```

Replace the placeholder values with your actual credentials.

### 3. Setup PostgreSQL & Prisma

Run the Prisma migration:

```bash
npx prisma migrate dev --name init
```

Generate the Prisma Client:

```bash
npx prisma generate
```

### 4. Start the Backend Server

```bash
npm run dev
```

The backend should run at:

```text
http://localhost:5000
```

### 5. Setup Frontend

Open a new terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the `frontend` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

### 6. Start the Frontend

```bash
npm run dev
```

The frontend should run at:

```text
http://localhost:5173
```

---

## 🔌 API Endpoints

### Authentication

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/auth/register` | Register a new user | Public |
| POST | `/api/auth/login` | Log in a user | Public |
| GET | `/api/auth/me` | Get current authenticated user | Protected |
| POST | `/api/auth/logout` | Log out current user | Protected |

### Content Management

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/content/generate` | Generate AI content | Protected |
| GET | `/api/content/my-content` | Get user's generated content | Protected |
| DELETE | `/api/content/my-content/:id` | Delete generated content | Protected |

### Generate Content Request

Example request:

```json
{
  "topic": "The Future of Artificial Intelligence",
  "keywords": "AI, machine learning, technology",
  "instructions": "Write in a professional and engaging tone.",
  "type": "BLOG"
}
```

Supported content types:

```text
BLOG
YOUTUBE_DESCRIPTION
SOCIAL_CAPTION
```

---

## 🗄️ Database Models

### User

Stores registered user information.

| Field | Type | Description |
|---|---|---|
| id | String | Unique user identifier |
| email | String | User email address |
| name | String? | User name |
| password | String | Hashed password |
| createdAt | DateTime | Account creation date |
| updatedAt | DateTime | Last update date |

### GeneratedContent

Stores AI-generated content associated with users.

| Field | Type | Description |
|---|---|---|
| id | String | Unique content identifier |
| title | String | Content title |
| prompt | String | Original generation prompt |
| content | String | Generated content |
| type | ContentType | Content category |
| userId | String | Owner of the content |
| createdAt | DateTime | Creation date |
| updatedAt | DateTime | Last update date |

Each user can have multiple generated content records. Deleting a user also deletes their associated content.

---

## 🎨 UI Theme — Midnight Emerald

ContentAI uses a minimal and modern dark theme.

| Element | Color |
|---|---|
| Main Background | `#101916` |
| Card Surface | `#17221D` |
| Input Background | `#111B15` |
| Primary Accent | `#65A987` |
| Accent Hover | `#79B99A` |
| Secondary Text | `#899B8E` |
| Border | `#29382F` |

The design focuses on readability, simplicity, and a comfortable content creation experience.

---

## 🔒 Security Considerations

- Passwords are hashed before storage.
- Authentication uses JWT.
- JWT tokens are stored in HTTP-only cookies.
- Protected endpoints require valid authentication.
- Content queries are scoped to the authenticated user.
- Database credentials and API keys are stored in environment variables.
- Sensitive environment files should never be committed to Git.

---

## 🗺️ Future Improvements

- [ ] Markdown rendering for generated content
- [ ] Download generated content as PDF or TXT
- [ ] Edit previously generated content
- [ ] Regenerate content with improved prompts
- [ ] Advanced content analytics
- [ ] More AI content templates
- [ ] Dark/light theme switching
- [ ] Subscription plans and usage limits

---

## 🤝 Contributing

Contributions, suggestions, and feedback are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Push your branch.
5. Open a Pull Request.

---

## 👨‍💻 Author

**Your Name**

Full Stack Developer

- GitHub: [Your GitHub Profile](https://github.com/)
- LinkedIn: [Your LinkedIn Profile](https://linkedin.com/)

---

## 📄 License

This project is licensed under the MIT License.

---

<p align="center">
  <strong>Built with ❤️ using React, Node.js, PostgreSQL, Prisma, and Google Gemini AI.</strong>
</p>
