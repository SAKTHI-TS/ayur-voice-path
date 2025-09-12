import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { LanguageSelector } from '@/components/LanguageSelector';
import { useAuthStore } from '@/store/authStore';
import { Leaf, Users, Sprout, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Auth = () => {
  const { t } = useTranslation();
  const { selectedRole, setRole, login } = useAuthStore();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('login');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    phone: '',
    farmLocation: '',
    shippingAddress: ''
  });
  
  const handleRoleChange = (role: 'farmer' | 'customer') => {
    setRole(role);
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mock authentication - in real app, this would call API
    const mockUser = {
      id: '1',
      name: formData.name || 'Demo User',
      email: formData.email,
      role: selectedRole,
      phone: formData.phone,
      farmLocation: selectedRole === 'farmer' ? formData.farmLocation : undefined,
      shippingAddress: selectedRole === 'customer' ? formData.shippingAddress : undefined,
      isApproved: selectedRole === 'farmer' ? true : undefined // Mock approval for demo
    };
    
    login(mockUser);
    
    // Navigate based on role
    if (selectedRole === 'farmer') {
      navigate('/farmer-dashboard');
    } else {
      navigate('/qr-scan');
    }
  };
  
  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
              <Leaf className="h-8 w-8 text-white" />
            </div>
            <div className="text-left">
              <h1 className="text-3xl font-bold text-white">{t('welcome')}</h1>
              <p className="text-white/90 text-sm">{t('tagline')}</p>
            </div>
          </div>
          
          {/* Language Selector */}
          <div className="flex justify-end">
            <LanguageSelector />
          </div>
        </div>
        
        {/* Role Selection */}
        <Card className="bg-white/95 backdrop-blur-md border-white/20 shadow-natural">
          <CardHeader className="text-center pb-4">
            <CardTitle className="text-foreground">{t('selectRole')}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3 mb-6">
              <Button
                variant={selectedRole === 'farmer' ? 'default' : 'outline'}
                onClick={() => handleRoleChange('farmer')}
                className={`h-20 flex-col gap-2 transition-smooth ${
                  selectedRole === 'farmer' 
                    ? 'bg-gradient-primary text-primary-foreground shadow-natural' 
                    : 'hover:bg-accent/50'
                }`}
              >
                <Sprout className="h-6 w-6" />
                <span className="font-medium">{t('farmer')}</span>
              </Button>
              
              <Button
                variant={selectedRole === 'customer' ? 'default' : 'outline'}
                onClick={() => handleRoleChange('customer')}
                className={`h-20 flex-col gap-2 transition-smooth ${
                  selectedRole === 'customer' 
                    ? 'bg-gradient-primary text-primary-foreground shadow-natural' 
                    : 'hover:bg-accent/50'
                }`}
              >
                <Users className="h-6 w-6" />
                <span className="font-medium">{t('customer')}</span>
              </Button>
            </div>
            
            {/* Auth Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-2 bg-muted/50">
                <TabsTrigger value="login">{t('login')}</TabsTrigger>
                <TabsTrigger value="register">{t('register')}</TabsTrigger>
              </TabsList>
              
              <TabsContent value="login" className="space-y-4 mt-4">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">{t('email')}</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      required
                      className="bg-background/50"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="password">{t('password')}</Label>
                    <Input
                      id="password"
                      type="password"
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                      required
                      className="bg-background/50"
                    />
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-primary text-primary-foreground shadow-natural hover:opacity-90 transition-smooth"
                  >
                    <Shield className="h-4 w-4 mr-2" />
                    {t('login')}
                  </Button>
                </form>
              </TabsContent>
              
              <TabsContent value="register" className="space-y-4 mt-4">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <Label htmlFor="name">{t('name')}</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        required
                        className="bg-background/50"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="phone">{t('phone')}</Label>
                      <Input
                        id="phone"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        required
                        className="bg-background/50"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email">{t('email')}</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      required
                      className="bg-background/50"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="password">{t('password')}</Label>
                    <Input
                      id="password"
                      type="password"
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                      required
                      className="bg-background/50"
                    />
                  </div>
                  
                  {/* Role-specific fields */}
                  {selectedRole === 'farmer' && (
                    <div className="space-y-2">
                      <Label htmlFor="farmLocation">{t('farmLocation')}</Label>
                      <Input
                        id="farmLocation"
                        value={formData.farmLocation}
                        onChange={(e) => setFormData({...formData, farmLocation: e.target.value})}
                        required
                        className="bg-background/50"
                      />
                    </div>
                  )}
                  
                  {selectedRole === 'customer' && (
                    <div className="space-y-2">
                      <Label htmlFor="shippingAddress">{t('shippingAddress')}</Label>
                      <Input
                        id="shippingAddress"
                        value={formData.shippingAddress}
                        onChange={(e) => setFormData({...formData, shippingAddress: e.target.value})}
                        required
                        className="bg-background/50"
                      />
                    </div>
                  )}
                  
                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-primary text-primary-foreground shadow-natural hover:opacity-90 transition-smooth"
                  >
                    <Shield className="h-4 w-4 mr-2" />
                    {t('register')}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
        
        <div className="text-center">
          <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
            Blockchain-Secured Platform
          </Badge>
        </div>
      </div>
    </div>
  );
};