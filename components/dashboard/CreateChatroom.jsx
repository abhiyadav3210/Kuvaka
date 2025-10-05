"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDispatch } from "react-redux";
import { chatroomSchema } from "@/lib/validations/schemas";
import { addChatroom } from "@/lib/redux/slices/chatSlice";
import { addToast } from "@/lib/redux/slices/uiSlice";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { X } from "lucide-react";

const CreateChatroom = ({ isOpen, onClose }) => {
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(chatroomSchema),
  });

  const onSubmit = async (data) => {
    setIsLoading(true);

    // Simulate API call delay
    setTimeout(() => {
      dispatch(addChatroom({ title: data.title }));
      dispatch(
        addToast({
          type: "success",
          message: "Chatroom created successfully!",
        })
      );

      // Save to localStorage
      const currentChatrooms = JSON.parse(
        localStorage.getItem("chatrooms") || "[]"
      );
      const newChatroom = {
        id: Date.now().toString(),
        title: data.title,
        createdAt: new Date().toISOString(),
        lastMessage: "",
        lastMessageAt: new Date().toISOString(),
      };
      currentChatrooms.unshift(newChatroom);
      localStorage.setItem("chatrooms", JSON.stringify(currentChatrooms));

      setIsLoading(false);
      reset();
      onClose();
    }, 800);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-dark-100 rounded-lg shadow-xl w-full max-w-md">
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-dark-300">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Create New Chatroom
          </h2>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-200 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-4">
          <Input
            label="Chatroom Title"
            {...register("title")}
            placeholder="Enter chatroom title"
            error={errors.title?.message}
            autoFocus
          />

          <div className="flex space-x-3 mt-6">
            <Button
              type="button"
              variant="secondary"
              onClick={onClose}
              className="flex-1"
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button type="submit" loading={isLoading} className="flex-1">
              Create
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateChatroom;
