"use client";

import Link from "next/link";
import { use } from "react";
import {
  Activity,
  ArrowLeft,
  Calendar,
  FileText,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Pill,
  User,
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
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

// Mock patient data
const patient = {
  id: "P001",
  firstName: "John",
  lastName: "Anderson",
  email: "john.anderson@email.com",
  phone: "(555) 123-4567",
  dob: "March 15, 1985",
  age: 40,
  gender: "Male",
  bloodType: "O+",
  status: "active",
  address: "123 Main Street, New York, NY 10001",
  avatar: "JA",
  emergencyContact: {
    name: "Jane Anderson",
    relationship: "Spouse",
    phone: "(555) 987-6543",
  },
  insurance: {
    provider: "Blue Cross Blue Shield",
    policyNumber: "BCBS-123456789",
    groupNumber: "GRP-789",
  },
  allergies: ["Penicillin", "Sulfa drugs"],
  conditions: ["Type 2 Diabetes", "Hypertension"],
  medications: [
    { name: "Metformin", dosage: "500mg", frequency: "Twice daily" },
    { name: "Lisinopril", dosage: "10mg", frequency: "Once daily" },
  ],
};

const appointments = [
  {
    id: 1,
    date: "Jan 17, 2026",
    time: "09:00 AM",
    type: "General Checkup",
    doctor: "Dr. Sarah Wilson",
    status: "completed",
  },
  {
    id: 2,
    date: "Dec 20, 2025",
    time: "02:30 PM",
    type: "Follow-up",
    doctor: "Dr. Sarah Wilson",
    status: "completed",
  },
  {
    id: 3,
    date: "Nov 15, 2025",
    time: "10:00 AM",
    type: "Lab Results Review",
    doctor: "Dr. Michael Chen",
    status: "completed",
  },
];

const medicalRecords = [
  {
    id: 1,
    date: "Jan 17, 2026",
    type: "Consultation",
    diagnosis: "Routine checkup - Stable diabetes control",
    doctor: "Dr. Sarah Wilson",
  },
  {
    id: 2,
    date: "Dec 20, 2025",
    type: "Follow-up",
    diagnosis: "Blood pressure adjustment needed",
    doctor: "Dr. Sarah Wilson",
  },
  {
    id: 3,
    date: "Nov 15, 2025",
    type: "Lab Review",
    diagnosis: "HbA1c within target range",
    doctor: "Dr. Michael Chen",
  },
];

const invoices = [
  {
    id: "INV-001",
    date: "Jan 17, 2026",
    amount: "$150.00",
    status: "paid",
  },
  {
    id: "INV-002",
    date: "Dec 20, 2025",
    amount: "$75.00",
    status: "paid",
  },
  {
    id: "INV-003",
    date: "Nov 15, 2025",
    amount: "$200.00",
    status: "paid",
  },
];

export default function PatientDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/patients">
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Patient Profile
          </h1>
          <p className="text-muted-foreground">Patient ID: {id}</p>
        </div>
        <Button asChild>
          <Link href={`/patients/${id}/edit`}>
            <Pencil className="mr-2 h-4 w-4" />
            Edit Profile
          </Link>
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Patient Info Sidebar */}
        <div className="space-y-6">
          {/* Basic Info Card */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <Avatar className="h-24 w-24">
                  <AvatarImage src="/avatars/patient-1.png" alt={patient.firstName} />
                  <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
                    {patient.avatar}
                  </AvatarFallback>
                </Avatar>
                <h2 className="mt-4 text-xl font-semibold">
                  {patient.firstName} {patient.lastName}
                </h2>
                <p className="text-muted-foreground">
                  {patient.age} years old • {patient.gender}
                </p>
                <Badge className="mt-2">{patient.status}</Badge>
              </div>

              <Separator className="my-6" />

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{patient.email}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{patient.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{patient.address}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Born {patient.dob}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Emergency Contact */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Emergency Contact</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="font-medium">{patient.emergencyContact.name}</p>
              <p className="text-sm text-muted-foreground">
                {patient.emergencyContact.relationship}
              </p>
              <p className="text-sm">{patient.emergencyContact.phone}</p>
            </CardContent>
          </Card>

          {/* Insurance */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Insurance Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="font-medium">{patient.insurance.provider}</p>
              <p className="text-sm text-muted-foreground">
                Policy: {patient.insurance.policyNumber}
              </p>
              <p className="text-sm text-muted-foreground">
                Group: {patient.insurance.groupNumber}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Medical Info */}
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader className="pb-2">
                <CardDescription className="flex items-center gap-2">
                  <Activity className="h-4 w-4" />
                  Blood Type
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">{patient.bloodType}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Allergies
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-1">
                  {patient.allergies.map((allergy) => (
                    <Badge key={allergy} variant="destructive" className="text-xs">
                      {allergy}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription className="flex items-center gap-2">
                  <Pill className="h-4 w-4" />
                  Active Medications
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">{patient.medications.length}</p>
              </CardContent>
            </Card>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="appointments" className="space-y-4">
            <TabsList>
              <TabsTrigger value="appointments">Appointments</TabsTrigger>
              <TabsTrigger value="records">Medical Records</TabsTrigger>
              <TabsTrigger value="medications">Medications</TabsTrigger>
              <TabsTrigger value="billing">Billing</TabsTrigger>
            </TabsList>

            <TabsContent value="appointments" className="space-y-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Appointment History</CardTitle>
                    <CardDescription>
                      Past and upcoming appointments
                    </CardDescription>
                  </div>
                  <Button size="sm">
                    <Calendar className="mr-2 h-4 w-4" />
                    Schedule
                  </Button>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Doctor</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {appointments.map((apt) => (
                        <TableRow key={apt.id}>
                          <TableCell>
                            <div>
                              <p className="font-medium">{apt.date}</p>
                              <p className="text-sm text-muted-foreground">
                                {apt.time}
                              </p>
                            </div>
                          </TableCell>
                          <TableCell>{apt.type}</TableCell>
                          <TableCell>{apt.doctor}</TableCell>
                          <TableCell>
                            <Badge variant="secondary">{apt.status}</Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="records" className="space-y-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Medical Records</CardTitle>
                    <CardDescription>
                      Consultations and diagnoses
                    </CardDescription>
                  </div>
                  <Button size="sm">
                    <FileText className="mr-2 h-4 w-4" />
                    Add Record
                  </Button>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Diagnosis</TableHead>
                        <TableHead>Doctor</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {medicalRecords.map((record) => (
                        <TableRow key={record.id}>
                          <TableCell>{record.date}</TableCell>
                          <TableCell>{record.type}</TableCell>
                          <TableCell className="max-w-[200px] truncate">
                            {record.diagnosis}
                          </TableCell>
                          <TableCell>{record.doctor}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="medications" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Current Medications</CardTitle>
                  <CardDescription>
                    Active prescriptions and dosages
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {patient.medications.map((med, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between rounded-lg border p-4"
                      >
                        <div className="flex items-center gap-4">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                            <Pill className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <p className="font-medium">{med.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {med.dosage} - {med.frequency}
                            </p>
                          </div>
                        </div>
                        <Button variant="outline" size="sm">
                          Refill
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="billing" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Billing History</CardTitle>
                  <CardDescription>
                    Invoices and payment status
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Invoice ID</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {invoices.map((invoice) => (
                        <TableRow key={invoice.id}>
                          <TableCell className="font-mono">
                            {invoice.id}
                          </TableCell>
                          <TableCell>{invoice.date}</TableCell>
                          <TableCell>{invoice.amount}</TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                invoice.status === "paid"
                                  ? "default"
                                  : "secondary"
                              }
                            >
                              {invoice.status}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
