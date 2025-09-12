import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';
import { LanguageSelector } from '@/components/LanguageSelector';
import { VoiceButton } from '@/components/VoiceButton';
import { useAuthStore } from '@/store/authStore';
import { 
  QrCode, 
  Upload, 
  CheckCircle, 
  Clock, 
  Truck, 
  Package, 
  Leaf,
  BarChart3,
  MapPin
} from 'lucide-react';

interface QRCode {
  id: string;
  batchId: string;
  createdAt: string;
  blockchainHash: string;
  status: 'active' | 'scanned';
}

interface Order {
  id: string;
  customerName: string;
  product: string;
  quantity: number;
  status: 'ordered' | 'packed' | 'shipped' | 'delivered';
  createdAt: string;
  qrBatchId: string;
}

export const FarmerDashboard = () => {
  const { t } = useTranslation();
  const { user, logout } = useAuthStore();
  const [isGeneratingQR, setIsGeneratingQR] = useState(false);
  
  // Mock data
  const [qrCodes] = useState<QRCode[]>([
    {
      id: '1',
      batchId: 'TUL-2024-001',
      createdAt: '2024-01-15',
      blockchainHash: '0x1a2b3c...',
      status: 'scanned'
    },
    {
      id: '2', 
      batchId: 'ASH-2024-002',
      createdAt: '2024-01-20',
      blockchainHash: '0x4d5e6f...',
      status: 'active'
    }
  ]);
  
  const [orders] = useState<Order[]>([
    {
      id: 'ORD-001',
      customerName: 'Priya Sharma',
      product: 'Organic Turmeric',
      quantity: 2,
      status: 'shipped',
      createdAt: '2024-01-18',
      qrBatchId: 'TUL-2024-001'
    },
    {
      id: 'ORD-002',
      customerName: 'Raj Kumar',
      product: 'Ashwagandha Root',
      quantity: 1,
      status: 'packed',
      createdAt: '2024-01-22',
      qrBatchId: 'ASH-2024-002'
    }
  ]);
  
  const handleGenerateQR = async () => {
    setIsGeneratingQR(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsGeneratingQR(false);
      alert('QR Code generated successfully! Blockchain transaction: 0x7g8h9i...');
    }, 2000);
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
  
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'ordered': return <Clock className="h-4 w-4" />;
      case 'packed': return <Package className="h-4 w-4" />;
      case 'shipped': return <Truck className="h-4 w-4" />;
      case 'delivered': return <CheckCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };
  
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-primary p-2 rounded-lg">
              <Leaf className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold">{t('dashboard')}</h1>
              <p className="text-sm text-muted-foreground">Welcome, {user?.name}</p>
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
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="shadow-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <QrCode className="h-4 w-4 text-primary" />
                Generated QR Codes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{qrCodes.length}</div>
              <p className="text-xs text-muted-foreground mt-1">Total batches registered</p>
            </CardContent>
          </Card>
          
          <Card className="shadow-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-accent" />
                Active Orders
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{orders.filter(o => o.status !== 'delivered').length}</div>
              <p className="text-xs text-muted-foreground mt-1">Currently processing</p>
            </CardContent>
          </Card>
          
          <Card className="shadow-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <MapPin className="h-4 w-4 text-green-600" />
                Farm Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Badge className="bg-green-100 text-green-800 border-green-200">
                {user?.isApproved ? t('approved') : t('pendingApproval')}
              </Badge>
              <p className="text-xs text-muted-foreground mt-1">{user?.farmLocation}</p>
            </CardContent>
          </Card>
        </div>
        
        {/* QR Generation Section */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <QrCode className="h-5 w-5 text-primary" />
              {t('generateQR')}
            </CardTitle>
            <CardDescription>
              Create blockchain-secured QR codes for your herb batches
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {user?.isApproved ? (
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  onClick={handleGenerateQR}
                  disabled={isGeneratingQR}
                  className="bg-gradient-primary text-primary-foreground shadow-natural hover:opacity-90 transition-smooth"
                >
                  {isGeneratingQR ? (
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-primary-foreground border-t-transparent mr-2" />
                  ) : (
                    <QrCode className="h-4 w-4 mr-2" />
                  )}
                  {isGeneratingQR ? 'Generating...' : t('generateQR')}
                </Button>
                
                <VoiceButton
                  textToSpeak="Click generate QR code to create a new blockchain secured batch code for your herbs"
                  type="speak"
                />
              </div>
            ) : (
              <div className="bg-muted/50 p-4 rounded-lg border border-border/50">
                <div className="flex items-center gap-3">
                  <Upload className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{t('uploadDocuments')}</p>
                    <p className="text-sm text-muted-foreground">
                      Upload farm verification documents for approval
                    </p>
                  </div>
                </div>
                <Button variant="outline" className="mt-3">
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Documents
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
        
        {/* QR Codes Table */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>{t('qrCodes')}</CardTitle>
            <CardDescription>Your registered herb batches</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Batch ID</TableHead>
                  <TableHead>Created Date</TableHead>
                  <TableHead>Blockchain Hash</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {qrCodes.map((qr) => (
                  <TableRow key={qr.id}>
                    <TableCell className="font-medium">{qr.batchId}</TableCell>
                    <TableCell>{qr.createdAt}</TableCell>
                    <TableCell className="font-mono text-xs">{qr.blockchainHash}</TableCell>
                    <TableCell>
                      <Badge variant={qr.status === 'active' ? 'default' : 'secondary'}>
                        {qr.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        
        {/* Orders Status */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              {t('orderStatus')}
              <VoiceButton
                textToSpeak={`You have ${orders.length} orders. ${orders.filter(o => o.status === 'shipped').length} shipped, ${orders.filter(o => o.status === 'packed').length} packed.`}
                type="speak"
              />
            </CardTitle>
            <CardDescription>Track customer orders for your products</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order.id} className="border border-border/50 rounded-lg p-4 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h4 className="font-medium">{order.product}</h4>
                      <p className="text-sm text-muted-foreground">
                        Customer: {order.customerName} • Qty: {order.quantity}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Batch: {order.qrBatchId} • {order.createdAt}
                      </p>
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
                  
                  {/* Progress Bar */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>{t('ordered')}</span>
                      <span>{t('packed')}</span>
                      <span>{t('shipped')}</span>
                      <span>{t('delivered')}</span>
                    </div>
                    <Progress 
                      value={
                        order.status === 'ordered' ? 25 :
                        order.status === 'packed' ? 50 :
                        order.status === 'shipped' ? 75 : 100
                      }
                      className="h-2"
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};