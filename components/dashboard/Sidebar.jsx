"use client";
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { logout } from "@/lib/redux/slices/authSlice";
import { toggleDarkMode, toggleSidebar } from "@/lib/redux/slices/uiSlice";
import { addToast } from "@/lib/redux/slices/uiSlice";
import { useDebounce } from "@/hooks/useDebounce";
import { setSearchQuery } from "@/lib/redux/slices/chatSlice";
import { Search, Plus, Moon, Sun, LogOut, Menu, X } from "lucide-react";
import Button from "@/components/ui/Button";
import { useState } from "react";

const Sidebar = ({ onCreateChatroom }) => {
  const dispatch = useDispatch();
  const router = useRouter();
  const [searchInput, setSearchInput] = useState("");

  const { user } = useSelector((state) => state.auth);
  const { darkMode, sidebarOpen } = useSelector((state) => state.ui);
  const { chatrooms, searchQuery } = useSelector((state) => state.chat);

  const debouncedSearch = useDebounce(searchInput, 300);

  // Update search query in Redux when debounced value changes
  React.useEffect(() => {
    dispatch(setSearchQuery(debouncedSearch));
  }, [debouncedSearch, dispatch]);

  const filteredChatrooms = chatrooms.filter((room) =>
    room.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleLogout = () => {
    dispatch(logout());
    localStorage.removeItem("user");
    localStorage.removeItem("chatrooms");
    dispatch(
      addToast({
        type: "success",
        message: "Logged out successfully!",
      })
    );
    router.push("/");
  };

  const handleChatroomClick = (chatroom) => {
    router.push(`/chat/${chatroom.id}`);
  };

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => dispatch(toggleSidebar())}
        />
      )}

      {/* Sidebar */}
      <div
        className={`
        fixed inset-y-0 left-0 z-50 w-80 bg-white dark:bg-dark-100 border-r border-gray-200 dark:border-dark-300 transform transition-transform duration-300 ease-in-out
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        lg:relative lg:translate-x-0
      `}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-4 border-b border-gray-200 dark:border-dark-300">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                Gemini Clone
              </h1>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => dispatch(toggleDarkMode())}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-200 transition-colors"
                >
                  {darkMode ? <Sun size={18} /> : <Moon size={18} />}
                </button>
                <button
                  onClick={() => dispatch(toggleSidebar())}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-200 transition-colors lg:hidden"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Search */}
            <div className="relative mb-4">
              <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Search chatrooms..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-dark-200 dark:border-dark-300 dark:text-white"
              />
            </div>

            {/* Create Chatroom Button */}
            <Button onClick={onCreateChatroom} className="w-full">
              <Plus size={18} className="mr-2" />
              New Chat
            </Button>
          </div>

          {/* Chatrooms List */}
          <div className="flex-1 overflow-y-auto p-4">
            <div className="space-y-2">
              {filteredChatrooms.length === 0 ? (
                <div className="text-center text-gray-500 dark:text-gray-400 py-8">
                  {searchQuery ? "No chatrooms found" : "No chatrooms yet"}
                </div>
              ) : (
                filteredChatrooms.map((chatroom) => (
                  <div
                    key={chatroom.id}
                    onClick={() => handleChatroomClick(chatroom)}
                    className="p-3 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-dark-200 transition-colors group"
                  >
                    <h3 className="font-medium text-gray-900 dark:text-white truncate">
                      {chatroom.title}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 truncate mt-1">
                      {chatroom.lastMessage || "No messages yet"}
                    </p>
                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                      {new Date(chatroom.lastMessageAt).toLocaleDateString()}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* User Profile & Logout */}
          <div className="p-4 border-t border-gray-200 dark:border-dark-300">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-medium">
                    {user?.name?.charAt(0)?.toUpperCase() || "U"}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {user?.name || "User"}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {user?.phoneNumber}
                  </p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-200 transition-colors text-red-600 dark:text-red-400"
                title="Logout"
              >
                <LogOut size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
