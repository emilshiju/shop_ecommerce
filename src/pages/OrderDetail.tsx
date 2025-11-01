import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Package, CheckCircle, Download, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

const OrderDetail = () => {
  const { id } = useParams();

  // Mock order data - in real app, fetch based on id
  const order = {
    id: 'ORD001',
    date: '2024-01-15',
    total: 45999,
    status: 'delivered',
    paymentStatus: 'paid',
    deliveryDate: '2024-01-20',
    items: [
      {
        id: '3',
        title: 'Ultra HD 4K Camera',
        description: 'Professional-grade camera with 4K video recording',
        price: 45999,
        quantity: 1,
        image: '/placeholder.svg',
      },
    ],
    address: {
      fullName: 'John Doe',
      mobile: '9876543210',
      street: '123 Main Street, Andheri East',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400001',
    },
    paymentMethod: 'UPI',
    timeline: [
      { status: 'Order Placed', date: '15 Jan, 10:30 AM', completed: true },
      { status: 'Packed', date: '15 Jan, 4:00 PM', completed: true },
      { status: 'Shipped', date: '16 Jan, 9:00 AM', completed: true },
      { status: 'Out for Delivery', date: '20 Jan, 8:00 AM', completed: true },
      { status: 'Delivered', date: '20 Jan, 2:30 PM', completed: true },
    ],
  };

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <Link to="/orders">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Orders
          </Button>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Order Header */}
            <Card className="p-6">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <h1 className="text-2xl font-bold mb-2">Order #{order.id}</h1>
                  <p className="text-muted-foreground">
                    Placed on {new Date(order.date).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </p>
                </div>
                <div className="flex gap-2">
                  {order.status === 'delivered' && (
                    <Badge className="bg-success text-white">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Delivered
                    </Badge>
                  )}
                  <Badge className="bg-success text-white">Paid</Badge>
                </div>
              </div>

              {order.status === 'delivered' && (
                <div className="p-4 bg-success/10 rounded-lg text-success">
                  <p className="font-medium">
                    Your order was delivered on{' '}
                    {new Date(order.deliveryDate).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'long',
                    })}
                  </p>
                </div>
              )}
            </Card>

            {/* Delivery Timeline */}
            <Card className="p-6">
              <h2 className="text-xl font-bold mb-6">Order Timeline</h2>
              <div className="space-y-6">
                {order.timeline.map((step, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          step.completed
                            ? 'bg-success text-success-foreground'
                            : 'bg-muted text-muted-foreground'
                        }`}
                      >
                        <CheckCircle className="h-5 w-5" />
                      </div>
                      {index < order.timeline.length - 1 && (
                        <div
                          className={`w-0.5 h-12 ${
                            step.completed ? 'bg-success' : 'bg-muted'
                          }`}
                        />
                      )}
                    </div>
                    <div className="flex-1 pb-6">
                      <p className={`font-semibold ${step.completed ? '' : 'text-muted-foreground'}`}>
                        {step.status}
                      </p>
                      <p className="text-sm text-muted-foreground">{step.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Order Items */}
            <Card className="p-6">
              <h2 className="text-xl font-bold mb-4">Order Items</h2>
              <div className="space-y-4">
                {order.items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <Link to={`/product/${item.id}`}>
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-24 h-24 object-cover rounded-lg"
                      />
                    </Link>
                    <div className="flex-1">
                      <Link to={`/product/${item.id}`}>
                        <h3 className="font-semibold hover:text-primary transition-smooth">
                          {item.title}
                        </h3>
                      </Link>
                      <p className="text-sm text-muted-foreground mb-2">{item.description}</p>
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                        <p className="font-bold">₹{item.price.toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="space-y-6">
            {/* Order Actions */}
            <Card className="p-6">
              <h2 className="text-lg font-bold mb-4">Order Actions</h2>
              <div className="space-y-2">
                <Button className="w-full" variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Download Invoice
                </Button>
                {order.status === 'delivered' && (
                  <Button className="w-full" variant="outline">
                    Return Order
                  </Button>
                )}
                {order.status === 'processing' && (
                  <Button className="w-full" variant="destructive">
                    <XCircle className="mr-2 h-4 w-4" />
                    Cancel Order
                  </Button>
                )}
              </div>
            </Card>

            {/* Delivery Address */}
            <Card className="p-6">
              <h2 className="text-lg font-bold mb-4">Delivery Address</h2>
              <div className="space-y-1 text-sm">
                <p className="font-semibold">{order.address.fullName}</p>
                <p className="text-muted-foreground">{order.address.street}</p>
                <p className="text-muted-foreground">
                  {order.address.city}, {order.address.state} - {order.address.pincode}
                </p>
                <p className="text-muted-foreground">Mobile: {order.address.mobile}</p>
              </div>
            </Card>

            {/* Payment Details */}
            <Card className="p-6">
              <h2 className="text-lg font-bold mb-4">Payment Summary</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Order Total</span>
                  <span className="font-semibold">₹{order.total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Delivery</span>
                  <span className="font-semibold text-success">FREE</span>
                </div>
                <Separator />
                <div className="flex justify-between text-base">
                  <span className="font-bold">Total Paid</span>
                  <span className="font-bold">₹{order.total.toLocaleString()}</span>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Payment Method</span>
                  <span className="font-semibold">{order.paymentMethod}</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;
