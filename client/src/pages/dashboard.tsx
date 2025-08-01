import { useQuery } from "@tanstack/react-query";
import { Header } from "@/components/layout/header";
import { StatisticsCard } from "@/components/ui/statistics-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingUp, CheckCircle, Clock, Users, Package, FileText, UserPlus, BarChart3 } from "lucide-react";
import { Link } from "wouter";

interface DashboardStats {
  totalSales: string;
  paidInvoices: string;
  pendingInvoices: string;
  overdueInvoices: string;
  totalCustomers: number;
  totalProducts: number;
  lowStockProducts: number;
  recentTransactions: Array<{
    id: string;
    customerName: string;
    amount: string;
    date: string;
    status: string;
    invoiceNumber: string;
  }>;
}

export default function Dashboard() {
  const { data: stats, isLoading } = useQuery<DashboardStats>({
    queryKey: ["/api/dashboard/stats"],
  });

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-gray-200 rounded w-1/3"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white rounded-xl p-6 border border-gray-100">
                <div className="h-4 bg-gray-200 rounded w-2/3 mb-4"></div>
                <div className="h-8 bg-gray-200 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Header 
        title="لوحة التحكم" 
        subtitle="نظرة عامة على أداء أعمالك"
        primaryAction={{
          label: "فاتورة جديدة",
          onClick: () => window.location.href = "/invoices",
          icon: FileText
        }}
      />

      <div className="p-6">
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatisticsCard
            title="إجمالي المبيعات"
            value={`${stats?.totalSales || "0"} ر.س`}
            change="+12.5%"
            changeLabel="من الشهر الماضي"
            icon={TrendingUp}
            color="blue"
          />
          <StatisticsCard
            title="الفواتير المدفوعة"
            value={`${stats?.paidInvoices || "0"} ر.س`}
            change="+8.2%"
            changeLabel="من الشهر الماضي"
            icon={CheckCircle}
            color="green"
          />
          <StatisticsCard
            title="الفواتير المعلقة"
            value={`${stats?.pendingInvoices || "0"} ر.س`}
            change="-3.1%"
            changeLabel="من الشهر الماضي"
            icon={Clock}
            color="yellow"
          />
          <StatisticsCard
            title="إجمالي العملاء"
            value={stats?.totalCustomers?.toString() || "0"}
            change="+15"
            changeLabel="عميل جديد"
            icon={Users}
            color="purple"
          />
        </div>

        {/* Charts and Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Recent Transactions */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>آخر المعاملات</CardTitle>
                <Link href="/invoices">
                  <Button variant="ghost" size="sm">عرض الكل</Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {stats?.recentTransactions?.length ? (
                  stats.recentTransactions.map((transaction) => (
                    <div key={transaction.id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center ml-3">
                          <TrendingUp className="w-5 h-5 text-accent" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{transaction.customerName}</p>
                          <p className="text-sm text-gray-500">{transaction.invoiceNumber}</p>
                        </div>
                      </div>
                      <div className="text-left">
                        <p className="font-semibold text-gray-900">{transaction.amount} ر.س</p>
                        <p className="text-sm text-gray-500">
                          {new Date(transaction.date).toLocaleDateString('ar-SA')}
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    لا توجد معاملات حديثة
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle>إحصائيات سريعة</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <Package className="w-8 h-8 text-primary mx-auto mb-2" />
                  <p className="text-2xl font-bold text-gray-900">{stats?.totalProducts || 0}</p>
                  <p className="text-sm text-gray-600">إجمالي المنتجات</p>
                </div>
                <div className="text-center p-4 bg-red-50 rounded-lg">
                  <Clock className="w-8 h-8 text-destructive mx-auto mb-2" />
                  <p className="text-2xl font-bold text-gray-900">{stats?.lowStockProducts || 0}</p>
                  <p className="text-sm text-gray-600">مخزون منخفض</p>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <CheckCircle className="w-8 h-8 text-accent mx-auto mb-2" />
                  <p className="text-2xl font-bold text-gray-900">
                    {stats?.overdueInvoices ? parseFloat(stats.overdueInvoices).toFixed(0) : 0}
                  </p>
                  <p className="text-sm text-gray-600">فواتير متأخرة</p>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <Users className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-gray-900">{stats?.totalCustomers || 0}</p>
                  <p className="text-sm text-gray-600">العملاء</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>الإجراءات السريعة</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Link href="/invoices">
                <Button variant="outline" className="w-full p-4 h-auto flex flex-col items-center space-y-2">
                  <FileText className="w-8 h-8 text-primary" />
                  <span className="text-sm font-medium">فاتورة جديدة</span>
                </Button>
              </Link>
              <Link href="/products">
                <Button variant="outline" className="w-full p-4 h-auto flex flex-col items-center space-y-2">
                  <Package className="w-8 h-8 text-primary" />
                  <span className="text-sm font-medium">إضافة منتج</span>
                </Button>
              </Link>
              <Link href="/customers">
                <Button variant="outline" className="w-full p-4 h-auto flex flex-col items-center space-y-2">
                  <UserPlus className="w-8 h-8 text-primary" />
                  <span className="text-sm font-medium">عميل جديد</span>
                </Button>
              </Link>
              <Link href="/reports">
                <Button variant="outline" className="w-full p-4 h-auto flex flex-col items-center space-y-2">
                  <BarChart3 className="w-8 h-8 text-primary" />
                  <span className="text-sm font-medium">عرض التقارير</span>
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
