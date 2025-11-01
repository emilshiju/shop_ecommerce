import { Link } from 'react-router-dom';
import { ChevronRight, Laptop, Smartphone, Shirt, Home as HomeIcon, Sparkles, Dumbbell, BookOpen, Gamepad2 } from 'lucide-react';
import ProductCard from '@/components/products/ProductCard';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { mockProducts, categories } from '@/lib/mockData';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

const iconMap: Record<string, any> = {
  Laptop,
  Smartphone,
  Shirt,
  Home: HomeIcon,
  Sparkles,
  Dumbbell,
  BookOpen,
  Gamepad2,
};

const Home = () => {
  const banners = [
    {
      title: 'Mega Electronics Sale',
      subtitle: 'Up to 50% off on selected items',
      bg: 'gradient-primary',
    },
    {
      title: 'Fashion Week Special',
      subtitle: 'Trendy styles at amazing prices',
      bg: 'gradient-deal',
    },
    {
      title: 'Home Appliances',
      subtitle: 'Transform your living space',
      bg: 'gradient-hero',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section className="container mx-auto px-4 py-6">
        <Carousel className="w-full">
          <CarouselContent>
            {banners.map((banner, index) => (
              <CarouselItem key={index}>
                <div className={`${banner.bg} rounded-lg p-12 md:p-20 text-center text-white`}>
                  <h1 className="text-4xl md:text-6xl font-bold mb-4">{banner.title}</h1>
                  <p className="text-xl md:text-2xl mb-8 text-white/90">{banner.subtitle}</p>
                  <Button size="lg" variant="secondary">
                    Shop Now <ChevronRight className="ml-2 h-5 w-5" />
                  </Button>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-6">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {categories.map((category) => {
            const Icon = iconMap[category.icon];
            return (
              <Link to="/products" key={category.name}>
                <Card className="p-6 text-center transition-smooth hover:shadow-lg hover:scale-105 cursor-pointer">
                  <Icon className="h-8 w-8 mx-auto mb-3 text-primary" />
                  <p className="text-sm font-medium">{category.name}</p>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Top Deals */}
      <section className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Top Deals</h2>
          <Link to="/products">
            <Button variant="ghost">
              View All <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {mockProducts.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Electronics */}
      <section className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Electronics</h2>
          <Link to="/products">
            <Button variant="ghost">
              View All <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {mockProducts.slice(4, 8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="container mx-auto px-4 py-8">
        <div className="gradient-deal rounded-lg p-12 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Download Our App
          </h2>
          <p className="text-lg mb-6 text-white/90">
            Get exclusive deals and offers on our mobile app
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button size="lg" variant="secondary">
              Download for iOS
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 border-white text-white hover:bg-white/20">
              Download for Android
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
