'use client';
import { useEffect } from "react";

interface ToastProps {
  message: string;
  type?: "success" | "error";
  onClose: () => void;
}

export default function Toast({ message, type = "success", onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div style={{
      position: "fixed",
      bottom: 20,
      right: 20,
      padding: "10px 20px",
      backgroundColor: type === "success" ? "green" : "red",
      color: "white",
      borderRadius: "5px",
      zIndex: 999
    }}>
      {message}
    </div>
  );
}
