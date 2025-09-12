import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { LanguageSelector } from '@/components/LanguageSelector';
import { VoiceButton } from '@/components/VoiceButton';
import { useAuthStore } from '@/store/authStore';
import { 
  Package, 
  Truck, 
  CheckCircle, 
  Clock, 
  MapPin,
  Calendar,
  ArrowLeft,
  Leaf,
  Link as LinkIcon
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Order {
  id: string;
  orderNumber: string;
  items: {
    name: string;
    quantity: number;
    price: number;
    batchId: string;
  }[];
  status: 'ordered' | 'packed' | 'shipped' | 'delivered';
  createdAt: string;
  estimatedDelivery: string;
  trackingNumber?: string;
  totalAmount: number;
  shippingAddress: string;
  blockchainHash: string;
  updates: {
    status: string;
    message: string;
    timestamp: string;
    location?: string;
  }[];
}

export const OrderTracking = () => {
  const { t } = useTranslation();
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  
  // Mock order data
  const [orders] = useState<Order[]>([
    {
      id: '1',
      orderNumber: 'AC-2024-0001',
      items: [
        {
          name: 'Organic Turmeric Powder',
          quantity: 2,
          price: 299,
          batchId: 'TUL-2024-001'
        },
        {
          name: 'Ashwagandha Root Extract', 
          quantity: 1,
          price: 599,
          batchId: 'ASH-2024-002'
        }
      ],
      status: 'shipped',
      createdAt: '2024-01-20',
      estimatedDelivery: '2024-01-25',
      trackingNumber: 'AC2024001TRK',
      totalAmount: 1197,
      shippingAddress: '123 Main St, Mumbai, Maharashtra 400001',
      blockchainHash: '0x9f8e7d6c5b4a3210fedcba0987654321',
      updates: [
        {
          status: 'ordered',
          message: 'Order placed successfully',
          timestamp: '2024-01-20 10:30',
          location: 'Mumbai'
        },
        {
          status: 'packed',
          message: 'Items packed and ready for shipment',
          timestamp: '2024-01-21 14:20',
          location: 'Rishikesh Warehouse'
        },
        {
          status: 'shipped',
          message: 'Package shipped via Express Delivery',
          timestamp: '2024-01-22 09:15',
          location: 'Delhi Hub'
        }
      ]
    },
    {
      id: '2',
      orderNumber: 'AC-2024-0002',
      items: [
        {
          name: 'Brahmi Leaf Powder',
          quantity: 1,
          price: 399,
          batchId: 'BRA-2024-003'
        }
      ],
      status: 'packed',
      createdAt: '2024-01-22',
      estimatedDelivery: '2024-01-27',
      totalAmount: 399,
      shippingAddress: '456 Park Ave, Pune, Maharashtra 411001',
      blockchainHash: '0x8d7c6b5a49382716efdbca9876543210',
      updates: [
        {
          status: 'ordered',
          message: 'Order confirmed and payment received',
          timestamp: '2024-01-22 16:45',
          location: 'Pune'
        },
        {
          status: 'packed',
          message: 'Quality check completed, ready to ship',
          timestamp: '2024-01-23 11:30',
          location: 'Kerala Warehouse'
        }
      ]
    }
  ]);
  
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'ordered': return <Clock className="h-5 w-5" />;
      case 'packed': return <Package className="h-5 w-5" />;
      case 'shipped': return <Truck className="h-5 w-5" />;
      case 'delivered': return <CheckCircle className="h-5 w-5" />;
      default: return <Clock className="h-5 w-5" />;
    }
  };
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ordered': return 'bg-blue-500';
      case 'packed': return 'bg-yellow-500';
      case 'shipped': return 'bg-purple-500';
      case 'delivered': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };
  
  const getProgressValue = (status: string) => {
    switch (status) {
      case 'ordered': return 25;
      case 'packed': return 50;
      case 'shipped': return 75;
      case 'delivered': return 100;
      default: return 0;
    }
  };
  
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => navigate('/qr-scan')}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div className="bg-gradient-primary p-2 rounded-lg">
              <Package className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold">{t('orderTracking')}</h1>
              <p className="text-sm text-muted-foreground">Track your deliveries</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <LanguageSelector />
            <Button variant="outline" onClick={logout}>
              {t('logout')}
            </Button>
          </div>
        </div>
      </header>
      
      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Orders List */}
        {orders.map((order) => (
          <Card key={order.id} className="shadow-card">
            <CardHeader>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    Order #{order.orderNumber}
                    <VoiceButton
                      textToSpeak={`Order ${order.orderNumber} status: ${order.status}. Total amount: ${order.totalAmount} rupees. Estimated delivery: ${order.estimatedDelivery}`}
                      type="speak"
                    />
                  </CardTitle>
                  <CardDescription>
                    Placed on {order.createdAt} • ₹{order.totalAmount}
                  </CardDescription>
                </div>
                
                <div className="flex items-center gap-2">
                  <div className={`p-2 rounded-full text-white ${getStatusColor(order.status)}`}>
                    {getStatusIcon(order.status)}
                  </div>
                  <Badge variant="outline" className="capitalize">
                    {t(order.status)}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-6">
              {/* Progress Tracker */}
              <div className="space-y-4">
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>{t('ordered')}</span>
                  <span>{t('packed')}</span>
                  <span>{t('shipped')}</span>
                  <span>{t('delivered')}</span>
                </div>
                <Progress 
                  value={getProgressValue(order.status)}
                  className="h-3"
                />
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">
                    Estimated delivery: <span className="font-medium">{order.estimatedDelivery}</span>
                  </p>
                </div>
              </div>
              
              {/* Order Items */}
              <Card className="bg-muted/30 border-border/50">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Order Items</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {order.items.map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="bg-primary/10 p-2 rounded">
                          <Leaf className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium text-sm">{item.name}</p>
                          <p className="text-xs text-muted-foreground">
                            Batch: {item.batchId} • Qty: {item.quantity}
                          </p>
                        </div>
                      </div>
                      <p className="font-medium">₹{item.price * item.quantity}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
              
              {/* Shipping Address */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="bg-muted/30 border-border/50">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-primary" />
                      Shipping Address
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm">{order.shippingAddress}</p>
                    {order.trackingNumber && (
                      <p className="text-xs text-muted-foreground mt-2">
                        Tracking: {order.trackingNumber}
                      </p>
                    )}
                  </CardContent>
                </Card>
                
                <Card className="bg-muted/30 border-border/50">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <LinkIcon className="h-4 w-4 text-primary" />
                      Blockchain Record
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="font-mono text-xs break-all bg-background/50 p-2 rounded">
                      {order.blockchainHash}
                    </p>
                    <Button variant="outline" size="sm" className="mt-2 w-full">
                      View on Explorer
                    </Button>
                  </CardContent>
                </Card>
              </div>
              
              {/* Order Updates Timeline */}
              <Card className="bg-muted/30 border-border/50">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-primary" />
                    Order Updates
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {order.updates.map((update, index) => (
                      <div key={index} className="flex gap-3">
                        <div className={`p-2 rounded-full text-white ${getStatusColor(update.status)} flex-shrink-0`}>
                          {getStatusIcon(update.status)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <p className="font-medium text-sm capitalize">
                              {t(update.status)}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {update.timestamp}
                            </p>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {update.message}
                          </p>
                          {update.location && (
                            <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                              <MapPin className="h-3 w-3" />
                              {update.location}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </CardContent>
          </Card>
        ))}
        
        {/* Empty State */}
        {orders.length === 0 && (
          <Card className="shadow-card">
            <CardContent className="pt-12 pb-12 text-center">
              <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No Orders Yet</h3>
              <p className="text-muted-foreground mb-4">
                Start shopping to see your orders here
              </p>
              <Button 
                onClick={() => navigate('/products')}
                className="bg-gradient-primary text-primary-foreground shadow-natural hover:opacity-90 transition-smooth"
              >
                Browse Products
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};