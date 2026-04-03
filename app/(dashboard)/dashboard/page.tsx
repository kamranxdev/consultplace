"use client";

import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Clock,
  DollarSign,
  MoreHorizontal,
  Plus,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// Stats cards data
const stats = [
  {
    title: "Total Patients",
    value: "2,847",
    change: "+12.5%",
    trend: "up",
    icon: Users,
    description: "from last month",
    color: "primary",
  },
  {
    title: "Today's Appointments",
    value: "24",
    change: "+4",
    trend: "up",
    icon: Calendar,
    description: "scheduled today",
    color: "chart-2",
  },
  {
    title: "Monthly Revenue",
    value: "$48,352",
    change: "+8.2%",
    trend: "up",
    icon: DollarSign,
    description: "from last month",
    color: "success",
  },
  {
    title: "Active Cases",
    value: "156",
    change: "-3",
    trend: "down",
    icon: Activity,
    description: "ongoing treatments",
    color: "warning",
  },
];

// Today's appointments
const todayAppointments = [
  {
    id: 1,
    patient: "John Anderson",
    time: "09:00 AM",
    type: "General Checkup",
    status: "confirmed",
    avatar: "JA",
  },
  {
    id: 2,
    patient: "Sarah Mitchell",
    time: "10:30 AM",
    type: "Follow-up",
    status: "confirmed",
    avatar: "SM",
  },
  {
    id: 3,
    patient: "Michael Brown",
    time: "11:00 AM",
    type: "Lab Results Review",
    status: "pending",
    avatar: "MB",
  },
  {
    id: 4,
    patient: "Emily Davis",
    time: "02:00 PM",
    type: "Consultation",
    status: "confirmed",
    avatar: "ED",
  },
  {
    id: 5,
    patient: "Robert Wilson",
    time: "03:30 PM",
    type: "Prescription Renewal",
    status: "confirmed",
    avatar: "RW",
  },
];

// Recent patients
const recentPatients = [
  {
    id: 1,
    name: "Maria Garcia",
    age: 45,
    lastVisit: "Jan 17, 2026",
    condition: "Diabetes Type 2",
    avatar: "MG",
  },
  {
    id: 2,
    name: "James Thompson",
    age: 62,
    lastVisit: "Jan 16, 2026",
    condition: "Hypertension",
    avatar: "JT",
  },
  {
    id: 3,
    name: "Linda Martinez",
    age: 38,
    lastVisit: "Jan 15, 2026",
    condition: "Routine Checkup",
    avatar: "LM",
  },
  {
    id: 4,
    name: "David Lee",
    age: 55,
    lastVisit: "Jan 14, 2026",
    condition: "Cardiac Care",
    avatar: "DL",
  },
];

