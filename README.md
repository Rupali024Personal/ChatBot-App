# 🤖 AI ChatBot Application

An intelligent AI-powered chatbot built using the MERN stack (**MongoDB, Express.js, React.js, Node.js**) and powered by **Google Gemini AI**. The application provides secure user authentication, persistent chat history, and real-time AI-generated responses through a clean and responsive user interface.

---

## 🚀 Features

- AI-powered conversations using **Google Gemini AI**
- Secure user authentication with **JWT Tokens**
- Cookie-based session management and authorization
- User registration and login system
- Persistent chat history stored in MongoDB
- Responsive and modern user interface
- Markdown and code block rendering for AI responses
- Copy-to-clipboard functionality for generated responses
- Protected routes for authenticated users
- Chat history management and conversation deletion

---

## 🛠️ Tech Stack

### Frontend

- React.js
- TypeScript
- Vite
- Material UI (MUI)
- Axios
- React Router

### Backend

- Node.js
- Express.js
- TypeScript
- JWT Authentication
- Cookie Parser
- bcrypt

### Database

- MongoDB
- Mongoose

### AI Integration

- Google Gemini AI

---

## 🔐 Authentication Flow

1. User signs up or logs in.
2. Backend validates credentials.
3. JWT token is generated upon successful authentication.
4. Token is stored securely in an HTTP-only cookie.
5. Protected routes verify the token before granting access.
6. Users can securely access chat functionality and manage conversations.

---

## 🛡️ Backend Validation & Security

The backend uses **Express Validator** to validate incoming requests before they reach the application logic. This provides several benefits:

- Prevents invalid or malformed data from entering the system.
- Reduces the risk of unexpected runtime errors.
- Improves API reliability and consistency.
- Provides clear validation error messages to users.
- Adds an extra layer of security against malicious input.

Common validations include:

- Name length and format checks
- Email format validation
- Password strength requirements
- Required field verification
- Request body sanitization

Combined with **JWT authentication**, **HTTP-only cookies**, and **bcrypt password hashing**, the application ensures secure user authentication and authorization.

---

## 📝 Advanced Response Rendering

The chatbot frontend includes a custom response rendering system that enhances the readability of AI-generated content.

### Markdown Support

AI responses are processed and rendered with support for:

- Headings (`#`, `##`, `###`)
- Bold text (`**text**`)
- Inline code (`code`)
- Ordered lists
- Unordered lists
- Paragraph formatting

This allows responses to appear clean and structured instead of plain text.

### Code Block Detection

The application automatically detects fenced code blocks using triple backticks:

````text
```language
your code here
````

Detected code blocks are rendered separately from normal text and displayed with:

- Syntax highlighting
- Language detection
- Styled code containers
- Improved readability for programming responses

### Syntax Highlighting

The project uses:

- `react-syntax-highlighter`
- `Prism`
- `coldarkDark` theme

to provide professional code formatting for multiple programming languages including:

- JavaScript
- TypeScript
- Python
- Java
- C++
- HTML
- CSS
- JSON
- SQL
- Bash

### Copy to Clipboard

Each AI response includes a copy-to-clipboard feature, allowing users to quickly copy generated content, code snippets, or explanations with a single click.

### Benefits

These rendering enhancements provide:

- Better developer experience
- Improved readability of AI responses
- Clear separation between text and code
- Professional presentation of programming solutions
- Easier reuse of generated code snippets

---

## 📂 Project Structure

```text
frontend/
├── src/
├── public/
└── package.json

backend/
├── src/
│   ├── controllers/
│   ├── routes/
│   ├── models/
│   ├── utils/
│   └── index.ts
├── package.json
└── tsconfig.json
```

---

## ⚙️ Environment Variables

### Backend

Create a `.env` file inside the backend directory:

```env
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
COOKIE_SECRET=your_cookie_secret
GEMINI_API_KEY=your_gemini_api_key
PORT=5000
```

### Frontend

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://localhost:5000/api/v1
```

---

## 📦 Installation

### Clone the Repository

```bash
git clone <repository-url>
cd project-folder
```

### Install Backend Dependencies

```bash
cd backend
npm install
```

### Install Frontend Dependencies

```bash
cd frontend
npm install
```

---

## ▶️ Running the Application

### Start Backend

```bash
npm run dev
```

### Start Frontend

```bash
npm run dev
```

The frontend will typically run on:

```text
http://localhost:5173
```

The backend will typically run on:

```text
http://localhost:5000
```

---

## 🌐 Deployment

### Frontend

- Vercel

### Backend

- Render

### Database

- MongoDB Atlas

---

## 📸 Application Highlights

- Secure Authentication
- AI-Powered Conversations
- Persistent Chat History
- Responsive UI
- Markdown & Code Rendering
- Modern Design System

---
### Application Url
https://chat-bot-app-five.vercel.app/chat

## 🚀 Future Enhancements

The following features are planned for future releases:

### 🤖 AI Improvements

- Support for multiple AI models (Gemini, GPT, Claude, etc.)
- Model selection directly from the chat interface
- Streaming AI responses for a more real-time experience
- Context-aware conversations with improved memory management
- AI-generated conversation summaries

### 💬 Chat Enhancements

- Chat categorization and folders
- Search within conversation history
- Pin important conversations
- Export chats as PDF or Markdown
- Share conversations using secure links

### 📎 Rich Content Support

- File uploads and document analysis
- Image understanding and image-based conversations
- Drag-and-drop attachments
- Support for PDFs, Word documents, and spreadsheets

### 📊 Analytics

- Chat usage statistics
- AI response performance metrics
- User activity tracking
- Administrative dashboard for monitoring system health
