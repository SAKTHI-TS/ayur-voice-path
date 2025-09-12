import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useAuthStore } from "@/store/authStore";
import { Auth } from "@/pages/Auth";
import { FarmerDashboard } from "@/pages/FarmerDashboard";
import { CustomerQRScan } from "@/pages/CustomerQRScan";
import { ProductCatalog } from "@/pages/ProductCatalog";
import { OrderTracking } from "@/pages/OrderTracking";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import "./lib/i18n"; // Initialize i18n

const queryClient = new QueryClient();

const App = () => {
  const { isAuthenticated, user } = useAuthStore();
  
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {!isAuthenticated ? (
              <>
                <Route path="/" element={<Index />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="*" element={<Auth />} />
              </>
            ) : (
              <>
                {user?.role === 'farmer' ? (
                  <>
                    <Route path="/" element={<FarmerDashboard />} />
                    <Route path="/farmer-dashboard" element={<FarmerDashboard />} />
                    <Route path="*" element={<FarmerDashboard />} />
                  </>
                ) : (
                  <>
                    <Route path="/" element={<CustomerQRScan />} />
                    <Route path="/qr-scan" element={<CustomerQRScan />} />
                    <Route path="/products" element={<ProductCatalog />} />
                    <Route path="/orders" element={<OrderTracking />} />
                    <Route path="*" element={<CustomerQRScan />} />
                  </>
                )}
              </>
            )}
            <Route path="/404" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
