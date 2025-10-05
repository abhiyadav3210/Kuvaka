"use client";

import { useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { messageSchema } from "@/lib/validations/schemas";
import { Send, Paperclip, Image } from "lucide-react";
import Button from "@/components/ui/Button";

const MessageInput = ({ onSendMessage, onImageUpload, disabled = false }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const fileInputRef = useRef();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(messageSchema),
  });

  const onSubmit = (data) => {
    const messageData = {
      content: data.content,
      sender: "user",
      image: selectedImage,
    };

    onSendMessage(messageData);
    reset();
    setSelectedImage(null);
  };

  const handleImageSelect = (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage({
          file,
          preview: e.target.result,
          name: file.name,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setSelectedImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="border-t border-gray-200 dark:border-dark-300 bg-white dark:bg-dark-100">
      {/* Image Preview */}
      {selectedImage && (
        <div className="p-4 border-b border-gray-200 dark:border-dark-300">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <img
                src={selectedImage.preview}
                alt="Preview"
                className="w-16 h-16 object-cover rounded-lg"
              />
              <button
                onClick={removeImage}
                className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs hover:bg-red-600 transition-colors"
              >
                ×
              </button>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {selectedImage.name}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {(selectedImage.file.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Input Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="p-4">
        <div className="flex items-end space-x-3">
          {/* File input */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageSelect}
            className="hidden"
          />

          {/* Image upload button */}
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={disabled}
            className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-dark-200 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Image size={20} />
          </button>

          {/* Message input */}
          <div className="flex-1">
            <textarea
              {...register("content")}
              placeholder="Type your message..."
              disabled={disabled}
              rows={1}
              className="w-full resize-none border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-dark-200 dark:border-dark-300 dark:text-white disabled:opacity-50 disabled:cursor-not-allowed"
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(onSubmit)();
                }
              }}
            />
            {errors.content && (
              <p className="text-sm text-red-600 dark:text-red-400 mt-1">
                {errors.content.message}
              </p>
            )}
          </div>

          {/* Send button */}
          <Button type="submit" disabled={disabled}>
            <Send size={18} />
          </Button>
        </div>
      </form>
    </div>
  );
};

export default MessageInput;
