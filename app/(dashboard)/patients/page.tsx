"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  Filter,
  MoreHorizontal,
  Pencil,
  Plus,
  Search,
  Trash2,
  Upload,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

// Mock patient data
const patients = [
  {
    id: "P001",
    name: "John Anderson",
    email: "john.anderson@email.com",
    phone: "(555) 123-4567",
    dob: "1985-03-15",
    gender: "Male",
    status: "active",
    lastVisit: "Jan 17, 2026",
    avatar: "JA",
  },
  {
    id: "P002",
    name: "Sarah Mitchell",
    email: "sarah.mitchell@email.com",
    phone: "(555) 234-5678",
    dob: "1990-07-22",
    gender: "Female",
    status: "active",
    lastVisit: "Jan 16, 2026",
    avatar: "SM",
  },
  {
    id: "P003",
    name: "Michael Brown",
    email: "michael.brown@email.com",
    phone: "(555) 345-6789",
    dob: "1978-11-08",
    gender: "Male",
    status: "active",
    lastVisit: "Jan 15, 2026",
    avatar: "MB",
  },
  {
    id: "P004",
    name: "Emily Davis",
    email: "emily.davis@email.com",
    phone: "(555) 456-7890",
    dob: "1995-02-28",
    gender: "Female",
    status: "inactive",
    lastVisit: "Dec 10, 2025",
    avatar: "ED",
  },
  {
    id: "P005",
    name: "Robert Wilson",
    email: "robert.wilson@email.com",
    phone: "(555) 567-8901",
    dob: "1962-09-14",
    gender: "Male",
    status: "active",
    lastVisit: "Jan 14, 2026",
    avatar: "RW",
  },
  {
    id: "P006",
    name: "Maria Garcia",
    email: "maria.garcia@email.com",
    phone: "(555) 678-9012",
    dob: "1980-05-20",
    gender: "Female",
    status: "active",
    lastVisit: "Jan 13, 2026",
    avatar: "MG",
  },
  {
    id: "P007",
    name: "James Thompson",
    email: "james.thompson@email.com",
    phone: "(555) 789-0123",
    dob: "1958-12-03",
    gender: "Male",
    status: "active",
    lastVisit: "Jan 12, 2026",
    avatar: "JT",
  },
  {
    id: "P008",
    name: "Linda Martinez",
    email: "linda.martinez@email.com",
    phone: "(555) 890-1234",
    dob: "1988-06-17",
    gender: "Female",
    status: "inactive",
    lastVisit: "Nov 25, 2025",
    avatar: "LM",
  },
];

