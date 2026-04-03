"use client";

import { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  RefreshCw,
  Upload,
  XCircle,
} from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

// Mock migration history
const migrationHistory = [
  {
    id: "MIG-001",
    filename: "patients_batch_1.xlsx",
    date: "Jan 15, 2026",
    records: 500,
    success: 498,
    failed: 2,
    status: "completed",
  },
  {
    id: "MIG-002",
    filename: "patients_batch_2.xlsx",
    date: "Jan 14, 2026",
    records: 750,
    success: 750,
    failed: 0,
    status: "completed",
  },
  {
    id: "MIG-003",
    filename: "patients_batch_3.xlsx",
    date: "Jan 13, 2026",
    records: 750,
    success: 745,
    failed: 5,
    status: "completed",
  },
];

export default function MigrationPage() {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadComplete, setUploadComplete] = useState(false);

  const handleUpload = () => {
    setIsUploading(true);
    setUploadComplete(false);
    setUploadProgress(0);

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          setUploadComplete(true);
          return 100;
        }
        return prev + 10;
      });
    }, 500);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            <span className="text-gradient">Data</span> Migration
          </h1>
          <p className="text-muted-foreground">
            Import patient records from Excel files
          </p>
        </div>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Download Template
        </Button>
      </div>

      {/* Migration Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Total Migrated</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2,000</div>
            <p className="text-xs text-muted-foreground">patient records</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Successful</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">1,993</div>
            <p className="text-xs text-muted-foreground">99.65% success rate</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Failed</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">7</div>
            <p className="text-xs text-muted-foreground">requires review</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Pending</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">847</div>
            <p className="text-xs text-muted-foreground">remaining records</p>
          </CardContent>
        </Card>
      </div>

      {/* Upload Section */}
      <Card>
        <CardHeader>
          <CardTitle>Upload Patient Data</CardTitle>
          <CardDescription>
            Upload an Excel file (.xlsx) containing patient records for
            migration
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Upload Area */}
          <div
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
              isUploading
                ? "border-primary bg-primary/5"
                : "border-border hover:border-primary/50"
            }`}
          >
            {isUploading ? (
              <div className="space-y-4">
                <RefreshCw className="h-12 w-12 mx-auto text-primary animate-spin" />
                <div className="space-y-2">
                  <p className="font-medium">Importing data...</p>
                  <Progress value={uploadProgress} className="max-w-xs mx-auto" />
                  <p className="text-sm text-muted-foreground">
                    {uploadProgress}% complete
                  </p>
                </div>
              </div>
            ) : uploadComplete ? (
              <div className="space-y-4">
                <CheckCircle2 className="h-12 w-12 mx-auto text-success" />
                <div>
                  <p className="font-medium text-success">
                    Import completed successfully!
                  </p>
                  <p className="text-sm text-muted-foreground">
                    500 records imported, 2 require review
                  </p>
                </div>
                <Button
                  variant="outline"
                  onClick={() => setUploadComplete(false)}
                >
                  Import Another File
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                <FileSpreadsheet className="h-12 w-12 mx-auto text-muted-foreground" />
                <div>
                  <p className="font-medium">
                    Drop your Excel file here, or click to browse
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Supports .xlsx files up to 10MB
                  </p>
                </div>
                <Button onClick={handleUpload}>
                  <Upload className="mr-2 h-4 w-4" />
                  Select File
                </Button>
              </div>
            )}
          </div>

          {/* Requirements */}
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>File Requirements</AlertTitle>
            <AlertDescription>
              <ul className="mt-2 list-disc list-inside text-sm space-y-1">
                <li>
                  Required columns: First Name, Last Name, Date of Birth, Phone,
                  Email
                </li>
                <li>
                  Optional columns: Address, City, State, ZIP, Insurance
                  Provider, Policy Number
                </li>
                <li>Date format should be YYYY-MM-DD or MM/DD/YYYY</li>
                <li>Phone numbers should include area code</li>
              </ul>
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>

      {/* Migration History */}
      <Card>
        <CardHeader>
          <CardTitle>Migration History</CardTitle>
          <CardDescription>
            Previous data migration activities and their status
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Migration ID</TableHead>
                  <TableHead>File Name</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Total Records</TableHead>
                  <TableHead className="text-right">Successful</TableHead>
                  <TableHead className="text-right">Failed</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {migrationHistory.map((migration) => (
                  <TableRow key={migration.id}>
                    <TableCell className="font-mono text-sm">
                      {migration.id}
                    </TableCell>
                    <TableCell className="flex items-center gap-2">
                      <FileSpreadsheet className="h-4 w-4 text-muted-foreground" />
                      {migration.filename}
                    </TableCell>
                    <TableCell>{migration.date}</TableCell>
                    <TableCell className="text-right">
                      {migration.records}
                    </TableCell>
                    <TableCell className="text-right text-primary">
                      {migration.success}
                    </TableCell>
                    <TableCell className="text-right">
                      {migration.failed > 0 ? (
                        <span className="text-destructive">
                          {migration.failed}
                        </span>
                      ) : (
                        <span className="text-muted-foreground">0</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          migration.failed === 0 ? "default" : "secondary"
                        }
                      >
                        {migration.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Failed Records Review */}
      <Card>
        <CardHeader>
          <CardTitle>Failed Records</CardTitle>
          <CardDescription>
            Records that failed validation and require manual review
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Row #</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Error</TableHead>
                  <TableHead>Source File</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>245</TableCell>
                  <TableCell>John Doe</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2 text-destructive">
                      <XCircle className="h-4 w-4" />
                      Invalid date format in DOB field
                    </div>
                  </TableCell>
                  <TableCell>patients_batch_1.xlsx</TableCell>
                  <TableCell className="text-right">
                    <Button variant="outline" size="sm">
                      Fix & Retry
                    </Button>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>312</TableCell>
                  <TableCell>Jane Smith</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2 text-destructive">
                      <XCircle className="h-4 w-4" />
                      Duplicate phone number detected
                    </div>
                  </TableCell>
                  <TableCell>patients_batch_1.xlsx</TableCell>
                  <TableCell className="text-right">
                    <Button variant="outline" size="sm">
                      Fix & Retry
                    </Button>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
