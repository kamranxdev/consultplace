"use client";

import { useState } from "react";
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Clock,
  Filter,
  Plus,
  Search,
  User,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Mock appointments data
const appointments = [
  {
    id: 1,
    time: "09:00 AM",
    endTime: "09:30 AM",
    patient: "John Anderson",
    patientId: "P001",
    type: "General Checkup",
    status: "confirmed",
    doctor: "Dr. Sarah Wilson",
    avatar: "JA",
  },
  {
    id: 2,
    time: "10:00 AM",
    endTime: "10:30 AM",
    patient: "Sarah Mitchell",
    patientId: "P002",
    type: "Follow-up",
    status: "confirmed",
    doctor: "Dr. Sarah Wilson",
    avatar: "SM",
  },
  {
    id: 3,
    time: "11:00 AM",
    endTime: "11:30 AM",
    patient: "Michael Brown",
    patientId: "P003",
    type: "Lab Results Review",
    status: "pending",
    doctor: "Dr. Sarah Wilson",
    avatar: "MB",
  },
  {
    id: 4,
    time: "02:00 PM",
    endTime: "02:30 PM",
    patient: "Emily Davis",
    patientId: "P004",
    type: "Consultation",
    status: "confirmed",
    doctor: "Dr. Sarah Wilson",
    avatar: "ED",
  },
  {
    id: 5,
    time: "03:00 PM",
    endTime: "03:30 PM",
    patient: "Robert Wilson",
    patientId: "P005",
    type: "Prescription Renewal",
    status: "confirmed",
    doctor: "Dr. Sarah Wilson",
    avatar: "RW",
  },
  {
    id: 6,
    time: "04:00 PM",
    endTime: "04:30 PM",
    patient: "Maria Garcia",
    patientId: "P006",
    type: "Routine Checkup",
    status: "cancelled",
    doctor: "Dr. Sarah Wilson",
    avatar: "MG",
  },
];

const doctors = [
  { id: 1, name: "Dr. Sarah Wilson", specialty: "General Practice", avatar: "SW" },
  { id: 2, name: "Dr. Michael Chen", specialty: "Cardiology", avatar: "MC" },
  { id: 3, name: "Dr. Emily Roberts", specialty: "Pediatrics", avatar: "ER" },
  { id: 4, name: "Dr. James Thompson", specialty: "Orthopedics", avatar: "JT" },
];

const timeSlots = [
  "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM",
];

const appointmentTypes = [
  "General Checkup",
  "Follow-up",
  "Consultation",
  "Lab Results Review",
  "Prescription Renewal",
  "Emergency",
  "Vaccination",
];