export default function PatientsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<typeof patients[0] | null>(null);

  const filteredPatients = patients.filter((patient) => {
    const matchesSearch =
      patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.phone.includes(searchQuery);
    const matchesStatus =
      statusFilter === "all" || patient.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleDeleteClick = (patient: typeof patients[0]) => {
    setSelectedPatient(patient);
    setDeleteDialogOpen(true);
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">
            <span className="text-gradient">Patient</span> Management
          </h1>
          <p className="text-muted-foreground">
            Manage your patient records and information
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="glass group hover:border-primary/50">
            <Upload className="mr-2 h-4 w-4 group-hover:text-primary transition-colors" />
            Import
          </Button>
          <Button variant="outline" className="glass group hover:border-primary/50">
            <Download className="mr-2 h-4 w-4 group-hover:text-primary transition-colors" />
            Export
          </Button>
          <Button asChild className="shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-shadow">
            <Link href="/patients/new">
              <Plus className="mr-2 h-4 w-4" />
              Add Patient
            </Link>
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="glass-card card-hover group relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <CardHeader className="pb-2 relative">
            <CardDescription>Total Patients</CardDescription>
          </CardHeader>
          <CardContent className="relative">
            <div className="text-3xl font-bold">2,847</div>
            <p className="text-xs text-muted-foreground mt-1">All registered patients</p>
          </CardContent>
        </Card>
        <Card className="glass-card card-hover group relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <CardHeader className="pb-2 relative">
            <CardDescription>Active Patients</CardDescription>
          </CardHeader>
          <CardContent className="relative">
            <div className="text-3xl font-bold text-primary">2,634</div>
            <p className="text-xs text-muted-foreground mt-1">Currently active</p>
          </CardContent>
        </Card>
        <Card className="glass-card card-hover group relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-success/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <CardHeader className="pb-2 relative">
            <CardDescription>New This Month</CardDescription>
          </CardHeader>
          <CardContent className="relative">
            <div className="text-3xl font-bold text-success">127</div>
            <p className="text-xs text-muted-foreground mt-1">+12% from last month</p>
          </CardContent>
        </Card>
        <Card className="glass-card card-hover group relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-warning/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <CardHeader className="pb-2 relative">
            <CardDescription>Pending Migration</CardDescription>
          </CardHeader>
          <CardContent className="relative">
            <div className="text-3xl font-bold text-warning">43</div>
            <p className="text-xs text-muted-foreground mt-1">Awaiting review</p>
          </CardContent>
        </Card>
      </div>

      {/* Patient List */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Search className="h-4 w-4 text-primary" />
            </div>
            Patient Records
          </CardTitle>
          <CardDescription>
            Search and manage all patient information
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Search and Filters */}
          <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1 md:max-w-sm group">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <Input
                placeholder="Search by name, ID, or phone..."
                className="pl-10 h-11 bg-muted/50 border-0 focus-visible:ring-2 focus-visible:ring-primary/50 transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-3">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[150px] bg-muted/50 border-0">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent className="glass-card">
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Table */}
          <div className="rounded-xl border border-border/50 overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/30 hover:bg-muted/30">
                  <TableHead className="font-semibold">Patient</TableHead>
                  <TableHead className="font-semibold">Patient ID</TableHead>
                  <TableHead className="hidden md:table-cell font-semibold">Phone</TableHead>
                  <TableHead className="hidden lg:table-cell font-semibold">
                    Date of Birth
                  </TableHead>
                  <TableHead className="hidden lg:table-cell font-semibold">
                    Last Visit
                  </TableHead>
                  <TableHead className="font-semibold">Status</TableHead>
                  <TableHead className="text-right font-semibold">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPatients.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="h-24 text-center">
                      No patients found.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredPatients.map((patient) => (
                    <TableRow key={patient.id} className="hover:bg-muted/30 transition-colors">
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="ring-2 ring-background">
                            <AvatarImage
                              src={`/avatars/${patient.id}.png`}
                              alt={patient.name}
                            />
                            <AvatarFallback className="bg-gradient-to-br from-primary/20 to-primary/10 text-primary font-medium">
                              {patient.avatar}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{patient.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {patient.email}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="font-mono text-sm">
                        {patient.id}
                      </TableCell>
                      <TableCell className="hidden md:table-cell">
                        {patient.phone}
                      </TableCell>
                      <TableCell className="hidden lg:table-cell">
                        {patient.dob}
                      </TableCell>
                      <TableCell className="hidden lg:table-cell">
                        {patient.lastVisit}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            patient.status === "active" ? "default" : "secondary"
                          }
                        >
                          {patient.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                              <span className="sr-only">Open menu</span>
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem asChild>
                              <Link href={`/patients/${patient.id}`}>
                                <Eye className="mr-2 h-4 w-4" />
                                View Profile
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild>
                              <Link href={`/patients/${patient.id}/edit`}>
                                <Pencil className="mr-2 h-4 w-4" />
                                Edit
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              className="text-destructive focus:text-destructive"
                              onClick={() => handleDeleteClick(patient)}
                            >
                              <Trash2 className="mr-2 h-4 w-4" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          <div className="mt-4 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Showing {filteredPatients.length} of {patients.length} patients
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

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent className="glass-card">
          <DialogHeader>
            <div className="mx-auto h-12 w-12 rounded-full bg-destructive/10 flex items-center justify-center mb-4">
              <Trash2 className="h-6 w-6 text-destructive" />
            </div>
            <DialogTitle className="text-center">Delete Patient Record</DialogTitle>
            <DialogDescription className="text-center">
              Are you sure you want to delete {selectedPatient?.name}&apos;s record?
              This action cannot be undone and will archive all associated data.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex-col sm:flex-row gap-2">
            <Button
              variant="outline"
              onClick={() => setDeleteDialogOpen(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                // Handle delete
                setDeleteDialogOpen(false);
              }}
              className="flex-1"
            >
              Delete Patient
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
