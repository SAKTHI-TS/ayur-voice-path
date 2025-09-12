import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/store/authStore";
import { Auth } from "@/pages/Auth";

const Index = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuthStore();

  useEffect(() => {
    if (isAuthenticated && user) {
      // Redirect based on user role
      if (user.role === 'farmer') {
        navigate('/farmer-dashboard');
      } else {
        navigate('/qr-scan');
      }
    }
  }, [isAuthenticated, user, navigate]);

  // Show auth component for non-authenticated users
  return <Auth />;
};

export default Index;
