"use client";

import {
  Activity,
  ArrowDown,
  ArrowUp,
  Calendar,
  DollarSign,
  Download,
  TrendingUp,
  Users,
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
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from "recharts";

// Chart configurations
const patientTrendsConfig = {
  patients: {
    label: "New Patients",
    color: "var(--chart-1)",
  },
  visits: {
    label: "Total Visits",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

const revenueConfig = {
  revenue: {
    label: "Revenue",
    color: "var(--chart-1)",
  },
  expenses: {
    label: "Expenses",
    color: "var(--chart-3)",
  },
} satisfies ChartConfig;

const departmentConfig = {
  general: {
    label: "General Practice",
    color: "var(--chart-1)",
  },
  cardiology: {
    label: "Cardiology",
    color: "var(--chart-2)",
  },
  pediatrics: {
    label: "Pediatrics",
    color: "var(--chart-3)",
  },
  orthopedics: {
    label: "Orthopedics",
    color: "var(--chart-4)",
  },
  other: {
    label: "Other",
    color: "var(--chart-5)",
  },
} satisfies ChartConfig;

// Mock data
const patientTrendsData = [
  { month: "Jul", patients: 145, visits: 456 },
  { month: "Aug", patients: 162, visits: 523 },
  { month: "Sep", patients: 138, visits: 487 },
  { month: "Oct", patients: 175, visits: 612 },
  { month: "Nov", patients: 189, visits: 678 },
  { month: "Dec", patients: 127, visits: 534 },
  { month: "Jan", patients: 203, visits: 745 },
];

const revenueData = [
  { month: "Jul", revenue: 42000, expenses: 28000 },
  { month: "Aug", revenue: 45000, expenses: 29500 },
  { month: "Sep", revenue: 38000, expenses: 27000 },
  { month: "Oct", revenue: 52000, expenses: 31000 },
  { month: "Nov", revenue: 48000, expenses: 30500 },
  { month: "Dec", revenue: 44000, expenses: 29000 },
  { month: "Jan", revenue: 48352, expenses: 32000 },
];

const departmentData = [
  { name: "General Practice", value: 42, fill: "var(--chart-1)" },
  { name: "Cardiology", value: 23, fill: "var(--chart-2)" },
  { name: "Pediatrics", value: 18, fill: "var(--chart-3)" },
  { name: "Orthopedics", value: 12, fill: "var(--chart-4)" },
  { name: "Other", value: 5, fill: "var(--chart-5)" },
];

const appointmentsByDayData = [
  { day: "Mon", appointments: 32 },
  { day: "Tue", appointments: 28 },
  { day: "Wed", appointments: 35 },
  { day: "Thu", appointments: 42 },
  { day: "Fri", appointments: 38 },
  { day: "Sat", appointments: 15 },
  { day: "Sun", appointments: 8 },
];

const topDoctors = [
  { name: "Dr. Sarah Wilson", specialty: "General Practice", patients: 312, revenue: "$46,800", rating: 4.9 },
  { name: "Dr. Michael Chen", specialty: "Cardiology", patients: 245, revenue: "$42,350", rating: 4.8 },
  { name: "Dr. Emily Roberts", specialty: "Pediatrics", patients: 198, revenue: "$29,700", rating: 4.9 },
  { name: "Dr. James Thompson", specialty: "Orthopedics", patients: 167, revenue: "$33,400", rating: 4.7 },
];

const appointmentConfig = {
  appointments: {
    label: "Appointments",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            <span className="text-gradient">Analytics</span> Dashboard
          </h1>
          <p className="text-muted-foreground">
            Comprehensive insights into your practice performance
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Select defaultValue="30days">
            <SelectTrigger className="w-[150px] bg-muted/50 border-0">
              <SelectValue placeholder="Time period" />
            </SelectTrigger>
            <SelectContent className="glass-card">
              <SelectItem value="7days">Last 7 days</SelectItem>
              <SelectItem value="30days">Last 30 days</SelectItem>
              <SelectItem value="90days">Last 90 days</SelectItem>
              <SelectItem value="12months">Last 12 months</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" className="glass group hover:border-primary/50">
            <Download className="mr-2 h-4 w-4 group-hover:text-primary transition-colors" />
            Export Report
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="glass-card card-hover group relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <CardHeader className="flex flex-row items-center justify-between pb-2 relative">
            <CardDescription>Total Patients</CardDescription>
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
              <Users className="h-4 w-4 text-primary" />
            </div>
          </CardHeader>
          <CardContent className="relative">
            <div className="text-2xl font-bold">2,847</div>
            <div className="flex items-center gap-1 text-xs">
              <Badge variant="default" className="gap-1 px-1.5 py-0.5">
                <ArrowUp className="h-3 w-3" />
                12.5%
              </Badge>
              <span className="text-muted-foreground">vs last month</span>
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card card-hover group relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-chart-2/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <CardHeader className="flex flex-row items-center justify-between pb-2 relative">
            <CardDescription>Monthly Appointments</CardDescription>
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-chart-2/20 to-chart-2/5 flex items-center justify-center">
              <Calendar className="h-4 w-4 text-chart-2" />
            </div>
          </CardHeader>
          <CardContent className="relative">
            <div className="text-2xl font-bold">745</div>
            <div className="flex items-center gap-1 text-xs">
              <Badge variant="default" className="gap-1 px-1.5 py-0.5">
                <ArrowUp className="h-3 w-3" />
                8.2%
              </Badge>
              <span className="text-muted-foreground">vs last month</span>
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card card-hover group relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-success/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <CardHeader className="flex flex-row items-center justify-between pb-2 relative">
            <CardDescription>Revenue (MTD)</CardDescription>
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-success/20 to-success/5 flex items-center justify-center">
              <DollarSign className="h-4 w-4 text-success" />
            </div>
          </CardHeader>
          <CardContent className="relative">
            <div className="text-2xl font-bold">$48,352</div>
            <div className="flex items-center gap-1 text-xs">
              <Badge variant="default" className="gap-1 px-1.5 py-0.5">
                <ArrowUp className="h-3 w-3" />
                9.8%
              </Badge>
              <span className="text-muted-foreground">vs last month</span>
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card card-hover group relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-warning/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <CardHeader className="flex flex-row items-center justify-between pb-2 relative">
            <CardDescription>Avg. Patient Satisfaction</CardDescription>
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-warning/20 to-warning/5 flex items-center justify-center">
              <Activity className="h-4 w-4 text-warning" />
            </div>
          </CardHeader>
          <CardContent className="relative">
            <div className="text-2xl font-bold">4.8/5.0</div>
            <div className="flex items-center gap-1 text-xs">
              <Badge variant="secondary" className="gap-1 px-1.5 py-0.5">
                <ArrowDown className="h-3 w-3" />
                0.1
              </Badge>
              <span className="text-muted-foreground">vs last month</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Patient Trends */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                <TrendingUp className="h-4 w-4 text-primary" />
              </div>
              Patient Trends
            </CardTitle>
            <CardDescription>
              New patient registrations and total visits over time
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={patientTrendsConfig} className="h-[300px]">
              <LineChart data={patientTrendsData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line
                  type="monotone"
                  dataKey="patients"
                  stroke="var(--chart-1)"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="visits"
                  stroke="var(--chart-2)"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Revenue Analytics */}
        <Card>
          <CardHeader>
            <CardTitle>Revenue vs Expenses</CardTitle>
            <CardDescription>
              Monthly financial performance comparison
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={revenueConfig} className="h-[300px]">
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="revenue" fill="var(--chart-1)" radius={4} />
                <Bar dataKey="expenses" fill="var(--chart-3)" radius={4} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Department Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Patient Distribution by Department</CardTitle>
            <CardDescription>
              Percentage of patients across medical departments
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center">
              <ChartContainer config={departmentConfig} className="h-[300px] w-full">
                <PieChart>
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Pie
                    data={departmentData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    strokeWidth={2}
                  />
                </PieChart>
              </ChartContainer>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
              {departmentData.map((dept) => (
                <div key={dept.name} className="flex items-center gap-2">
                  <div
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: dept.fill }}
                  />
                  <span className="text-muted-foreground">
                    {dept.name}: {dept.value}%
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Appointments by Day */}
        <Card>
          <CardHeader>
            <CardTitle>Appointments by Day of Week</CardTitle>
            <CardDescription>
              Average appointment distribution throughout the week
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={appointmentConfig} className="h-[300px]">
              <BarChart data={appointmentsByDayData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="appointments" fill="var(--chart-1)" radius={4} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Doctor Performance */}
      <Card>
        <CardHeader>
          <CardTitle>Doctor Performance</CardTitle>
          <CardDescription>
            Top performing doctors based on patient count and revenue
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Doctor</TableHead>
                <TableHead>Specialty</TableHead>
                <TableHead className="text-right">Patients</TableHead>
                <TableHead className="text-right">Revenue</TableHead>
                <TableHead className="text-right">Rating</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {topDoctors.map((doctor, index) => (
                <TableRow key={doctor.name}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-primary/10 text-primary text-xs">
                          {doctor.name.split(" ").map((n) => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{doctor.name}</span>
                      {index === 0 && (
                        <Badge variant="default" className="ml-2">
                          Top Performer
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>{doctor.specialty}</TableCell>
                  <TableCell className="text-right">{doctor.patients}</TableCell>
                  <TableCell className="text-right font-medium">
                    {doctor.revenue}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <TrendingUp className="h-4 w-4 text-success" />
                      {doctor.rating}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
