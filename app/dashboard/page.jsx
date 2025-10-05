"use client";

import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { setChatrooms } from "@/lib/redux/slices/chatSlice";
import { loginSuccess } from "@/lib/redux/slices/authSlice";
import { setDarkMode, toggleSidebar } from "@/lib/redux/slices/uiSlice";
import Sidebar from "@/components/dashboard/Sidebar";
import CreateChatroom from "@/components/dashboard/CreateChatroom";
import { Menu } from "lucide-react";

export default function Dashboard() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const { isAuthenticated } = useSelector((state) => state.auth);
  const { sidebarOpen, darkMode } = useSelector((state) => state.ui);
  const dispatch = useDispatch();
  const router = useRouter();

  useEffect(() => {
    // Check authentication and load data
    const savedUser = localStorage.getItem("user");
    const savedChatrooms = localStorage.getItem("chatrooms");
    const savedDarkMode = localStorage.getItem("darkMode");

    if (!savedUser) {
      router.push("/");
      return;
    }

    dispatch(loginSuccess(JSON.parse(savedUser)));

    if (savedChatrooms) {
      dispatch(setChatrooms(JSON.parse(savedChatrooms)));
    }

    if (savedDarkMode) {
      dispatch(setDarkMode(JSON.parse(savedDarkMode)));
    }
  }, [dispatch, router]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
      {/* Sidebar */}
      <Sidebar onCreateChatroom={() => setIsCreateModalOpen(true)} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:ml-0">
        {/* Mobile header */}
        <div className="lg:hidden bg-white dark:bg-dark-100 border-b border-gray-200 dark:border-dark-300 p-4">
          <button
            onClick={() => dispatch(toggleSidebar())}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-200 transition-colors"
          >
            <Menu size={20} />
          </button>
        </div>

        {/* Welcome Content */}
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="text-center max-w-md">
            <div className="w-24 h-24 bg-gradient-to-r from-primary-500 to-primary-700 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-3xl font-bold text-white">G</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Welcome to Gemini Clone
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              Start a conversation by creating a new chatroom or selecting an
              existing one from the sidebar.
            </p>
            <div className="space-y-4">
              <button
                onClick={() => setIsCreateModalOpen(true)}
                className="w-full bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors font-medium"
              >
                Create New Chatroom
              </button>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                <p>
                  💡 <strong>Pro tip:</strong> Use the search bar to quickly
                  find your chatrooms
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Create Chatroom Modal */}
      <CreateChatroom
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
      />
    </div>
  );
}
