// Logout.js
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.clear(); // ✅ clear all user data
    navigate("/login"); // ✅ redirect
  }, [navigate]);

  return null; // nothing to render
}
