import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { LanguageSelector } from '@/components/LanguageSelector';
import { VoiceButton } from '@/components/VoiceButton';
import { useAuthStore } from '@/store/authStore';
import { 
  Search, 
  ShoppingCart, 
  Star,
  Leaf,
  Filter,
  ArrowLeft,
  Eye
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  rating: number;
  category: string;
  image: string;
  farmName: string;
  certifications: string[];
  batchId: string;
}

export const ProductCatalog = () => {
  const { t } = useTranslation();
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [cart, setCart] = useState<{[key: string]: number}>({});
  
  // Mock product data
  const [products] = useState<Product[]>([
    {
      id: '1',
      name: 'Organic Turmeric Powder',
      description: 'Pure organic turmeric powder with high curcumin content',
      price: 299,
      stock: 15,
      rating: 4.8,
      category: 'powder',
      image: '/placeholder.svg',
      farmName: 'Green Valley Farm',
      certifications: ['Organic', 'AYUSH Certified'],
      batchId: 'TUL-2024-001'
    },
    {
      id: '2',
      name: 'Ashwagandha Root Extract',
      description: 'Premium quality ashwagandha root extract for stress relief',
      price: 599,
      stock: 8,
      rating: 4.9,
      category: 'extract',
      image: '/placeholder.svg',
      farmName: 'Himalayan Herbs',
      certifications: ['Organic', 'Fair Trade'],
      batchId: 'ASH-2024-002'
    },
    {
      id: '3',
      name: 'Brahmi Leaf Powder',
      description: 'Fresh brahmi leaves ground to fine powder for cognitive health',
      price: 399,
      stock: 12,
      rating: 4.7,
      category: 'powder',
      image: '/placeholder.svg',
      farmName: 'Kerala Naturals',
      certifications: ['Organic'],
      batchId: 'BRA-2024-003'
    },
    {
      id: '4',
      name: 'Neem Oil Extract',
      description: 'Pure cold-pressed neem oil for skin and hair care',
      price: 199,
      stock: 20,
      rating: 4.6,
      category: 'oil',
      image: '/placeholder.svg',
      farmName: 'Rajasthan Organics',
      certifications: ['Organic', 'Cruelty Free'],
      batchId: 'NEE-2024-004'
    }
  ]);
  
  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'powder', label: 'Powders' },
    { value: 'extract', label: 'Extracts' },
    { value: 'oil', label: 'Oils' },
    { value: 'capsule', label: 'Capsules' }
  ];
  
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });
  
  const handleAddToCart = (productId: string) => {
    setCart(prev => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1
    }));
  };
  
  const handleVoiceSearch = (text: string) => {
    setSearchQuery(text);
  };
  
  const getTotalCartItems = () => {
    return Object.values(cart).reduce((sum, qty) => sum + qty, 0);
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
              <Leaf className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold">{t('productCatalog')}</h1>
              <p className="text-sm text-muted-foreground">Verified Ayurvedic herbs</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="relative">
              <Button variant="outline" onClick={() => navigate('/orders')}>
                <ShoppingCart className="h-4 w-4" />
                {getTotalCartItems() > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center bg-primary text-primary-foreground">
                    {getTotalCartItems()}
                  </Badge>
                )}
              </Button>
            </div>
            <LanguageSelector />
            <Button variant="outline" onClick={logout}>
              {t('logout')}
            </Button>
          </div>
        </div>
      </header>
      
      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Search and Filters */}
        <Card className="shadow-card">
          <CardContent className="pt-6">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search herbs, powders, extracts..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <VoiceButton
                onSpeechResult={handleVoiceSearch}
                type="listen"
              />
              
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-full lg:w-48">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.value} value={category.value}>
                      {category.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              <VoiceButton
                textToSpeak={`Showing ${filteredProducts.length} products. ${searchQuery ? `Filtered by search: ${searchQuery}` : ''}`}
                type="speak"
              />
            </div>
          </CardContent>
        </Card>
        
        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="shadow-card hover:shadow-natural transition-smooth">
              <CardHeader className="pb-3">
                <div className="aspect-square bg-muted/50 rounded-lg mb-3 flex items-center justify-center">
                  <Leaf className="h-16 w-16 text-muted-foreground" />
                </div>
                <div className="space-y-2">
                  <CardTitle className="text-lg">{product.name}</CardTitle>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm ml-1">{product.rating}</span>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {product.farmName}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <CardDescription className="text-sm">
                  {product.description}
                </CardDescription>
                
                {/* Certifications */}
                <div className="flex flex-wrap gap-1">
                  {product.certifications.map((cert, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {cert}
                    </Badge>
                  ))}
                </div>
                
                {/* Price and Stock */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold">₹{product.price}</span>
                    <p className="text-sm text-muted-foreground">
                      Stock: {product.stock} units
                    </p>
                  </div>
                  
                  <Badge 
                    className="bg-primary/20 text-primary border-primary/30"
                  >
                    {product.batchId}
                  </Badge>
                </div>
                
                {/* Action Buttons */}
                <div className="flex gap-2">
                  <Button
                    onClick={() => handleAddToCart(product.id)}
                    disabled={product.stock === 0}
                    className="flex-1 bg-gradient-primary text-primary-foreground shadow-natural hover:opacity-90 transition-smooth"
                  >
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    {t('addToCart')}
                    {cart[product.id] && (
                      <Badge className="ml-2 bg-primary-foreground text-primary">
                        {cart[product.id]}
                      </Badge>
                    )}
                  </Button>
                  
                  <Button variant="outline" size="icon">
                    <Eye className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <Card className="shadow-card">
            <CardContent className="pt-12 pb-12 text-center">
              <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No products found</h3>
              <p className="text-muted-foreground mb-4">
                Try adjusting your search or filter criteria
              </p>
              <Button 
                variant="outline" 
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
              >
                Clear Filters
              </Button>
            </CardContent>
          </Card>
        )}
        
        {/* Cart Summary */}
        {getTotalCartItems() > 0 && (
          <Card className="shadow-card bg-gradient-secondary border-accent/30">
            <CardContent className="pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium">Cart Summary</h3>
                  <p className="text-sm opacity-80">{getTotalCartItems()} items added</p>
                </div>
                <Button 
                  onClick={() => navigate('/orders')}
                  className="bg-gradient-primary text-primary-foreground shadow-natural hover:opacity-90 transition-smooth"
                >
                  {t('checkout')}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};