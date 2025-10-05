"use client";

import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { loginSuccess } from "@/lib/redux/slices/authSlice";
import { setChatrooms } from "@/lib/redux/slices/chatSlice";
import { setDarkMode } from "@/lib/redux/slices/uiSlice";
import LoginForm from "@/components/auth/LoginForm";
import OTPForm from "@/components/auth/OTPForm";
import { Moon, Sun } from "lucide-react";

export default function Home() {
  const [showOTP, setShowOTP] = useState(false);
  const { isAuthenticated, otpSent, phoneNumber } = useSelector(
    (state) => state.auth
  );
  const { darkMode } = useSelector((state) => state.ui);
  const dispatch = useDispatch();
  const router = useRouter();

  useEffect(() => {
    // Check for existing user session
    const savedUser = localStorage.getItem("user");
    const savedChatrooms = localStorage.getItem("chatrooms");
    const savedDarkMode = localStorage.getItem("darkMode");

    if (savedUser) {
      dispatch(loginSuccess(JSON.parse(savedUser)));
    }

    if (savedChatrooms) {
      dispatch(setChatrooms(JSON.parse(savedChatrooms)));
    }

    if (savedDarkMode) {
      dispatch(setDarkMode(JSON.parse(savedDarkMode)));
    }
  }, [dispatch]);

  useEffect(() => {
    if (isAuthenticated) {
      router.push("/dashboard");
    }
  }, [isAuthenticated, router]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);

  const toggleDarkMode = () => {
    dispatch(setDarkMode(!darkMode));
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4">
      <div className="absolute top-4 right-4">
        <button
          onClick={toggleDarkMode}
          className="p-2 rounded-lg bg-white dark:bg-dark-200 shadow-md hover:shadow-lg transition-shadow"
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>

      <div className="w-full max-w-md">
        <div className="bg-white dark:bg-dark-100 rounded-lg shadow-xl p-6">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Gemini Clone
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              {showOTP
                ? "Verify your phone number"
                : "Welcome back! Please sign in to continue."}
            </p>
          </div>

          {showOTP ? (
            <OTPForm
              phoneNumber={phoneNumber}
              onBack={() => setShowOTP(false)}
            />
          ) : (
            <LoginForm onOtpSent={() => setShowOTP(true)} />
          )}
        </div>
      </div>
    </div>
  );
}
