import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Header } from "@/components/layout/header";
import { DataTable } from "@/components/ui/data-table";
import { InvoiceForm } from "@/components/forms/invoice-form";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, Eye, Printer, Download, Search, FileText, CheckCircle, Clock, XCircle } from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { type InvoiceWithItems, type Customer, type Product } from "@shared/schema";

export default function Invoices() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const { toast } = useToast();

  const { data: invoices = [], isLoading } = useQuery<InvoiceWithItems[]>({
    queryKey: ["/api/invoices"],
  });

  const { data: customers = [] } = useQuery<Customer[]>({
    queryKey: ["/api/customers"],
  });

  const { data: products = [] } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const createInvoiceMutation = useMutation({
    mutationFn: async (data: any) => {
      await apiRequest("POST", "/api/invoices", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/invoices"] });
      setIsAddModalOpen(false);
      toast({
        title: "تم إنشاء الفاتورة بنجاح",
        description: "تم إنشاء الفاتورة الجديدة وحفظها في النظام",
      });
    },
    onError: (error: any) => {
      toast({
        title: "خطأ في إنشاء الفاتورة",
        description: error.message || "حدث خطأ أثناء إنشاء الفاتورة. يرجى المحاولة مرة أخرى.",
        variant: "destructive",
      });
    },
  });

  const filteredInvoices = invoices.filter(invoice => {
    const matchesSearch = invoice.number.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         invoice.customer.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = !statusFilter || statusFilter === "all" || invoice.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    const variants = {
      draft: "secondary",
      sent: "default",
      paid: "default",
      overdue: "destructive",
      cancelled: "secondary",
    } as const;

    const labels = {
      draft: "مسودة",
      sent: "معلقة",
      paid: "مدفوعة",
      overdue: "متأخرة",
      cancelled: "ملغية",
    };

    const colors = {
      draft: "bg-gray-100 text-gray-800",
      sent: "bg-yellow-100 text-yellow-800",
      paid: "bg-green-100 text-green-800",
      overdue: "bg-red-100 text-red-800",
      cancelled: "bg-gray-100 text-gray-800",
    };

    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${colors[status as keyof typeof colors]}`}>
        {labels[status as keyof typeof labels]}
      </span>
    );
  };

  const getInvoiceStats = () => {
    const total = invoices.length;
    const paid = invoices.filter(inv => inv.status === "paid").length;
    const pending = invoices.filter(inv => inv.status === "sent" || inv.status === "draft").length;
    const overdue = invoices.filter(inv => inv.status === "overdue").length;
    
    return { total, paid, pending, overdue };
  };

  const stats = getInvoiceStats();

  const columns = [
    {
      key: "number",
      label: "رقم الفاتورة",
      render: (number: string) => (
        <div className="text-sm font-medium text-gray-900">{number}</div>
      ),
    },
    {
      key: "customer",
      label: "العميل",
      render: (_, invoice: InvoiceWithItems) => (
        <div className="text-sm text-gray-900">{invoice.customer.name}</div>
      ),
    },
    {
      key: "total",
      label: "المبلغ",
      render: (total: string) => (
        <div className="text-sm font-medium text-gray-900">{total} ر.س</div>
      ),
    },
    {
      key: "date",
      label: "التاريخ",
      render: (date: string) => (
        <div className="text-sm text-gray-500">
          {new Date(date).toLocaleDateString('ar-SA')}
        </div>
      ),
    },
    {
      key: "status",
      label: "الحالة",
      render: (status: string) => getStatusBadge(status),
    },
    {
      key: "actions",
      label: "الإجراءات",
      render: (_, invoice: InvoiceWithItems) => (
        <div className="flex space-x-2 space-x-reverse">
          <Button variant="ghost" size="sm" title="عرض">
            <Eye className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm" title="طباعة">
            <Printer className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm" title="تحميل">
            <Download className="w-4 h-4" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <Header 
        title="إدارة الفواتير"
        subtitle="إنشاء ومتابعة الفواتير"
        primaryAction={{
          label: "فاتورة جديدة",
          onClick: () => setIsAddModalOpen(true),
          icon: Plus
        }}
      />

      <div className="p-6">
        {/* Invoice Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center ml-3">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">إجمالي الفواتير</p>
                  <p className="text-xl font-bold text-gray-900">{stats.total}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center ml-3">
                  <CheckCircle className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">مدفوعة</p>
                  <p className="text-xl font-bold text-gray-900">{stats.paid}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center ml-3">
                  <Clock className="w-5 h-5 text-warning" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">معلقة</p>
                  <p className="text-xl font-bold text-gray-900">{stats.pending}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center ml-3">
                  <XCircle className="w-5 h-5 text-destructive" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">متأخرة</p>
                  <p className="text-xl font-bold text-gray-900">{stats.overdue}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute right-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="البحث في الفواتير..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pr-10"
                  />
                </div>
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="md:w-48">
                  <SelectValue placeholder="جميع الحالات" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">جميع الحالات</SelectItem>
                  <SelectItem value="paid">مدفوعة</SelectItem>
                  <SelectItem value="sent">معلقة</SelectItem>
                  <SelectItem value="overdue">متأخرة</SelectItem>
                  <SelectItem value="draft">مسودة</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Invoices Table */}
        <DataTable
          data={filteredInvoices}
          columns={columns}
          isLoading={isLoading}
        />

        {/* Create Invoice Modal */}
        <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>إنشاء فاتورة جديدة</DialogTitle>
            </DialogHeader>
            <InvoiceForm
              onSubmit={(data) => createInvoiceMutation.mutate(data)}
              onCancel={() => setIsAddModalOpen(false)}
              customers={customers}
              products={products}
              isLoading={createInvoiceMutation.isPending}
            />
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
