import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Filter, Eye, RefreshCw } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { OrderWithCustomer } from "@shared/schema";

export default function OrderManagement() {
  const { toast } = useToast();
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  const { data: orders, isLoading } = useQuery({
    queryKey: ["/api/orders"],
    refetchInterval: 5000, // Refetch every 5 seconds for better real-time updates
    staleTime: 0, // Always consider data stale to force fresh requests
    gcTime: 0, // Don't cache data
  });



  const updateStatusMutation = useMutation({
    mutationFn: async ({ orderId, status }: { orderId: string; status: string }) => {
      const response = await apiRequest("PATCH", `/api/orders/${orderId}/status`, { status });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/orders"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
      toast({
        title: "Status Updated",
        description: "Order status has been updated successfully.",
      });
      setSelectedOrderId(null);
    },
    onError: (error) => {
      toast({
        title: "Update Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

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

  const getNextStatus = (currentStatus: string) => {
    switch (currentStatus) {
      case "making":
        return "drying";
      case "drying":
        return "shipped";
      case "shipped":
        return "received";
      default:
        return null;
    }
  };

  const handleStatusUpdate = (orderId: string, newStatus: string) => {
    updateStatusMutation.mutate({ orderId, status: newStatus });
  };

  if (isLoading) {
    return (
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Recent Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="animate-pulse border border-gray-200 rounded-lg p-4">
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  const orderList = Array.isArray(orders) ? orders : [];

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="text-xl font-bold text-pakistan-600">Order Management & Tracking</CardTitle>
          <div className="flex space-x-2">
            <Button 
              size="sm"
              className="bg-pakistan-600 hover:bg-pakistan-700"
              data-testid="button-new-order"
            >
              <Plus className="h-4 w-4 mr-1" />
              New Order
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              data-testid="button-filter-orders"
            >
              <Filter className="h-4 w-4 mr-1" />
              Filter
            </Button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent>
        {orderList.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-600">No orders found.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {orderList.map((order: OrderWithCustomer) => (
              <div 
                key={order.id} 
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                data-testid={`order-card-${order.id}`}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h4 className="font-semibold text-pakistan-600" data-testid={`order-id-${order.id}`}>
                        Order #{order.id}
                      </h4>
                      <Badge className={getStatusColor(order.status)} data-testid={`order-status-${order.id}`}>
                        {getStatusLabel(order.status)}
                      </Badge>
                    </div>
                    <div className="grid md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-gray-600">Customer</p>
                        <p className="font-medium" data-testid={`customer-name-${order.id}`}>
                          {order.customer.name}
                        </p>
                        <p className="text-gray-500" data-testid={`customer-phone-${order.id}`}>
                          {order.customer.phone}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-600">Specifications</p>
                        <p data-testid={`order-specs-${order.id}`}>
                          {order.color} {order.fabric}
                        </p>
                        <p>{order.size}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Payment</p>
                        <p className="font-medium" data-testid={`order-total-${order.id}`}>
                          PKR {order.totalPrice.toLocaleString()}
                        </p>
                        <p className="text-green-600" data-testid={`order-advance-${order.id}`}>
                          Advance: PKR {order.advancePayment.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col space-y-2 ml-4">
                    {selectedOrderId === order.id ? (
                      <div className="space-y-2">
                        <Select
                          onValueChange={(value) => handleStatusUpdate(order.id, value)}
                          disabled={updateStatusMutation.isPending}
                        >
                          <SelectTrigger className="w-32" data-testid={`select-status-${order.id}`}>
                            <SelectValue placeholder="Status" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="making">Making</SelectItem>
                            <SelectItem value="drying">Drying</SelectItem>
                            <SelectItem value="shipped">Shipped</SelectItem>
                            <SelectItem value="received">Received</SelectItem>
                          </SelectContent>
                        </Select>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedOrderId(null)}
                          data-testid={`button-cancel-update-${order.id}`}
                        >
                          Cancel
                        </Button>
                      </div>
                    ) : (
                      <>
                        {getNextStatus(order.status) ? (
                          <Button
                            size="sm"
                            className="bg-pakistan-600 hover:bg-pakistan-700"
                            onClick={() => handleStatusUpdate(order.id, getNextStatus(order.status)!)}
                            disabled={updateStatusMutation.isPending}
                            data-testid={`button-next-status-${order.id}`}
                          >
                            <RefreshCw className="h-3 w-3 mr-1" />
                            Move to {getStatusLabel(getNextStatus(order.status)!)}
                          </Button>
                        ) : (
                          <Button
                            size="sm"
                            variant="outline"
                            disabled
                            data-testid={`button-completed-${order.id}`}
                          >
                            Order Complete
                          </Button>
                        )}
                        <Button
                          size="sm"
                          className="bg-cultural-gold hover:bg-yellow-500 text-pakistan-600"
                          onClick={() => setSelectedOrderId(order.id)}
                          data-testid={`button-custom-status-${order.id}`}
                        >
                          <RefreshCw className="h-3 w-3 mr-1" />
                          Custom Status
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          data-testid={`button-view-details-${order.id}`}
                        >
                          <Eye className="h-3 w-3 mr-1" />
                          View Details
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}