export default function AppointmentsPage() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [isNewAppointmentOpen, setIsNewAppointmentOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState("all");

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "confirmed":
        return "default";
      case "pending":
        return "secondary";
      case "cancelled":
        return "destructive";
      default:
        return "outline";
    }
  };

  const filteredAppointments = appointments.filter(
    (apt) => selectedDoctor === "all" || apt.doctor === selectedDoctor
  );

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            <span className="text-gradient">Appointments</span>
          </h1>
          <p className="text-muted-foreground">
            Manage patient appointments and schedules
          </p>
        </div>
        <Dialog open={isNewAppointmentOpen} onOpenChange={setIsNewAppointmentOpen}>
          <DialogTrigger asChild>
            <Button className="shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-shadow">
              <Plus className="mr-2 h-4 w-4" />
              New Appointment
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px] glass-card">
            <DialogHeader>
              <DialogTitle>Schedule New Appointment</DialogTitle>
              <DialogDescription>
                Book an appointment for a patient with a doctor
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
                <Label htmlFor="doctor">Doctor</Label>
                <Select>
                  <SelectTrigger id="doctor">
                    <SelectValue placeholder="Select doctor" />
                  </SelectTrigger>
                  <SelectContent>
                    {doctors.map((doctor) => (
                      <SelectItem key={doctor.id} value={doctor.id.toString()}>
                        {doctor.name} - {doctor.specialty}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="date">Date</Label>
                  <Input id="date" type="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="time">Time</Label>
                  <Select>
                    <SelectTrigger id="time">
                      <SelectValue placeholder="Select time" />
                    </SelectTrigger>
                    <SelectContent>
                      {timeSlots.map((slot) => (
                        <SelectItem key={slot} value={slot}>
                          {slot}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Appointment Type</Label>
                <Select>
                  <SelectTrigger id="type">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    {appointmentTypes.map((type) => (
                      <SelectItem key={type} value={type.toLowerCase()}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="notes">Notes (Optional)</Label>
                <Input id="notes" placeholder="Any special notes..." />
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setIsNewAppointmentOpen(false)}
              >
                Cancel
              </Button>
              <Button onClick={() => setIsNewAppointmentOpen(false)}>
                Schedule Appointment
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
            <CardDescription>Today&apos;s Appointments</CardDescription>
          </CardHeader>
          <CardContent className="relative">
            <div className="text-2xl font-bold">24</div>
          </CardContent>
        </Card>
        <Card className="glass-card card-hover group relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <CardHeader className="pb-2 relative">
            <CardDescription>Confirmed</CardDescription>
          </CardHeader>
          <CardContent className="relative">
            <div className="text-2xl font-bold text-primary">18</div>
          </CardContent>
        </Card>
        <Card className="glass-card card-hover group relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-warning/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <CardHeader className="pb-2 relative">
            <CardDescription>Pending</CardDescription>
          </CardHeader>
          <CardContent className="relative">
            <div className="text-2xl font-bold text-warning">4</div>
          </CardContent>
        </Card>
        <Card className="glass-card card-hover group relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-destructive/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <CardHeader className="pb-2 relative">
            <CardDescription>Cancelled</CardDescription>
          </CardHeader>
          <CardContent className="relative">
            <div className="text-2xl font-bold text-destructive">2</div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-4">
        {/* Calendar Sidebar */}
        <Card className="lg:col-span-1 glass-card">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <CalendarIcon className="h-4 w-4 text-primary" />
              Calendar
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="rounded-md border border-border/50 w-full"
            />
            <Separator className="my-4" />
            <div className="space-y-3">
              <h4 className="text-sm font-medium">Filter by Doctor</h4>
              <Select value={selectedDoctor} onValueChange={setSelectedDoctor}>
                <SelectTrigger className="bg-muted/50 border-0">
                  <SelectValue placeholder="All doctors" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Doctors</SelectItem>
                  {doctors.map((doctor) => (
                    <SelectItem key={doctor.id} value={doctor.name}>
                      {doctor.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Appointments List */}
        <Card className="lg:col-span-3 glass-card">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                    <Clock className="h-4 w-4 text-primary" />
                  </div>
                  Appointments for{" "}
                  {date?.toLocaleDateString("en-US", {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </CardTitle>
                <CardDescription>
                  {filteredAppointments.length} appointments scheduled
                </CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" className="glass">
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm" className="glass">
                  Today
                </Button>
                <Button variant="outline" size="icon" className="glass">
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="list">
              <TabsList className="mb-4 bg-muted/50">
                <TabsTrigger value="list">List View</TabsTrigger>
                <TabsTrigger value="timeline">Timeline</TabsTrigger>
              </TabsList>

              <TabsContent value="list" className="space-y-4">
                {filteredAppointments.length === 0 ? (
                  <div className="flex h-32 items-center justify-center text-muted-foreground">
                    No appointments scheduled for this day
                  </div>
                ) : (
                  filteredAppointments.map((appointment) => (
                    <div
                      key={appointment.id}
                      className="flex items-center justify-between rounded-lg border p-4 transition-colors hover:bg-muted/50"
                    >
                      <div className="flex items-center gap-4">
                        <div className="text-center">
                          <p className="text-sm font-medium">
                            {appointment.time}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {appointment.endTime}
                          </p>
                        </div>
                        <Separator orientation="vertical" className="h-12" />
                        <Avatar>
                          <AvatarImage
                            src={`/avatars/${appointment.patientId}.png`}
                          />
                          <AvatarFallback className="bg-primary/10 text-primary">
                            {appointment.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{appointment.patient}</p>
                          <p className="text-sm text-muted-foreground">
                            {appointment.type} • {appointment.doctor}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant={getStatusVariant(appointment.status)}>
                          {appointment.status}
                        </Badge>
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                      </div>
                    </div>
                  ))
                )}
              </TabsContent>

              <TabsContent value="timeline" className="space-y-4">
                <div className="relative">
                  {filteredAppointments.map((appointment, index) => (
                    <div key={appointment.id} className="flex gap-4 pb-8">
                      <div className="flex flex-col items-center">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-medium">
                          {appointment.time.split(" ")[0]}
                        </div>
                        {index < filteredAppointments.length - 1 && (
                          <div className="h-full w-px bg-border" />
                        )}
                      </div>
                      <Card className="flex-1">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <Avatar className="h-8 w-8">
                                <AvatarFallback className="bg-primary/10 text-primary text-xs">
                                  {appointment.avatar}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-medium">
                                  {appointment.patient}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                  {appointment.type}
                                </p>
                              </div>
                            </div>
                            <Badge variant={getStatusVariant(appointment.status)}>
                              {appointment.status}
                            </Badge>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
