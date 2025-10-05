# Gemini Frontend Clone - Kuvaka Tech Assignment

A fully functional, responsive, and visually appealing Gemini-style conversational AI chat application built with Next.js 15, Redux Toolkit, and Tailwind CSS.

## 🚀 Live Demo

**Live URL**: [https://kuvaka-ten.vercel.app/](https://kuvaka-ten.vercel.app/)

**Demo Credentials**:
- Use any valid phone number (10+ digits)
- OTP: `123456` (for demonstration purposes)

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
2. **Install dependencies**
npm install
3. **Run development server**
npm run dev

---

## 🔑 Key Implementations

### 1. Form Validation (React Hook Form + Zod)

**Location**: `lib/validations/schemas.js`, `components/auth/LoginForm.jsx`

// Zod schema for phone validation
export const phoneSchema = z.object({
countryCode: z.string().min(1, 'Country code is required'),
phoneNumber: z.string()
.min(10, 'Phone number must be at least 10 digits')
.max(15, 'Phone number must be less than 15 digits')
.regex(/^\d+$/, 'Phone number must contain only digits'),
})

// React Hook Form integration
const { register, handleSubmit, formState: { errors } } = useForm({
resolver: zodResolver(phoneSchema),
})


**Features**:
- Real-time validation
- Custom error messages
- Type-safe validation with Zod
- Integrated with React Hook Form for optimal performance

---

### 2. Throttling AI Responses

**Location**: `app/chat/[id]/page.jsx`

const handleSendMessage = (messageData) => {
dispatch(addMessage({ chatroomId, message: messageData }))
dispatch(setTyping(true))

// Throttled AI response with random delay
setTimeout(() => {
const aiResponse = {
content: simulateAIResponse(messageData.content),
sender: 'ai',
}
dispatch(addMessage({ chatroomId, message: aiResponse }))
dispatch(setTyping(false))
}, 2000 + Math.random() * 2000) // 2-4 seconds delay
}

**Implementation**:
- Uses `setTimeout` with random delay (2-4 seconds)
- Shows typing indicator during delay
- Simulates realistic AI thinking time
- Prevents multiple rapid responses

---

### 3. Infinite Scroll

**Location**: `hooks/useInfiniteScroll.js`, `components/chat/MessageList.jsx`

// Custom hook using Intersection Observer API
export function useInfiniteScroll({ hasNextPage, fetchNextPage, isFetching }) {
const observerRef = useRef()
const loadingElementRef = useRef()

useEffect(() => {
const element = loadingElementRef.current
if (!element) return

observerRef.current = new IntersectionObserver(
  (entries) => {
    const [target] = entries
    if (target.isIntersecting && hasNextPage && !isFetching) {
      fetchNextPage()
    }
  },
  { threshold: 1.0 }
)

observerRef.current.observe(element)
return () => observerRef.current?.disconnect()
}, [hasNextPage, fetchNextPage, isFetching])

return { loadingElementRef }
}

**Features**:
- **Reverse scroll**: Loads older messages at the top
- **Intersection Observer**: Efficient detection when user scrolls to top
- **Pagination**: Loads 3 messages at a time
- **Auto-scroll**: Scrolls to bottom on new messages

---

### 4. Client-Side Pagination

**Location**: `components/chat/MessageList.jsx`

const handleLoadMore = () => {
setIsLoadingMore(true)
setTimeout(() => {
const olderMessages = generateDummyMessages(3) // Load 3 at a time
onLoadMore(olderMessages)
setIsLoadingMore(false)
}, 1000)
}

**Implementation**:
- Loads 3 messages per request
- Shows loading indicator
- Stops loading when limit reached (20 messages max)
- Manual "Load more" button as fallback

---

### 5. Debounced Search

**Location**: `hooks/useDebounce.js`, `components/dashboard/Sidebar.jsx`

// Custom debounce hook
export function useDebounce(value, delay) {
const [debouncedValue, setDebouncedValue] = useState(value)

useEffect(() => {
const handler = setTimeout(() => {
setDebouncedValue(value)
}, delay)
return () => clearTimeout(handler)
}, [value, delay])

return debouncedValue
}

// Usage in Sidebar
const [searchInput, setSearchInput] = useState('')
const debouncedSearch = useDebounce(searchInput, 300)

// Filter chatrooms after debounce
const filteredChatrooms = chatrooms.filter(room =>
room.title.toLowerCase().includes(debouncedSearch.toLowerCase())
)

**Benefits**:
- Reduces unnecessary re-renders
- Improves performance with large lists
- 300ms delay for optimal UX
- Real-time search feel

---

### 6. State Management (Redux Toolkit)

**Location**: `lib/redux/store.js`, `lib/redux/slices/`

**Architecture**:
// Three main slices
{
auth: {
user, isAuthenticated, otpSent, phoneNumber
},
chat: {
chatrooms, currentChatroom, messages, isTyping
},
ui: {
darkMode, sidebarOpen, toasts
}
}

**Features**:
- Centralized state management
- Persistent storage with localStorage
- Immutable state updates
- Easy debugging with Redux DevTools

---
