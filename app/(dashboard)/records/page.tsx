"use client";

import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  FileText,
  Filter,
  MoreHorizontal,
  Plus,
  Search,
  Upload,
} from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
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
import { Textarea } from "@/components/ui/textarea";

// Mock data
const medicalRecords = [
  {
    id: "MR-001",
    patient: "John Anderson",
    patientId: "P001",
    date: "Jan 17, 2026",
    type: "Consultation",
    doctor: "Dr. Sarah Wilson",
    diagnosis: "Routine checkup - Stable diabetes control",
    status: "completed",
  },
  {
    id: "MR-002",
    patient: "Sarah Mitchell",
    patientId: "P002",
    date: "Jan 16, 2026",
    type: "Follow-up",
    doctor: "Dr. Sarah Wilson",
    diagnosis: "Post-surgery recovery - Healing well",
    status: "completed",
  },
  {
    id: "MR-003",
    patient: "Michael Brown",
    patientId: "P003",
    date: "Jan 15, 2026",
    type: "Lab Review",
    doctor: "Dr. Michael Chen",
    diagnosis: "Cholesterol levels elevated - Lifestyle changes recommended",
    status: "pending-review",
  },
  {
    id: "MR-004",
    patient: "Emily Davis",
    patientId: "P004",
    date: "Jan 14, 2026",
    type: "Emergency",
    doctor: "Dr. James Thompson",
    diagnosis: "Acute lower back pain - Muscle strain",
    status: "completed",
  },
  {
    id: "MR-005",
    patient: "Robert Wilson",
    patientId: "P005",
    date: "Jan 13, 2026",
    type: "Consultation",
    doctor: "Dr. Sarah Wilson",
    diagnosis: "Hypertension management - Medication adjusted",
    status: "completed",
  },
];

const labReports = [
  {
    id: "LAB-001",
    patient: "John Anderson",
    patientId: "P001",
    date: "Jan 17, 2026",
    testType: "Complete Blood Count",
    status: "completed",
    doctor: "Dr. Sarah Wilson",
  },
  {
    id: "LAB-002",
    patient: "Sarah Mitchell",
    patientId: "P002",
    date: "Jan 16, 2026",
    testType: "Lipid Panel",
    status: "completed",
    doctor: "Dr. Michael Chen",
  },
  {
    id: "LAB-003",
    patient: "Michael Brown",
    patientId: "P003",
    date: "Jan 15, 2026",
    testType: "HbA1c",
    status: "processing",
    doctor: "Dr. Sarah Wilson",
  },
  {
    id: "LAB-004",
    patient: "Emily Davis",
    patientId: "P004",
    date: "Jan 14, 2026",
    testType: "Urinalysis",
    status: "completed",
    doctor: "Dr. Emily Roberts",
  },
];

const prescriptions = [
  {
    id: "RX-001",
    patient: "John Anderson",
    patientId: "P001",
    date: "Jan 17, 2026",
    medication: "Metformin 500mg",
    dosage: "Twice daily",
    duration: "30 days",
    doctor: "Dr. Sarah Wilson",
    status: "active",
  },
  {
    id: "RX-002",
    patient: "Robert Wilson",
    patientId: "P005",
    date: "Jan 13, 2026",
    medication: "Lisinopril 10mg",
    dosage: "Once daily",
    duration: "30 days",
    doctor: "Dr. Sarah Wilson",
    status: "active",
  },
  {
    id: "RX-003",
    patient: "Emily Davis",
    patientId: "P004",
    date: "Jan 14, 2026",
    medication: "Ibuprofen 400mg",
    dosage: "As needed",
    duration: "7 days",
    doctor: "Dr. James Thompson",
    status: "completed",
  },
];

