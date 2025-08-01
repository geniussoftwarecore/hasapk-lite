import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Header } from "@/components/layout/header";
import { DataTable } from "@/components/ui/data-table";
import { CustomerForm } from "@/components/forms/customer-form";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, Edit, Trash2, Search, Users, Mail, Phone } from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { type Customer } from "@shared/schema";

export default function Customers() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { toast } = useToast();

  const { data: customers = [], isLoading } = useQuery<Customer[]>({
    queryKey: ["/api/customers"],
  });

  const createCustomerMutation = useMutation({
    mutationFn: async (data: any) => {
      await apiRequest("POST", "/api/customers", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/customers"] });
      setIsAddModalOpen(false);
      toast({
        title: "تم إضافة العميل بنجاح",
        description: "تم إضافة العميل الجديد إلى قاعدة البيانات",
      });
    },
    onError: () => {
      toast({
        title: "خطأ في إضافة العميل",
        description: "حدث خطأ أثناء إضافة العميل. يرجى المحاولة مرة أخرى.",
        variant: "destructive",
      });
    },
  });

  const deleteCustomerMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/customers/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/customers"] });
      toast({
        title: "تم حذف العميل",
        description: "تم حذف العميل بنجاح من قاعدة البيانات",
      });
    },
    onError: () => {
      toast({
        title: "خطأ في حذف العميل",
        description: "حدث خطأ أثناء حذف العميل. يرجى المحاولة مرة أخرى.",
        variant: "destructive",
      });
    },
  });

  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         (customer.email && customer.email.toLowerCase().includes(searchQuery.toLowerCase())) ||
                         (customer.phone && customer.phone.includes(searchQuery));
    
    return matchesSearch;
  });

  const columns = [
    {
      key: "name",
      label: "اسم العميل",
      render: (_, customer: Customer) => (
        <div className="flex items-center">
          <div className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center ml-3">
            <Users className="w-5 h-5 text-gray-500" />
          </div>
          <div>
            <div className="text-sm font-medium text-gray-900">{customer.name}</div>
            {customer.taxNumber && (
              <div className="text-sm text-gray-500">رقم ضريبي: {customer.taxNumber}</div>
            )}
          </div>
        </div>
      ),
    },
    {
      key: "email",
      label: "البريد الإلكتروني",
      render: (email: string | null) => (
        <div className="flex items-center">
          {email && (
            <>
              <Mail className="w-4 h-4 text-gray-400 ml-2" />
              <span className="text-sm text-gray-900">{email}</span>
            </>
          )}
        </div>
      ),
    },
    {
      key: "phone",
      label: "رقم الهاتف",
      render: (phone: string | null) => (
        <div className="flex items-center">
          {phone && (
            <>
              <Phone className="w-4 h-4 text-gray-400 ml-2" />
              <span className="text-sm text-gray-900">{phone}</span>
            </>
          )}
        </div>
      ),
    },
    {
      key: "address",
      label: "العنوان",
      render: (address: string | null) => (
        <div className="text-sm text-gray-900 max-w-xs truncate">
          {address || "-"}
        </div>
      ),
    },
    {
      key: "actions",
      label: "الإجراءات",
      render: (_, customer: Customer) => (
        <div className="flex space-x-2 space-x-reverse">
          <Button variant="ghost" size="sm">
            <Edit className="w-4 h-4" />
          </Button>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => deleteCustomerMutation.mutate(customer.id)}
            disabled={deleteCustomerMutation.isPending}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <Header 
        title="إدارة العملاء"
        subtitle="إدارة قاعدة بيانات العملاء ومعلومات الاتصال"
        primaryAction={{
          label: "إضافة عميل",
          onClick: () => setIsAddModalOpen(true),
          icon: Plus
        }}
      />

      <div className="p-6">
        {/* Search */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="relative max-w-md">
              <Search className="absolute right-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="البحث في العملاء..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pr-10"
              />
            </div>
          </CardContent>
        </Card>

        {/* Customers Table */}
        <DataTable
          data={filteredCustomers}
          columns={columns}
          isLoading={isLoading}
        />

        {/* Add Customer Modal */}
        <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>إضافة عميل جديد</DialogTitle>
            </DialogHeader>
            <CustomerForm
              onSubmit={(data) => createCustomerMutation.mutate(data)}
              onCancel={() => setIsAddModalOpen(false)}
              isLoading={createCustomerMutation.isPending}
            />
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
