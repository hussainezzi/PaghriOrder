import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { ShoppingBag, Clock, CheckCircle, TrendingUp } from "lucide-react";

export default function DashboardStats() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ["/api/stats"],
    refetchInterval: 30000, // Refetch every 30 seconds
  });

  if (isLoading) {
    return (
      <div className="bg-white p-6 border-b">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="h-20 bg-gray-200 rounded"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const statsData = stats as any || {};
  const statCards = [
    {
      title: "Total Orders",
      value: statsData.totalOrders || 0,
      icon: ShoppingBag,
      bgColor: "bg-pakistan-50",
      iconColor: "text-pakistan-500",
      testId: "stat-total-orders",
    },
    {
      title: "In Progress",
      value: (statsData.makingOrders || 0) + (statsData.dryingOrders || 0),
      icon: Clock,
      bgColor: "bg-yellow-50",
      iconColor: "text-yellow-500",
      testId: "stat-in-progress-orders",
    },
    {
      title: "Completed",
      value: statsData.receivedOrders || 0,
      icon: CheckCircle,
      bgColor: "bg-green-50",
      iconColor: "text-green-500",
      testId: "stat-completed-orders",
    },
    {
      title: "Revenue",
      value: `PKR ${((statsData.revenue || 0) / 1000).toFixed(0)}K`,
      icon: TrendingUp,
      bgColor: "bg-blue-50",
      iconColor: "text-blue-500",
      testId: "stat-revenue",
    },
  ];

  return (
    <div className="bg-white p-6 border-b">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {statCards.map((stat) => (
            <Card key={stat.title} className={stat.bgColor}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">{stat.title}</p>
                    <p 
                      className="text-3xl font-bold text-pakistan-600" 
                      data-testid={stat.testId}
                    >
                      {stat.value}
                    </p>
                  </div>
                  <stat.icon className={`${stat.iconColor} text-2xl h-8 w-8`} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
