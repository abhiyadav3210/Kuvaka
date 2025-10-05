"use client";

import { Inter } from "next/font/google";
import { Provider } from "react-redux";
import { store } from "@/lib/redux/store";
import { Toaster } from "react-hot-toast";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Provider store={store}>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              className: "dark:bg-dark-200 dark:text-white",
              duration: 4000,
            }}
          />
        </Provider>
      </body>
    </html>
  );
}
