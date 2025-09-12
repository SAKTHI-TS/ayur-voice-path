import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { LanguageSelector } from '@/components/LanguageSelector';
import { VoiceButton } from '@/components/VoiceButton';
import { useAuthStore } from '@/store/authStore';
import { 
  QrCode, 
  Camera, 
  MapPin, 
  Calendar, 
  Shield, 
  Leaf,
  Award,
  Link as LinkIcon,
  Navigation
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface ProvenanceData {
  batchId: string;
  farmName: string;
  farmerName: string;
  location: string;
  harvestDate: string;
  certifications: string[];
  blockchainHash: string;
  labTestResults: string;
  coordinates: { lat: number; lng: number };
}

export const CustomerQRScan = () => {
  const { t } = useTranslation();
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [isScanning, setIsScanning] = useState(false);
  const [scannedData, setScannedData] = useState<ProvenanceData | null>(null);
  
  // Mock provenance data
  const mockProvenance: ProvenanceData = {
    batchId: 'TUL-2024-001',
    farmName: 'Green Valley Organic Farm',
    farmerName: 'Ramesh Patel',
    location: 'Rishikesh, Uttarakhand',
    harvestDate: '2024-01-10',
    certifications: ['Organic', 'AYUSH Certified', 'Fair Trade'],
    blockchainHash: '0x1a2b3c4d5e6f7890abcdef1234567890',
    labTestResults: 'All purity tests passed',
    coordinates: { lat: 30.0869, lng: 78.2676 }
  };
  
  const handleScanStart = () => {
    setIsScanning(true);
    
    // Simulate QR scanning - in real app would use react-qr-reader
    setTimeout(() => {
      setScannedData(mockProvenance);
      setIsScanning(false);
    }, 2000);
  };
  
  const handleViewProducts = () => {
    navigate('/products');
  };
  
  const handleViewOrders = () => {
    navigate('/orders');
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
              <h1 className="text-xl font-bold">AyurChain</h1>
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
        {/* Navigation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card 
            className="shadow-card cursor-pointer hover:shadow-natural transition-smooth"
            onClick={handleViewProducts}
          >
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="bg-accent/20 p-3 rounded-lg">
                  <Leaf className="h-6 w-6 text-accent-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold">{t('products')}</h3>
                  <p className="text-sm text-muted-foreground">Browse catalog</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card 
            className="shadow-card cursor-pointer hover:shadow-natural transition-smooth"
            onClick={handleViewOrders}
          >
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="bg-primary/20 p-3 rounded-lg">
                  <Navigation className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">{t('orders')}</h3>
                  <p className="text-sm text-muted-foreground">Track deliveries</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="shadow-card bg-gradient-secondary">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="bg-white/20 p-3 rounded-lg">
                  <QrCode className="h-6 w-6 text-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold">QR Scanner</h3>
                  <p className="text-sm opacity-80">Verify authenticity</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* QR Scanner Section */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <QrCode className="h-5 w-5 text-primary" />
              {t('scanToVerify')}
            </CardTitle>
            <CardDescription>
              Scan QR code on product packaging to verify authenticity and view provenance
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {!scannedData ? (
              <div className="text-center space-y-4">
                <div className="bg-muted/50 border-2 border-dashed border-border rounded-lg p-12">
                  <Camera className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground mb-4">
                    Position QR code within the camera frame
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Button
                      onClick={handleScanStart}
                      disabled={isScanning}
                      className="bg-gradient-primary text-primary-foreground shadow-natural hover:opacity-90 transition-smooth"
                    >
                      {isScanning ? (
                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-primary-foreground border-t-transparent mr-2" />
                      ) : (
                        <Camera className="h-4 w-4 mr-2" />
                      )}
                      {isScanning ? 'Scanning...' : 'Start Scanner'}
                    </Button>
                    
                    <VoiceButton
                      textToSpeak="Click start scanner to verify the authenticity of your Ayurvedic herb using blockchain technology"
                      type="speak"
                    />
                  </div>
                </div>
              </div>
            ) : (
              /* Provenance Results */
              <div className="space-y-6">
                {/* Success Header */}
                <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-green-500 p-2 rounded-full">
                      <Shield className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-green-800 dark:text-green-200">
                        Authenticity Verified
                      </h3>
                      <p className="text-sm text-green-600 dark:text-green-300">
                        This product is genuine and blockchain-secured
                      </p>
                    </div>
                    <VoiceButton
                      textToSpeak={`Product verified! Batch ${scannedData.batchId} from ${scannedData.farmName} by farmer ${scannedData.farmerName}. Harvested on ${scannedData.harvestDate} in ${scannedData.location}.`}
                      type="speak"
                      className="ml-auto"
                    />
                  </div>
                </div>
                
                {/* Provenance Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="shadow-card">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <MapPin className="h-5 w-5 text-primary" />
                        Farm Details
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <p className="text-sm text-muted-foreground">Farm Name</p>
                        <p className="font-medium">{scannedData.farmName}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Farmer</p>
                        <p className="font-medium">{scannedData.farmerName}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Location</p>
                        <p className="font-medium">{scannedData.location}</p>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="shadow-card">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Calendar className="h-5 w-5 text-accent" />
                        Batch Information
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <p className="text-sm text-muted-foreground">Batch ID</p>
                        <p className="font-mono text-sm bg-muted/50 p-2 rounded">
                          {scannedData.batchId}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Harvest Date</p>
                        <p className="font-medium">{scannedData.harvestDate}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Lab Results</p>
                        <p className="font-medium text-green-600">{scannedData.labTestResults}</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
                
                {/* Certifications */}
                <Card className="shadow-card">
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2">
                      <Award className="h-5 w-5 text-accent" />
                      Certifications
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {scannedData.certifications.map((cert, index) => (
                        <Badge 
                          key={index} 
                          className="bg-accent/20 text-accent-foreground border-accent/30"
                        >
                          {cert}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
                
                {/* Blockchain Info */}
                <Card className="shadow-card">
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2">
                      <LinkIcon className="h-5 w-5 text-primary" />
                      Blockchain Verification
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">Transaction Hash</p>
                      <p className="font-mono text-xs bg-muted/50 p-3 rounded break-all">
                        {scannedData.blockchainHash}
                      </p>
                      <Button variant="outline" size="sm" className="mt-2">
                        <LinkIcon className="h-4 w-4 mr-2" />
                        View on Blockchain Explorer
                      </Button>
                    </div>
                  </CardContent>
                </Card>
                
                <div className="flex gap-3">
                  <Button 
                    onClick={() => setScannedData(null)}
                    variant="outline"
                  >
                    Scan Another
                  </Button>
                  <Button 
                    onClick={handleViewProducts}
                    className="bg-gradient-primary text-primary-foreground shadow-natural hover:opacity-90 transition-smooth"
                  >
                    View Products
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};