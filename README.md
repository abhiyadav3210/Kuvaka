# Gemini Frontend Clone - Kuvaka Tech Assignment

A fully functional, responsive, and visually appealing Gemini-style conversational AI chat application built with Next.js 15, Redux Toolkit, and Tailwind CSS.

## 🚀 Live Demo

**Live URL**: [https://your-project-url.vercel.app](https://your-project-url.vercel.app)

**Demo Credentials**:
- Use any valid phone number (10+ digits)
- OTP: `123456` (for demonstration purposes)

---

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation & Setup](#installation--setup)
- [Key Implementations](#key-implementations)
- [Screenshots](#screenshots)
- [Author](#author)

---

## ✨ Features

### Authentication
- ✅ OTP-based login/signup with country code selection
- ✅ Fetches country data from REST Countries API
- ✅ Form validation using React Hook Form + Zod
- ✅ Simulated OTP send and validation

### Dashboard
- ✅ List of user chatrooms with search functionality
- ✅ Create/Delete chatrooms with confirmation toasts
- ✅ Debounced search to filter chatrooms by title
- ✅ Responsive sidebar with mobile toggle

### Chat Interface
- ✅ Real-time chat with user and AI messages
- ✅ Message timestamps with smart formatting
- ✅ "Gemini is typing..." indicator with animation
- ✅ Simulated AI responses with throttling (2-4 second delay)
- ✅ Auto-scroll to latest message
- ✅ Reverse infinite scroll for older messages
- ✅ Client-side pagination (loads 3 messages at a time)
- ✅ Image upload with preview (base64)
- ✅ Copy-to-clipboard on message hover
- ✅ Delete chatroom functionality

### UX Features
- ✅ Fully responsive design (mobile, tablet, desktop)
- ✅ Dark mode toggle with persistence
- ✅ Loading skeletons for better UX
- ✅ Toast notifications for all actions
- ✅ Keyboard accessibility (Enter to send, ESC to close modals)
- ✅ LocalStorage for data persistence

---

## 🛠️ Tech Stack

| Feature | Technology |
|---------|-----------|
| **Framework** | Next.js 15 (App Router) |
| **State Management** | Redux Toolkit |
| **Form Validation** | React Hook Form + Zod |
| **Styling** | Tailwind CSS |
| **Icons** | Lucide React |
| **Notifications** | React Hot Toast |
| **Deployment** | Vercel |

---

## 📁 Project Structure

gemini-clone/
├── app/
│ ├── layout.jsx # Root layout with Redux Provider
│ ├── page.jsx # Login page with OTP authentication
│ ├── globals.css # Global styles and Tailwind imports
│ ├── dashboard/
│ │ └── page.jsx # Dashboard with chatroom list
│ └── chat/
│ └── [id]/
│ └── page.jsx # Dynamic chat page for each chatroom
│
├── components/
│ ├── ui/
│ │ ├── Button.jsx # Reusable button component
│ │ ├── Input.jsx # Reusable input with validation
│ │ ├── Loading.jsx # Loading spinner component
│ │ └── Modal.jsx # Modal wrapper component
│ ├── auth/
│ │ ├── LoginForm.jsx # Phone number input form
│ │ └── OTPForm.jsx # OTP verification form
│ ├── dashboard/
│ │ ├── Sidebar.jsx # Sidebar with chatrooms and search
│ │ └── CreateChatroom.jsx # Modal for creating new chatroom
│ └── chat/
│ ├── ChatRoom.jsx # Main chat container
│ ├── MessageList.jsx # Message list with infinite scroll
│ ├── MessageInput.jsx # Input field with image upload
│ └── TypingIndicator.jsx # Animated typing indicator
│
├── lib/
│ ├── redux/
│ │ ├── store.js # Redux store configuration
│ │ └── slices/
│ │ ├── authSlice.js # Authentication state
│ │ ├── chatSlice.js # Chat and messages state
│ │ └── uiSlice.js # UI state (dark mode, toasts)
│ ├── utils/
│ │ └── index.js # Utility functions
│ └── validations/
│ └── schemas.js # Zod validation schemas
│
├── hooks/
│ ├── useLocalStorage.js # Custom hook for localStorage
│ ├── useDebounce.js # Debounce hook for search
│ └── useInfiniteScroll.js # Infinite scroll implementation
│
├── tailwind.config.js # Tailwind CSS configuration
├── next.config.js # Next.js configuration
├── package.json # Dependencies and scripts
└── README.md # Project documentation


---

## 🚀 Installation & Setup

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Steps

1. **Clone the repository**
git clone https://github.com/YOUR_USERNAME/gemini-clone.git
cd gemini-clone# Kuvaka
# Kuvaka
