import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, CheckCircle, Clock, Circle } from "lucide-react";
import type { OrderWithCustomer } from "@shared/schema";

export default function OrderTracking() {
  const [searchQuery, setSearchQuery] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const { data: orders, isLoading, refetch } = useQuery({
    queryKey: ["/api/orders/search", searchQuery],
    enabled: false,
  });

  const handleSearch = () => {
    if (searchQuery.trim()) {
      setHasSearched(true);
      refetch();
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "received":
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case "shipped":
        return <Clock className="h-4 w-4 text-purple-500" />;
      case "drying":
        return <Clock className="h-4 w-4 text-orange-500" />;
      case "making":
        return <Clock className="h-4 w-4 text-blue-500" />;
      default:
        return <Circle className="h-4 w-4 text-gray-300" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "making":
        return "bg-blue-100 text-blue-800";
      case "drying":
        return "bg-orange-100 text-orange-800";
      case "shipped":
        return "bg-purple-100 text-purple-800";
      case "received":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "making":
        return "Making";
      case "drying":
        return "Drying";
      case "shipped":
        return "Shipped";
      case "received":
        return "Received";
      default:
        return status;
    }
  };

  const getOrderTimeline = (status: string) => {
    const steps = [
      { 
        name: "Order Placed", 
        completed: true,
        description: "Your order has been received and payment confirmed"
      },
      { 
        name: "Making", 
        completed: ["making", "drying", "shipped", "received"].includes(status),
        description: "Your pagri is being handcrafted by our skilled artisans"
      },
      { 
        name: "Drying", 
        completed: ["drying", "shipped", "received"].includes(status),
        description: "Your pagri is being dried and prepared for final touches"
      },
      { 
        name: "Shipped", 
        completed: ["shipped", "received"].includes(status),
        description: "Your pagri has been shipped and is on its way to you"
      },
      { 
        name: "Received", 
        completed: status === "received",
        description: "Your pagri has been delivered successfully"
      },
    ];

    return steps;
  };

  return (
    <div className="container mx-auto px-4">
      <h3 className="text-3xl font-bold text-center mb-12 text-pakistan-600">Track Your Orders</h3>
      
      <div className="max-w-4xl mx-auto">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Order Tracking</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Enter Order ID or Phone Number
              </label>
              <div className="flex space-x-4">
                <Input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Order ID: TP001234 or Phone: +92 300 1234567"
                  data-testid="input-search-orders"
                  className="flex-1"
                />
                <Button
                  onClick={handleSearch}
                  disabled={isLoading}
                  data-testid="button-search-orders"
                  className="bg-pakistan-600 hover:bg-pakistan-700"
                >
                  <Search className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Loading State */}
            {isLoading && (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-pakistan-600 mx-auto"></div>
                <p className="mt-2 text-gray-600">Searching orders...</p>
              </div>
            )}

            {/* No Results */}
            {hasSearched && !isLoading && (!orders || (Array.isArray(orders) && orders.length === 0)) && (
              <div className="text-center py-8">
                <p className="text-gray-600">No orders found. Please check your Order ID or phone number.</p>
              </div>
            )}

            {/* Order Results */}
            {orders && Array.isArray(orders) && orders.length > 0 && (
              <div className="space-y-6">
                {orders.map((order: OrderWithCustomer) => (
                  <Card key={order.id} className="border border-gray-200" data-testid={`card-order-${order.id}`}>
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h4 className="text-xl font-semibold text-pakistan-600" data-testid={`text-order-id-${order.id}`}>
                            Order #{order.id}
                          </h4>
                          <p className="text-gray-600">Placed on {new Date(order.createdAt!).toLocaleDateString()}</p>
                        </div>
                        <Badge className={getStatusColor(order.status)} data-testid={`badge-order-status-${order.id}`}>
                          {getStatusLabel(order.status)}
                        </Badge>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h5 className="font-semibold mb-2">Order Details</h5>
                          <ul className="space-y-1 text-sm text-gray-600">
                            <li data-testid={`text-order-color-${order.id}`}>Color: {order.color}</li>
                            <li data-testid={`text-order-size-${order.id}`}>Size: {order.size}</li>
                            <li data-testid={`text-order-fabric-${order.id}`}>Fabric: {order.fabric}</li>
                            <li data-testid={`text-order-total-${order.id}`}>Total: PKR {order.totalPrice.toLocaleString()}</li>
                            <li data-testid={`text-order-advance-${order.id}`}>Advance Paid: PKR {order.advancePayment.toLocaleString()}</li>
                          </ul>
                        </div>
                        <div>
                          <h5 className="font-semibold mb-2">Order Timeline</h5>
                          <div className="space-y-3">
                            {getOrderTimeline(order.status).map((step, index) => (
                              <div key={index} className="flex items-start space-x-3">
                                <div className="flex-shrink-0 mt-0.5">
                                  {step.completed ? (
                                    <CheckCircle className="h-5 w-5 text-green-500" />
                                  ) : (
                                    <Circle className="h-5 w-5 text-gray-300" />
                                  )}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className={`text-sm font-medium ${step.completed ? "text-gray-900" : "text-gray-400"}`}>
                                    {step.name}
                                  </p>
                                  <p className={`text-xs ${step.completed ? "text-gray-600" : "text-gray-400"}`}>
                                    {step.description}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
