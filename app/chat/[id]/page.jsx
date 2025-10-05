"use client";

import React, { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useRouter, useParams } from "next/navigation";
import {
  setCurrentChatroom,
  addMessage,
  setTyping,
  loadMoreMessages,
  deleteChatroom,
} from "@/lib/redux/slices/chatSlice";
import { loginSuccess } from "@/lib/redux/slices/authSlice";
import {
  setDarkMode,
  toggleSidebar,
  addToast,
} from "@/lib/redux/slices/uiSlice";
import { simulateAIResponse, generateDummyMessages } from "@/lib/utils";
import Sidebar from "@/components/dashboard/Sidebar";
import CreateChatroom from "@/components/dashboard/CreateChatroom";
import MessageList from "@/components/chat/MessageList";
import MessageInput from "@/components/chat/MessageInput";
import TypingIndicator from "@/components/chat/TypingIndicator";
import { Menu, ArrowLeft, MoreVertical, Trash2 } from "lucide-react";

function ChatRoom() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [showOptionsMenu, setShowOptionsMenu] = useState(false);
  const [hasMoreMessages, setHasMoreMessages] = useState(true);
  const [isInitialized, setIsInitialized] = useState(false);

  const params = useParams();
  const router = useRouter();
  const dispatch = useDispatch();

  const { isAuthenticated } = useSelector((state) => state.auth);
  const { chatrooms, currentChatroom, messages, isTyping } = useSelector(
    (state) => state.chat
  );
  const { sidebarOpen, darkMode } = useSelector((state) => state.ui);

  const chatroomId = params?.id;
  const currentMessages = messages[chatroomId] || [];

  // Load user and chatroom data only once
  useEffect(() => {
    if (!chatroomId || isInitialized) return;

    const savedUser = localStorage.getItem("user");
    const savedChatrooms = localStorage.getItem("chatrooms");
    const savedDarkMode = localStorage.getItem("darkMode");

    if (!savedUser) {
      router.push("/");
      return;
    }

    dispatch(loginSuccess(JSON.parse(savedUser)));

    if (savedChatrooms) {
      const parsedChatrooms = JSON.parse(savedChatrooms);
      const chatroom = parsedChatrooms.find((room) => room.id === chatroomId);

      if (!chatroom) {
        router.push("/dashboard");
        return;
      }

      dispatch(setCurrentChatroom(chatroom));

      // Load initial messages ONLY if none exist for this chatroom
      if (!messages[chatroomId] || messages[chatroomId].length === 0) {
        const initialMessages = generateDummyMessages(3);
        initialMessages.forEach((message) => {
          dispatch(addMessage({ chatroomId, message }));
        });
      }
    }

    if (savedDarkMode) {
      dispatch(setDarkMode(JSON.parse(savedDarkMode)));
    }

    setIsInitialized(true);
  }, [chatroomId]); // Only depend on chatroomId, not messages

  // Handle dark mode separately
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const handleSendMessage = (messageData) => {
    dispatch(addMessage({ chatroomId, message: messageData }));
    dispatch(setTyping(true));

    setTimeout(() => {
      const aiResponse = {
        content: simulateAIResponse(messageData.content),
        sender: "ai",
      };
      dispatch(addMessage({ chatroomId, message: aiResponse }));
      dispatch(setTyping(false));
    }, 2000 + Math.random() * 2000);
  };

  const handleLoadMoreMessages = (olderMessages) => {
    dispatch(loadMoreMessages({ chatroomId, messages: olderMessages }));
    if (currentMessages.length > 20) {
      setHasMoreMessages(false);
    }
  };

  const handleDeleteChatroom = () => {
    dispatch(deleteChatroom(chatroomId));

    const savedChatrooms = JSON.parse(
      localStorage.getItem("chatrooms") || "[]"
    );
    const updatedChatrooms = savedChatrooms.filter(
      (room) => room.id !== chatroomId
    );
    localStorage.setItem("chatrooms", JSON.stringify(updatedChatrooms));

    dispatch(
      addToast({
        type: "success",
        message: "Chatroom deleted successfully!",
      })
    );

    router.push("/dashboard");
  };

  if (!chatroomId || !isAuthenticated || !currentChatroom) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
      <Sidebar onCreateChatroom={() => setIsCreateModalOpen(true)} />

      <div className="flex-1 flex flex-col lg:ml-0">
        {/* Chat Header */}
        <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 lg:hidden">
                <button
                  onClick={() => dispatch(toggleSidebar())}
                  style={{
                    padding: "8px",
                    backgroundColor: "transparent",
                    border: "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                    color: darkMode ? "#e5e7eb" : "#374151",
                  }}
                >
                  <Menu size={18} />
                </button>
                <button
                  onClick={() => router.push("/dashboard")}
                  style={{
                    padding: "8px",
                    backgroundColor: "transparent",
                    border: "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                    color: darkMode ? "#e5e7eb" : "#374151",
                  }}
                >
                  <ArrowLeft size={18} />
                </button>
              </div>

              <div>
                <h1 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {currentChatroom.title}
                </h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Powered by Gemini AI
                </p>
              </div>
            </div>

            <div className="relative">
              <button
                onClick={() => setShowOptionsMenu(!showOptionsMenu)}
                style={{
                  padding: "8px",
                  backgroundColor: "transparent",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                  color: darkMode ? "#e5e7eb" : "#374151",
                }}
              >
                <MoreVertical size={18} />
              </button>

              {showOptionsMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-10">
                  <button
                    onClick={() => {
                      handleDeleteChatroom();
                      setShowOptionsMenu(false);
                    }}
                    className="w-full px-4 py-2 text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-red-600 dark:text-red-400 flex items-center space-x-2"
                  >
                    <Trash2 size={16} />
                    <span>Delete Chatroom</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        <MessageList
          messages={currentMessages}
          onLoadMore={handleLoadMoreMessages}
          hasMore={hasMoreMessages}
          chatroomId={chatroomId}
        />

        <TypingIndicator isVisible={isTyping} />

        <MessageInput onSendMessage={handleSendMessage} disabled={isTyping} />
      </div>

      <CreateChatroom
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
      />

      {showOptionsMenu && (
        <div
          className="fixed inset-0 z-5"
          onClick={() => setShowOptionsMenu(false)}
        />
      )}
    </div>
  );
}

export default ChatRoom;
