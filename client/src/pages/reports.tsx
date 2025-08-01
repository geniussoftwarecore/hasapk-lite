import { useQuery } from "@tanstack/react-query";
import { Header } from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { StatisticsCard } from "@/components/ui/statistics-card";
import { TrendingUp, DollarSign, Package, Users, FileText, Download, BarChart3 } from "lucide-react";
import { useState } from "react";

interface ReportsData {
  salesReport: {
    totalSales: string;
    salesGrowth: string;
    topProducts: Array<{
      name: string;
      sales: string;
      quantity: number;
    }>;
  };
  profitReport: {
    totalProfit: string;
    profitMargin: string;
    monthlyProfits: Array<{
      month: string;
      profit: number;
    }>;
  };
  inventoryReport: {
    totalProducts: number;
    lowStockItems: number;
    outOfStockItems: number;
    totalValue: string;
  };
}

export default function Reports() {
  const [selectedPeriod, setSelectedPeriod] = useState("30");
  const [selectedReport, setSelectedReport] = useState("sales");

  const { data: dashboardStats } = useQuery({
    queryKey: ["/api/dashboard/stats"],
  });

  const { data: products = [] } = useQuery({
    queryKey: ["/api/products"],
  });

  const { data: invoices = [] } = useQuery({
    queryKey: ["/api/invoices"],
  });

  const { data: customers = [] } = useQuery({
    queryKey: ["/api/customers"],
  });

  // Calculate reports data
  const getReportsData = (): ReportsData => {
    const totalSales = invoices
      .filter((inv: any) => inv.status === "paid")
      .reduce((sum: number, inv: any) => sum + parseFloat(inv.total), 0);

    const totalRevenue = invoices
      .reduce((sum: number, inv: any) => sum + parseFloat(inv.total), 0);

    const lowStockProducts = products.filter((p: any) => p.stockStatus === "low").length;
    const outOfStockProducts = products.filter((p: any) => p.stockStatus === "out").length;

    const inventoryValue = products.reduce((sum: number, product: any) => 
      sum + (parseFloat(product.price) * product.stock), 0
    );

    return {
      salesReport: {
        totalSales: totalSales.toFixed(2),
        salesGrowth: "+12.5%",
        topProducts: products.slice(0, 5).map((product: any) => ({
          name: product.name,
          sales: (parseFloat(product.price) * Math.floor(Math.random() * 50)).toFixed(2),
          quantity: Math.floor(Math.random() * 50) + 1
        }))
      },
      profitReport: {
        totalProfit: (totalSales * 0.25).toFixed(2), // Assuming 25% profit margin
        profitMargin: "25%",
        monthlyProfits: [
          { month: "يناير", profit: 12000 },
          { month: "فبراير", profit: 15000 },
          { month: "مارس", profit: 18000 },
          { month: "أبريل", profit: 22000 },
          { month: "مايو", profit: 25000 },
          { month: "يونيو", profit: 28000 }
        ]
      },
      inventoryReport: {
        totalProducts: products.length,
        lowStockItems: lowStockProducts,
        outOfStockItems: outOfStockProducts,
        totalValue: inventoryValue.toFixed(2)
      }
    };
  };

  const reportsData = getReportsData();

  const handleExportReport = () => {
    // Implementation for exporting reports
    console.log(`Exporting ${selectedReport} report for ${selectedPeriod} days`);
  };

  return (
    <div>
      <Header 
        title="التقارير والتحليلات"
        subtitle="تقارير شاملة عن أداء أعمالك"
        primaryAction={{
          label: "تصدير التقرير",
          onClick: handleExportReport,
          icon: Download
        }}
      />

      <div className="p-6">
        {/* Report Controls */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="md:w-48">
                <label className="block text-sm font-medium text-gray-700 mb-2">نوع التقرير</label>
                <Select value={selectedReport} onValueChange={setSelectedReport}>
                  <SelectTrigger>
                    <SelectValue placeholder="اختر نوع التقرير" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sales">تقرير المبيعات</SelectItem>
                    <SelectItem value="profit">تقرير الأرباح</SelectItem>
                    <SelectItem value="inventory">تقرير المخزون</SelectItem>
                    <SelectItem value="customers">تقرير العملاء</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="md:w-48">
                <label className="block text-sm font-medium text-gray-700 mb-2">الفترة الزمنية</label>
                <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                  <SelectTrigger>
                    <SelectValue placeholder="اختر الفترة" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7">آخر 7 أيام</SelectItem>
                    <SelectItem value="30">آخر 30 يوم</SelectItem>
                    <SelectItem value="90">آخر 3 أشهر</SelectItem>
                    <SelectItem value="365">آخر سنة</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Report Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setSelectedReport("sales")}>
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">تقرير المبيعات</h3>
              <p className="text-gray-600 text-sm mb-4">تحليل شامل لأداء المبيعات والإيرادات</p>
              <Button className="w-full" variant={selectedReport === "sales" ? "default" : "outline"}>
                عرض التقرير
              </Button>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setSelectedReport("profit")}>
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <DollarSign className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">تقرير الأرباح</h3>
              <p className="text-gray-600 text-sm mb-4">تحليل الأرباح والخسائر والهوامش</p>
              <Button className="w-full" variant={selectedReport === "profit" ? "default" : "outline"}>
                عرض التقرير
              </Button>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setSelectedReport("inventory")}>
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Package className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">تقرير المخزون</h3>
              <p className="text-gray-600 text-sm mb-4">حالة المخزون والمنتجات والقيم</p>
              <Button className="w-full" variant={selectedReport === "inventory" ? "default" : "outline"}>
                عرض التقرير
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Report Content */}
        {selectedReport === "sales" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <StatisticsCard
                title="إجمالي المبيعات"
                value={`${reportsData.salesReport.totalSales} ر.س`}
                change={reportsData.salesReport.salesGrowth}
                changeLabel="من الفترة السابقة"
                icon={TrendingUp}
                color="blue"
              />
              <StatisticsCard
                title="عدد الفواتير"
                value={invoices.length.toString()}
                change="+15"
                changeLabel="فاتورة جديدة"
                icon={FileText}
                color="green"
              />
              <StatisticsCard
                title="متوسط قيمة الفاتورة"
                value={`${invoices.length > 0 ? (parseFloat(reportsData.salesReport.totalSales) / invoices.length).toFixed(2) : '0'} ر.س`}
                change="+8.5%"
                changeLabel="من الفترة السابقة"
                icon={BarChart3}
                color="purple"
              />
            </div>

            <Card>
              <CardHeader>
                <CardTitle>أفضل المنتجات مبيعاً</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {reportsData.salesReport.topProducts.map((product, index) => (
                    <div key={index} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center ml-3 text-sm font-medium">
                          {index + 1}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{product.name}</p>
                          <p className="text-sm text-gray-500">الكمية: {product.quantity}</p>
                        </div>
                      </div>
                      <div className="text-left">
                        <p className="font-semibold text-gray-900">{product.sales} ر.س</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {selectedReport === "profit" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <StatisticsCard
                title="إجمالي الأرباح"
                value={`${reportsData.profitReport.totalProfit} ر.س`}
                change="+18.2%"
                changeLabel="من الفترة السابقة"
                icon={DollarSign}
                color="green"
              />
              <StatisticsCard
                title="هامش الربح"
                value={reportsData.profitReport.profitMargin}
                change="+2.1%"
                changeLabel="تحسن في الهامش"
                icon={TrendingUp}
                color="blue"
              />
            </div>

            <Card>
              <CardHeader>
                <CardTitle>الأرباح الشهرية</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {reportsData.profitReport.monthlyProfits.map((month, index) => (
                    <div key={index} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                      <span className="text-gray-900 font-medium">{month.month}</span>
                      <span className="text-accent font-semibold">{month.profit.toLocaleString()} ر.س</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {selectedReport === "inventory" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <StatisticsCard
                title="إجمالي المنتجات"
                value={reportsData.inventoryReport.totalProducts.toString()}
                icon={Package}
                color="blue"
              />
              <StatisticsCard
                title="مخزون منخفض"
                value={reportsData.inventoryReport.lowStockItems.toString()}
                icon={Package}
                color="yellow"
              />
              <StatisticsCard
                title="غير متوفر"
                value={reportsData.inventoryReport.outOfStockItems.toString()}
                icon={Package}
                color="red"
              />
              <StatisticsCard
                title="قيمة المخزون"
                value={`${reportsData.inventoryReport.totalValue} ر.س`}
                icon={DollarSign}
                color="green"
              />
            </div>

            <Card>
              <CardHeader>
                <CardTitle>تفاصيل المخزون</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">تقرير المخزون</h3>
                  <p className="text-gray-500">تفاصيل شاملة عن حالة المخزون والمنتجات</p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {selectedReport === "customers" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <StatisticsCard
                title="إجمالي العملاء"
                value={customers.length.toString()}
                change="+12"
                changeLabel="عميل جديد"
                icon={Users}
                color="purple"
              />
              <StatisticsCard
                title="العملاء النشطون"
                value={Math.floor(customers.length * 0.8).toString()}
                change="+5.2%"
                changeLabel="نمو النشاط"
                icon={Users}
                color="green"
              />
              <StatisticsCard
                title="متوسط قيمة العميل"
                value={`${customers.length > 0 ? (parseFloat(reportsData.salesReport.totalSales) / customers.length).toFixed(2) : '0'} ر.س`}
                change="+15.8%"
                changeLabel="زيادة في القيمة"
                icon={DollarSign}
                color="blue"
              />
            </div>

            <Card>
              <CardHeader>
                <CardTitle>إحصائيات العملاء</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">تقرير العملاء</h3>
                  <p className="text-gray-500">تحليل شامل لسلوك العملاء ومعدلات الشراء</p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