export default function RecordsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isNewRecordOpen, setIsNewRecordOpen] = useState(false);

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "completed":
      case "active":
        return "default";
      case "pending-review":
      case "processing":
        return "secondary";
      default:
        return "outline";
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            <span className="text-gradient">Medical</span> Records
          </h1>
          <p className="text-muted-foreground">
            Manage patient medical records, prescriptions, and lab reports
          </p>
        </div>
        <Dialog open={isNewRecordOpen} onOpenChange={setIsNewRecordOpen}>
          <DialogTrigger asChild>
            <Button className="shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-shadow">
              <Plus className="mr-2 h-4 w-4" />
              New Record
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px] glass-card">
            <DialogHeader>
              <DialogTitle>Create Medical Record</DialogTitle>
              <DialogDescription>
                Add a new consultation or medical record for a patient
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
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
                  <Label htmlFor="type">Record Type</Label>
                  <Select>
                    <SelectTrigger id="type">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="consultation">Consultation</SelectItem>
                      <SelectItem value="follow-up">Follow-up</SelectItem>
                      <SelectItem value="lab-review">Lab Review</SelectItem>
                      <SelectItem value="emergency">Emergency</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="symptoms">Symptoms / Chief Complaint</Label>
                <Textarea
                  id="symptoms"
                  placeholder="Describe the patient's symptoms..."
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="diagnosis">Diagnosis</Label>
                <Textarea
                  id="diagnosis"
                  placeholder="Enter diagnosis..."
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="treatment">Treatment Plan</Label>
                <Textarea
                  id="treatment"
                  placeholder="Describe the treatment plan..."
                  rows={3}
                />
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setIsNewRecordOpen(false)}
              >
                Cancel
              </Button>
              <Button onClick={() => setIsNewRecordOpen(false)}>
                Save Record
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="glass-card card-hover group relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <CardHeader className="pb-2 relative">
            <CardDescription>Total Records</CardDescription>
          </CardHeader>
          <CardContent className="relative">
            <div className="text-2xl font-bold">12,458</div>
          </CardContent>
        </Card>
        <Card className="glass-card card-hover group relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-chart-2/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <CardHeader className="pb-2 relative">
            <CardDescription>This Month</CardDescription>
          </CardHeader>
          <CardContent className="relative">
            <div className="text-2xl font-bold text-chart-2">342</div>
          </CardContent>
        </Card>
        <Card className="glass-card card-hover group relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-success/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <CardHeader className="pb-2 relative">
            <CardDescription>Lab Reports</CardDescription>
          </CardHeader>
          <CardContent className="relative">
            <div className="text-2xl font-bold text-success">1,847</div>
          </CardContent>
        </Card>
        <Card className="glass-card card-hover group relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-warning/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <CardHeader className="pb-2 relative">
            <CardDescription>Active Prescriptions</CardDescription>
          </CardHeader>
          <CardContent className="relative">
            <div className="text-2xl font-bold text-warning">523</div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="records" className="space-y-4">
        <TabsList className="bg-muted/50">
          <TabsTrigger value="records">Medical Records</TabsTrigger>
          <TabsTrigger value="lab">Lab Reports</TabsTrigger>
          <TabsTrigger value="prescriptions">Prescriptions</TabsTrigger>
        </TabsList>

        {/* Medical Records Tab */}
        <TabsContent value="records" className="space-y-4">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                  <FileText className="h-4 w-4 text-primary" />
                </div>
                Consultation Records
              </CardTitle>
              <CardDescription>
                View and manage patient consultation records
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="relative flex-1 md:max-w-sm group">
                  <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" />
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search records..."
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <div className="flex items-center gap-3">
                  <Select defaultValue="all">
                    <SelectTrigger className="w-[150px]">
                      <Filter className="mr-2 h-4 w-4" />
                      <SelectValue placeholder="Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="consultation">Consultation</SelectItem>
                      <SelectItem value="follow-up">Follow-up</SelectItem>
                      <SelectItem value="lab-review">Lab Review</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Record ID</TableHead>
                      <TableHead>Patient</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead className="hidden md:table-cell">
                        Type
                      </TableHead>
                      <TableHead className="hidden lg:table-cell">
                        Diagnosis
                      </TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {medicalRecords.map((record) => (
                      <TableRow key={record.id}>
                        <TableCell className="font-mono text-sm">
                          {record.id}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback className="bg-primary/10 text-primary text-xs">
                                {record.patient.split(" ").map((n) => n[0]).join("")}
                              </AvatarFallback>
                            </Avatar>
                            <span>{record.patient}</span>
                          </div>
                        </TableCell>
                        <TableCell>{record.date}</TableCell>
                        <TableCell className="hidden md:table-cell">
                          {record.type}
                        </TableCell>
                        <TableCell className="hidden lg:table-cell max-w-[200px] truncate">
                          {record.diagnosis}
                        </TableCell>
                        <TableCell>
                          <Badge variant={getStatusVariant(record.status)}>
                            {record.status}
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
                              <DropdownMenuSeparator />
                              <DropdownMenuItem>
                                <FileText className="mr-2 h-4 w-4" />
                                Add Notes
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Lab Reports Tab */}
        <TabsContent value="lab" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Lab Reports</CardTitle>
                <CardDescription>
                  Upload and manage patient lab reports
                </CardDescription>
              </div>
              <Button>
                <Upload className="mr-2 h-4 w-4" />
                Upload Report
              </Button>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Report ID</TableHead>
                      <TableHead>Patient</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Test Type</TableHead>
                      <TableHead>Doctor</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {labReports.map((report) => (
                      <TableRow key={report.id}>
                        <TableCell className="font-mono text-sm">
                          {report.id}
                        </TableCell>
                        <TableCell>{report.patient}</TableCell>
                        <TableCell>{report.date}</TableCell>
                        <TableCell>{report.testType}</TableCell>
                        <TableCell>{report.doctor}</TableCell>
                        <TableCell>
                          <Badge variant={getStatusVariant(report.status)}>
                            {report.status}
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

        {/* Prescriptions Tab */}
        <TabsContent value="prescriptions" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Prescriptions</CardTitle>
                <CardDescription>
                  Manage patient prescriptions and medications
                </CardDescription>
              </div>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                New Prescription
              </Button>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Rx ID</TableHead>
                      <TableHead>Patient</TableHead>
                      <TableHead>Medication</TableHead>
                      <TableHead className="hidden md:table-cell">
                        Dosage
                      </TableHead>
                      <TableHead className="hidden lg:table-cell">
                        Duration
                      </TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {prescriptions.map((rx) => (
                      <TableRow key={rx.id}>
                        <TableCell className="font-mono text-sm">
                          {rx.id}
                        </TableCell>
                        <TableCell>{rx.patient}</TableCell>
                        <TableCell className="font-medium">
                          {rx.medication}
                        </TableCell>
                        <TableCell className="hidden md:table-cell">
                          {rx.dosage}
                        </TableCell>
                        <TableCell className="hidden lg:table-cell">
                          {rx.duration}
                        </TableCell>
                        <TableCell>
                          <Badge variant={getStatusVariant(rx.status)}>
                            {rx.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="outline" size="sm">
                            Refill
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
