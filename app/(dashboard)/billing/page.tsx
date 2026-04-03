"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  DollarSign,
  Download,
  Eye,
  FileText,
  Filter,
  MoreHorizontal,
  Plus,
  Search,
  Send,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Mock invoice data
const invoices = [
  {
    id: "INV-2026-001",
    patient: "John Anderson",
    patientId: "P001",
    date: "Jan 17, 2026",
    dueDate: "Jan 31, 2026",
    amount: "$350.00",
    status: "paid",
    services: ["General Checkup", "Blood Test"],
  },
  {
    id: "INV-2026-002",
    patient: "Sarah Mitchell",
    patientId: "P002",
    date: "Jan 16, 2026",
    dueDate: "Jan 30, 2026",
    amount: "$175.00",
    status: "paid",
    services: ["Follow-up Consultation"],
  },
  {
    id: "INV-2026-003",
    patient: "Michael Brown",
    patientId: "P003",
    date: "Jan 15, 2026",
    dueDate: "Jan 29, 2026",
    amount: "$520.00",
    status: "pending",
    services: ["X-Ray", "Consultation", "Medication"],
  },
  {
    id: "INV-2026-004",
    patient: "Emily Davis",
    patientId: "P004",
    date: "Jan 14, 2026",
    dueDate: "Jan 28, 2026",
    amount: "$89.00",
    status: "overdue",
    services: ["Prescription Renewal"],
  },
  {
    id: "INV-2026-005",
    patient: "Robert Wilson",
    patientId: "P005",
    date: "Jan 13, 2026",
    dueDate: "Jan 27, 2026",
    amount: "$275.00",
    status: "paid",
    services: ["Lab Tests", "Consultation"],
  },
  {
    id: "INV-2026-006",
    patient: "Maria Garcia",
    patientId: "P006",
    date: "Jan 12, 2026",
    dueDate: "Jan 26, 2026",
    amount: "$450.00",
    status: "pending",
    services: ["MRI Scan"],
  },
];

const insuranceClaims = [
  {
    id: "CLM-2026-001",
    patient: "John Anderson",
    invoice: "INV-2026-001",
    amount: "$280.00",
    status: "approved",
    insuranceProvider: "Blue Cross",
    submittedDate: "Jan 17, 2026",
  },
  {
    id: "CLM-2026-002",
    patient: "Sarah Mitchell",
    invoice: "INV-2026-002",
    amount: "$140.00",
    status: "pending",
    insuranceProvider: "Aetna",
    submittedDate: "Jan 16, 2026",
  },
  {
    id: "CLM-2026-003",
    patient: "Michael Brown",
    invoice: "INV-2026-003",
    amount: "$416.00",
    status: "under-review",
    insuranceProvider: "UnitedHealth",
    submittedDate: "Jan 15, 2026",
  },
  {
    id: "CLM-2026-004",
    patient: "Robert Wilson",
    invoice: "INV-2026-005",
    amount: "$220.00",
    status: "rejected",
    insuranceProvider: "Cigna",
    submittedDate: "Jan 13, 2026",
  },
];

const services = [
  { name: "General Checkup", price: 150 },
  { name: "Follow-up Consultation", price: 75 },
  { name: "Blood Test", price: 85 },
  { name: "X-Ray", price: 200 },
  { name: "MRI Scan", price: 450 },
  { name: "Prescription Renewal", price: 45 },
  { name: "Lab Tests", price: 125 },
  { name: "Vaccination", price: 60 },
];

