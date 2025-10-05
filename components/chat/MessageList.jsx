"use client";

import { useEffect, useRef, useState } from "react";
import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";
import { formatTime, generateDummyMessages } from "@/lib/utils";
import { Copy, Check } from "lucide-react";
import { addToast } from "@/lib/redux/slices/uiSlice";
import { useDispatch, useSelector } from "react-redux";
import Loading from "@/components/ui/Loading";

const MessageList = ({ messages, onLoadMore, hasMore, chatroomId }) => {
  const [copiedMessageId, setCopiedMessageId] = useState(null);
  const messagesEndRef = useRef();
  const dispatch = useDispatch();
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const { darkMode } = useSelector((state) => state.ui);

  const { loadingElementRef } = useInfiniteScroll({
    hasNextPage: hasMore,
    fetchNextPage: async () => {
      setIsLoadingMore(true);

      setTimeout(() => {
        const olderMessages = generateDummyMessages(10);
        onLoadMore(olderMessages);
        setIsLoadingMore(false);
      }, 1000);
    },
    isFetching: isLoadingMore,
  });

  // Auto scroll to bottom when new messages arrive
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const copyToClipboard = async (text, messageId) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMessageId(messageId);
      dispatch(
        addToast({
          type: "success",
          message: "Message copied to clipboard!",
        })
      );

      setTimeout(() => setCopiedMessageId(null), 2000);
    } catch (error) {
      dispatch(
        addToast({
          type: "error",
          message: "Failed to copy message",
        })
      );
    }
  };

  if (!messages || messages.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center text-gray-500 dark:text-gray-400">
          <p className="text-lg mb-2">No messages yet</p>
          <p className="text-sm">Start a conversation with Gemini!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4">
      {/* Load more trigger (at the top) */}
      {hasMore && (
        <div ref={loadingElementRef} className="flex justify-center py-4">
          {isLoadingMore ? (
            <Loading size="sm" text="Loading more messages..." />
          ) : (
            <button
              onClick={() => {
                setIsLoadingMore(true);
                setTimeout(() => {
                  const olderMessages = generateDummyMessages(10);
                  onLoadMore(olderMessages);
                  setIsLoadingMore(false);
                }, 1000);
              }}
              style={{
                color: "#2563eb",
                background: "none",
                border: "none",
                textDecoration: "underline",
                cursor: "pointer",
                fontSize: "14px",
              }}
            >
              Load more messages
            </button>
          )}
        </div>
      )}

      {/* Messages */}
      {messages.map((message) => (
        <div
          key={message.id}
          className={`flex ${
            message.sender === "user" ? "justify-end" : "justify-start"
          }`}
        >
          <div
            className="max-w-xs lg:max-w-md xl:max-w-lg px-4 py-3 rounded-lg group relative"
            style={{
              backgroundColor:
                message.sender === "user" ? "#2563eb" : "#f3f4f6",
              color: message.sender === "user" ? "#ffffff" : "#1f2937",
              ...(darkMode &&
                message.sender !== "user" && {
                  backgroundColor: "#374151",
                  color: "#f9fafb",
                }),
            }}
          >
            {/* Image if present */}
            {message.image && (
              <div className="mb-2">
                <img
                  src={message.image.preview || message.image}
                  alt="Shared image"
                  className="max-w-full h-auto rounded-lg"
                  style={{ maxHeight: "200px" }}
                />
              </div>
            )}

            {/* Message content */}
            <p
              className="text-sm whitespace-pre-wrap break-words"
              style={{ margin: 0 }}
            >
              {message.content}
            </p>

            {/* Timestamp */}
            <p
              className="text-xs mt-2"
              style={{
                color:
                  message.sender === "user"
                    ? "rgba(255, 255, 255, 0.7)"
                    : darkMode
                    ? "rgba(249, 250, 251, 0.7)"
                    : "rgba(31, 41, 55, 0.7)",
                margin: 0,
              }}
            >
              {formatTime(message.timestamp)}
            </p>

            {/* Copy button */}
            <button
              onClick={() => copyToClipboard(message.content, message.id)}
              className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded"
              style={{
                backgroundColor:
                  message.sender === "user"
                    ? "rgba(255, 255, 255, 0.2)"
                    : darkMode
                    ? "rgba(0, 0, 0, 0.2)"
                    : "rgba(0, 0, 0, 0.1)",
                color:
                  message.sender === "user"
                    ? "#ffffff"
                    : darkMode
                    ? "#f9fafb"
                    : "#374151",
                border: "none",
                cursor: "pointer",
              }}
            >
              {copiedMessageId === message.id ? (
                <Check size={14} />
              ) : (
                <Copy size={14} />
              )}
            </button>
          </div>
        </div>
      ))}

      {/* Scroll anchor */}
      <div ref={messagesEndRef} />
    </div>
  );
};

export default MessageList;
