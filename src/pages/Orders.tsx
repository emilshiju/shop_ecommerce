import { Link } from 'react-router-dom';
import { Package, Clock, Truck, CheckCircle, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Order } from '@/types';

const mockOrders: Order[] = [
  {
    id: 'ORD001',
    date: '2024-01-15',
    total: 45999,
    status: 'delivered',
    paymentStatus: 'paid',
    items: [
      {
        id: '3',
        title: 'Ultra HD 4K Camera',
        description: 'Professional camera',
        price: 45999,
        rating: 4.7,
        reviews: 432,
        image: '/placeholder.svg',
        images: ['/placeholder.svg'],
        category: 'Cameras',
        brand: 'SnapPro',
        inStock: true,
        quantity: 1,
      },
    ],
    address: {
      id: '1',
      fullName: 'John Doe',
      mobile: '9876543210',
      pincode: '400001',
      street: '123 Main Street',
      city: 'Mumbai',
      state: 'Maharashtra',
      isDefault: true,
    },
    paymentMethod: 'UPI',
  },
  {
    id: 'ORD002',
    date: '2024-01-20',
    total: 6498,
    status: 'shipped',
    paymentStatus: 'paid',
    items: [
      {
        id: '1',
        title: 'Premium Wireless Headphones',
        description: 'High-quality headphones',
        price: 2999,
        rating: 4.5,
        reviews: 1289,
        image: '/placeholder.svg',
        images: ['/placeholder.svg'],
        category: 'Electronics',
        brand: 'TechSound',
        inStock: true,
        quantity: 1,
      },
      {
        id: '2',
        title: 'Smart Fitness Watch',
        description: 'Advanced smartwatch',
        price: 3499,
        rating: 4.3,
        reviews: 856,
        image: '/placeholder.svg',
        images: ['/placeholder.svg'],
        category: 'Wearables',
        brand: 'FitTech',
        inStock: true,
        quantity: 1,
      },
    ],
    address: {
      id: '1',
      fullName: 'John Doe',
      mobile: '9876543210',
      pincode: '400001',
      street: '123 Main Street',
      city: 'Mumbai',
      state: 'Maharashtra',
      isDefault: true,
    },
    paymentMethod: 'Credit Card',
  },
  {
    id: 'ORD003',
    date: '2024-01-22',
    total: 8999,
    status: 'processing',
    paymentStatus: 'paid',
    items: [
      {
        id: '7',
        title: 'Ergonomic Office Chair',
        description: 'Premium office chair',
        price: 8999,
        rating: 4.5,
        reviews: 892,
        image: '/placeholder.svg',
        images: ['/placeholder.svg'],
        category: 'Furniture',
        brand: 'ComfortPlus',
        inStock: true,
        quantity: 1,
      },
    ],
    address: {
      id: '1',
      fullName: 'John Doe',
      mobile: '9876543210',
      pincode: '400001',
      street: '123 Main Street',
      city: 'Mumbai',
      state: 'Maharashtra',
      isDefault: true,
    },
    paymentMethod: 'COD',
  },
];

const statusConfig = {
  processing: { icon: Clock, label: 'Processing', color: 'bg-yellow-500' },
  packed: { icon: Package, label: 'Packed', color: 'bg-blue-500' },
  shipped: { icon: Truck, label: 'Shipped', color: 'bg-purple-500' },
  out_for_delivery: { icon: Truck, label: 'Out for Delivery', color: 'bg-indigo-500' },
  delivered: { icon: CheckCircle, label: 'Delivered', color: 'bg-success' },
  cancelled: { icon: XCircle, label: 'Cancelled', color: 'bg-destructive' },
};

const paymentStatusConfig = {
  paid: { label: 'Paid', color: 'bg-success' },
  pending: { label: 'Pending', color: 'bg-yellow-500' },
  refunded: { label: 'Refunded', color: 'bg-blue-500' },
};

const Orders = () => {
  const filterOrders = (status?: string) => {
    if (!status) return mockOrders;
    return mockOrders.filter((order) => order.status === status);
  };

  const OrderCard = ({ order }: { order: Order }) => {
    const StatusIcon = statusConfig[order.status].icon;

    return (
      <Card className="p-6 hover:shadow-lg transition-smooth">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex gap-2">
            {order.items.slice(0, 3).map((item) => (
              <img
                key={item.id}
                src={item.image}
                alt={item.title}
                className="w-20 h-20 object-cover rounded-lg"
              />
            ))}
          </div>

          <div className="flex-1">
            <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
              <div>
                <h3 className="font-bold text-lg mb-1">Order #{order.id}</h3>
                <p className="text-sm text-muted-foreground">
                  Placed on {new Date(order.date).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge className={`${statusConfig[order.status].color} text-white`}>
                  <StatusIcon className="h-3 w-3 mr-1" />
                  {statusConfig[order.status].label}
                </Badge>
                <Badge className={`${paymentStatusConfig[order.paymentStatus].color} text-white`}>
                  {paymentStatusConfig[order.paymentStatus].label}
                </Badge>
              </div>
            </div>

            <div className="mb-4">
              <p className="text-sm text-muted-foreground mb-1">
                {order.items.length} item{order.items.length > 1 ? 's' : ''}
              </p>
              <p className="text-xl font-bold">₹{order.total.toLocaleString()}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              <Link to={`/orders/${order.id}`}>
                <Button variant="outline" size="sm">
                  View Details
                </Button>
              </Link>
              {order.status === 'delivered' && (
                <Button variant="outline" size="sm">
                  Download Invoice
                </Button>
              )}
              {order.status === 'processing' && (
                <Button variant="outline" size="sm">
                  Cancel Order
                </Button>
              )}
            </div>
          </div>
        </div>
      </Card>
    );
  };

  if (mockOrders.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Package className="h-24 w-24 mx-auto mb-4 text-muted-foreground" />
          <h1 className="text-2xl font-bold mb-2">No orders yet</h1>
          <p className="text-muted-foreground mb-6">Start shopping to see your orders here</p>
          <Link to="/products">
            <Button>Browse Products</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">My Orders</h1>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="all">All Orders</TabsTrigger>
            <TabsTrigger value="delivered">Delivered</TabsTrigger>
            <TabsTrigger value="shipped">In Transit</TabsTrigger>
            <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            {filterOrders().map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </TabsContent>

          <TabsContent value="delivered" className="space-y-4">
            {filterOrders('delivered').map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </TabsContent>

          <TabsContent value="shipped" className="space-y-4">
            {filterOrders('shipped').map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </TabsContent>

          <TabsContent value="cancelled" className="space-y-4">
            {filterOrders('cancelled').map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Orders;