// Quick actions
const quickActions = [
  {
    title: "Add Patient",
    description: "Register new patient",
    icon: Users,
    href: "/patients/new",
    color: "from-primary/20 to-primary/5",
  },
  {
    title: "Schedule",
    description: "Book appointment",
    icon: Calendar,
    href: "/appointments",
    color: "from-chart-2/20 to-chart-2/5",
  },
  {
    title: "Create Invoice",
    description: "Generate billing",
    icon: DollarSign,
    href: "/billing",
    color: "from-success/20 to-success/5",
  },
  {
    title: "View Analytics",
    description: "Check insights",
    icon: Activity,
    href: "/analytics",
    color: "from-warning/20 to-warning/5",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-bold tracking-tight">
              Good morning, <span className="text-gradient">Dr. Wilson</span>
            </h1>
            <span className="text-3xl">👋</span>
          </div>
          <p className="text-muted-foreground">
            Here&apos;s what&apos;s happening with your practice today.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="glass group">
            <Sparkles className="mr-2 h-4 w-4 group-hover:animate-pulse" />
            AI Insights
          </Button>
          <Button className="gap-2 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-shadow">
            <Plus className="h-4 w-4" />
            New Appointment
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Card
            key={stat.title}
            className="glass-card card-hover group overflow-hidden relative"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <CardHeader className="flex flex-row items-center justify-between pb-2 relative">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/20 transition-all duration-300">
                <stat.icon className="h-5 w-5 text-primary" />
              </div>
            </CardHeader>
            <CardContent className="relative">
              <div className="text-3xl font-bold">{stat.value}</div>
              <div className="flex items-center gap-1.5 mt-1">
                <span
                  className={`inline-flex items-center gap-0.5 text-xs font-medium px-1.5 py-0.5 rounded-full ${
                    stat.trend === "up" 
                      ? "text-success bg-success/10" 
                      : "text-destructive bg-destructive/10"
                  }`}
                >
                  <TrendingUp
                    className={`h-3 w-3 ${
                      stat.trend === "down" ? "rotate-180" : ""
                    }`}
                  />
                  {stat.change}
                </span>
                <span className="text-xs text-muted-foreground">
                  {stat.description}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-7">
        {/* Today's Appointments */}
        <Card className="lg:col-span-4 glass-card">
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="space-y-1">
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                Today&apos;s Schedule
              </CardTitle>
              <CardDescription>
                You have {todayAppointments.length} appointments today
              </CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="gap-1 text-primary" asChild>
              <Link href="/appointments">
                View All
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {todayAppointments.map((appointment) => (
                <div
                  key={appointment.id}
                  className="flex items-center justify-between p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors group"
                >
                  <div className="flex items-center gap-4">
                    <Avatar className="h-11 w-11 ring-2 ring-background">
                      <AvatarImage src={`/avatars/${appointment.id}.png`} />
                      <AvatarFallback className="bg-gradient-to-br from-primary/20 to-primary/10 text-primary font-medium">
                        {appointment.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{appointment.patient}</p>
                      <p className="text-sm text-muted-foreground">
                        {appointment.type}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className="font-medium text-sm">{appointment.time}</p>
                      <Badge
                        variant={
                          appointment.status === "confirmed"
                            ? "default"
                            : "secondary"
                        }
                        className="text-xs"
                      >
                        {appointment.status}
                      </Badge>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="glass-card">
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuItem>Reschedule</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          Cancel
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Patients */}
        <Card className="lg:col-span-3 glass-card">
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="space-y-1">
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-chart-2" />
                Recent Patients
              </CardTitle>
              <CardDescription>
                Patients you&apos;ve seen this week
              </CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="gap-1 text-primary" asChild>
              <Link href="/patients">
                View All
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentPatients.map((patient) => (
                <div
                  key={patient.id}
                  className="flex items-center gap-4 p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors group cursor-pointer"
                >
                  <Avatar className="h-11 w-11 ring-2 ring-background">
                    <AvatarImage src={`/avatars/patient-${patient.id}.png`} />
                    <AvatarFallback className="bg-gradient-to-br from-chart-2/20 to-chart-2/10 text-chart-2 font-medium">
                      {patient.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="font-medium truncate">{patient.name}</p>
                      <span className="text-xs text-muted-foreground">
                        {patient.lastVisit}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground truncate">
                      {patient.condition} • Age {patient.age}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="glass-card overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-chart-2/5" />
        <CardHeader className="relative">
          <CardTitle className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
              <Sparkles className="h-4 w-4 text-primary" />
            </div>
            Quick Actions
          </CardTitle>
          <CardDescription>
            Common tasks you can perform quickly
          </CardDescription>
        </CardHeader>
        <CardContent className="relative">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {quickActions.map((action) => (
              <Link
                key={action.title}
                href={action.href}
                className={`group flex flex-col items-center gap-3 p-6 rounded-2xl bg-gradient-to-br ${action.color} border border-border/30 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1 transition-all duration-300`}
              >
                <div className="h-14 w-14 rounded-xl bg-background/90 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 group-hover:shadow-lg transition-all duration-300 shadow-sm">
                  <action.icon className="h-6 w-6 text-foreground group-hover:text-primary transition-colors" />
                </div>
                <div className="text-center">
                  <p className="font-semibold group-hover:text-primary transition-colors">{action.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {action.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