export default function BillingPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isNewInvoiceOpen, setIsNewInvoiceOpen] = useState(false);

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "paid":
      case "approved":
        return "default";
      case "pending":
      case "under-review":
        return "secondary";
      case "overdue":
      case "rejected":
        return "destructive";
      default:
        return "outline";
    }
  };

  const filteredInvoices = invoices.filter((invoice) => {
    const matchesSearch =
      invoice.patient.toLowerCase().includes(searchQuery.toLowerCase()) ||
      invoice.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || invoice.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            <span className="text-gradient">Billing</span> & Payments
          </h1>
          <p className="text-muted-foreground">
            Manage invoices, payments, and insurance claims
          </p>
        </div>
        <Dialog open={isNewInvoiceOpen} onOpenChange={setIsNewInvoiceOpen}>
          <DialogTrigger asChild>
            <Button className="shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-shadow">
              <Plus className="mr-2 h-4 w-4" />
              Create Invoice
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px] glass-card">
            <DialogHeader>
              <DialogTitle>Create New Invoice</DialogTitle>
              <DialogDescription>
                Generate an invoice for patient services
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="patient">Patient</Label>
                <Select>
                  <SelectTrigger id="patient">
                    <SelectValue placeholder="Select patient" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="p001">John Anderson (P001)</SelectItem>
                    <SelectItem value="p002">Sarah Mitchell (P002)</SelectItem>
                    <SelectItem value="p003">Michael Brown (P003)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="services">Services</Label>
                <Select>
                  <SelectTrigger id="services">
                    <SelectValue placeholder="Select services" />
                  </SelectTrigger>
                  <SelectContent>
                    {services.map((service) => (
                      <SelectItem
                        key={service.name}
                        value={service.name.toLowerCase()}
                      >
                        {service.name} - ${service.price}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="invoiceDate">Invoice Date</Label>
                  <Input id="invoiceDate" type="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dueDate">Due Date</Label>
                  <Input id="dueDate" type="date" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="notes">Notes (Optional)</Label>
                <Input id="notes" placeholder="Additional notes..." />
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setIsNewInvoiceOpen(false)}
              >
                Cancel
              </Button>
              <Button onClick={() => setIsNewInvoiceOpen(false)}>
                Create Invoice
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="glass-card card-hover group relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-success/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <CardHeader className="flex flex-row items-center justify-between pb-2 relative">
            <CardDescription>Total Revenue (MTD)</CardDescription>
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-success/20 to-success/5 flex items-center justify-center">
              <DollarSign className="h-4 w-4 text-success" />
            </div>
          </CardHeader>
          <CardContent className="relative">
            <div className="text-2xl font-bold">$48,352</div>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <ArrowUpRight className="h-3 w-3 text-success" />
              <span className="text-success font-medium">+8.2%</span> from last month
            </p>
          </CardContent>
        </Card>
        <Card className="glass-card card-hover group relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-warning/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <CardHeader className="flex flex-row items-center justify-between pb-2 relative">
            <CardDescription>Pending Payments</CardDescription>
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-warning/20 to-warning/5 flex items-center justify-center">
              <FileText className="h-4 w-4 text-warning" />
            </div>
          </CardHeader>
          <CardContent className="relative">
            <div className="text-2xl font-bold text-warning">$12,847</div>
            <p className="text-xs text-muted-foreground">
              23 invoices pending
            </p>
          </CardContent>
        </Card>
        <Card className="glass-card card-hover group relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-destructive/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <CardHeader className="flex flex-row items-center justify-between pb-2 relative">
            <CardDescription>Overdue</CardDescription>
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-destructive/20 to-destructive/5 flex items-center justify-center">
              <CreditCard className="h-4 w-4 text-destructive" />
            </div>
          </CardHeader>
          <CardContent className="relative">
            <div className="text-2xl font-bold text-destructive">$3,240</div>
            <p className="text-xs text-muted-foreground">8 invoices overdue</p>
          </CardContent>
        </Card>
        <Card className="glass-card card-hover group relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <CardHeader className="flex flex-row items-center justify-between pb-2 relative">
            <CardDescription>Insurance Claims</CardDescription>
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
              <FileText className="h-4 w-4 text-primary" />
            </div>
          </CardHeader>
          <CardContent className="relative">
            <div className="text-2xl font-bold text-primary">$8,560</div>
            <p className="text-xs text-muted-foreground">
              12 claims in progress
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs for Invoices and Claims */}
      <Tabs defaultValue="invoices" className="space-y-4">
        <TabsList className="bg-muted/50">
          <TabsTrigger value="invoices">Invoices</TabsTrigger>
          <TabsTrigger value="claims">Insurance Claims</TabsTrigger>
        </TabsList>

        {/* Invoices Tab */}
        <TabsContent value="invoices" className="space-y-4">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                  <FileText className="h-4 w-4 text-primary" />
                </div>
                Invoice Management
              </CardTitle>
              <CardDescription>
                View and manage all patient invoices
              </CardDescription>
            </CardHeader>
            <CardContent>
              {/* Search and Filters */}
              <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="relative flex-1 md:max-w-sm">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search by patient or invoice ID..."
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <div className="flex items-center gap-3">
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-[150px]">
                      <Filter className="mr-2 h-4 w-4" />
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="paid">Paid</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="overdue">Overdue</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline" size="icon">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Table */}
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Invoice ID</TableHead>
                      <TableHead>Patient</TableHead>
                      <TableHead className="hidden md:table-cell">
                        Date
                      </TableHead>
                      <TableHead className="hidden lg:table-cell">
                        Due Date
                      </TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredInvoices.map((invoice) => (
                      <TableRow key={invoice.id}>
                        <TableCell className="font-mono text-sm">
                          {invoice.id}
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium">{invoice.patient}</p>
                            <p className="text-sm text-muted-foreground">
                              {invoice.patientId}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell className="hidden md:table-cell">
                          {invoice.date}
                        </TableCell>
                        <TableCell className="hidden lg:table-cell">
                          {invoice.dueDate}
                        </TableCell>
                        <TableCell className="font-medium">
                          {invoice.amount}
                        </TableCell>
                        <TableCell>
                          <Badge variant={getStatusVariant(invoice.status)}>
                            {invoice.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                <Eye className="mr-2 h-4 w-4" />
                                View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Download className="mr-2 h-4 w-4" />
                                Download PDF
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Send className="mr-2 h-4 w-4" />
                                Send Reminder
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem>
                                <CreditCard className="mr-2 h-4 w-4" />
                                Record Payment
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* Pagination */}
              <div className="mt-4 flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  Showing {filteredInvoices.length} of {invoices.length}{" "}
                  invoices
                </p>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" disabled>
                    <ChevronLeft className="h-4 w-4" />
                    Previous
                  </Button>
                  <Button variant="outline" size="sm">
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Insurance Claims Tab */}
        <TabsContent value="claims" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Insurance Claims</CardTitle>
                <CardDescription>
                  Track and manage insurance claim submissions
                </CardDescription>
              </div>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Submit Claim
              </Button>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Claim ID</TableHead>
                      <TableHead>Patient</TableHead>
                      <TableHead>Invoice</TableHead>
                      <TableHead className="hidden md:table-cell">
                        Provider
                      </TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {insuranceClaims.map((claim) => (
                      <TableRow key={claim.id}>
                        <TableCell className="font-mono text-sm">
                          {claim.id}
                        </TableCell>
                        <TableCell>{claim.patient}</TableCell>
                        <TableCell className="font-mono text-sm">
                          {claim.invoice}
                        </TableCell>
                        <TableCell className="hidden md:table-cell">
                          {claim.insuranceProvider}
                        </TableCell>
                        <TableCell className="font-medium">
                          {claim.amount}
                        </TableCell>
                        <TableCell>
                          <Badge variant={getStatusVariant(claim.status)}>
                            {claim.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm">
                            <Eye className="mr-2 h-4 w-4" />
                            View
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
