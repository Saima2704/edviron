"use client"

// UI Components Showcase - All layout components used in the Transaction Dashboard

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Checkbox } from "@/components/ui/checkbox"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import {
  LayoutDashboard,
  Building2,
  Search,
  Menu,
  X,
  Filter,
  CalendarIcon,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
  RotateCcw,
} from "lucide-react"

// 1. SIDEBAR LAYOUT COMPONENT
export function SidebarLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const navigation = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "Schools", href: "/schools", icon: Building2 },
    { name: "Status Check", href: "/status-check", icon: Search },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <div className="fixed inset-y-0 left-0 z-50 w-64 bg-card border-r transform transition-transform duration-200 ease-in-out lg:translate-x-0">
        <div className="flex h-16 items-center justify-between px-6 border-b">
          <h1 className="text-xl font-semibold text-foreground">Transaction Hub</h1>
          <Button variant="ghost" size="sm" className="lg:hidden" onClick={() => setSidebarOpen(false)}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        <nav className="mt-6 px-3">
          <ul className="space-y-2">
            {navigation.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors text-muted-foreground hover:text-foreground hover:bg-accent"
                >
                  <item.icon className="h-4 w-4" />
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Main content area */}
      <div className="lg:pl-64">
        {/* Top header */}
        <header className="sticky top-0 z-30 bg-background/95 backdrop-blur border-b">
          <div className="flex h-16 items-center justify-between px-6">
            <Button variant="ghost" size="sm" className="lg:hidden" onClick={() => setSidebarOpen(true)}>
              <Menu className="h-4 w-4" />
            </Button>
            <div className="flex items-center gap-4 ml-auto">
              <Button variant="outline" size="sm">
                Toggle Theme
              </Button>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="p-6">
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Dashboard Content</h1>
              <p className="text-muted-foreground mt-2">Your main content goes here</p>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

// 2. FILTER CONTROLS COMPONENT
export function FilterControls() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStatuses, setSelectedStatuses] = useState([])
  const [dateFrom, setDateFrom] = useState(null)

  const statusOptions = ["Success", "Pending", "Failed"]

  return (
    <Card>
      <CardContent className="p-6">
        <div className="space-y-4">
          {/* Search Bar */}
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search transactions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline" size="sm">
              <RotateCcw className="h-4 w-4 mr-2" />
              Clear All
            </Button>
          </div>

          {/* Filter Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Date Picker */}
            <div className="space-y-2">
              <Label>Date From</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full justify-start text-left font-normal bg-transparent">
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    Select date
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar mode="single" initialFocus />
                </PopoverContent>
              </Popover>
            </div>

            {/* Status Filter Dropdown */}
            <div className="space-y-2">
              <Label>Status</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Filter className="mr-2 h-4 w-4" />
                    All statuses
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-56" align="start">
                  <div className="space-y-2">
                    {statusOptions.map((status) => (
                      <div key={status} className="flex items-center space-x-2">
                        <Checkbox id={`status-${status}`} />
                        <Label htmlFor={`status-${status}`} className="text-sm font-normal">
                          {status}
                        </Label>
                      </div>
                    ))}
                  </div>
                </PopoverContent>
              </Popover>
            </div>
          </div>

          {/* Active Filters */}
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary" className="gap-1">
              Status: Success
              <X className="h-3 w-3 cursor-pointer" />
            </Badge>
            <Badge variant="secondary" className="gap-1">
              From: Dec 14, 2024
              <X className="h-3 w-3 cursor-pointer" />
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// 3. DATA TABLE COMPONENT
export function DataTable() {
  const [currentPage, setCurrentPage] = useState(1)
  const [rowsPerPage, setRowsPerPage] = useState(10)

  const sampleData = [
    {
      id: 1,
      instituteName: "Bhavans Newsprint Vidyalaya",
      dateTime: "14/12/2024 6:12:39 pm",
      orderId: "608A17341801088057031",
      orderAmount: "₹1,050",
      status: "Success",
      studentName: "DHANIR PRAJAL",
      phoneNo: "9544373742",
    },
    {
      id: 2,
      instituteName: "St. Mary's High School",
      dateTime: "14/12/2024 5:45:22 pm",
      orderId: "608A17341801088057032",
      orderAmount: "₹2,500",
      status: "Pending",
      studentName: "RAHUL SHARMA",
      phoneNo: "9876543210",
    },
  ]

  const getStatusBadge = (status) => {
    const variants = {
      Success: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
      Pending: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
      Failed: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
    }
    return <Badge className={variants[status]}>{status}</Badge>
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Transaction Overview</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Table Controls */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-muted-foreground">Rows per page:</span>
              <select
                value={rowsPerPage}
                onChange={(e) => setRowsPerPage(Number(e.target.value))}
                className="border rounded px-2 py-1 text-sm bg-background"
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
              </select>
            </div>
            <div className="text-sm text-muted-foreground">
              Showing 1 to {sampleData.length} of {sampleData.length} entries
            </div>
          </div>

          {/* Table */}
          <div className="border rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="w-16">Sr No</TableHead>
                  <TableHead>
                    <Button variant="ghost" className="h-auto p-0 font-semibold">
                      Institute Name <ArrowUpDown className="h-4 w-4" />
                    </Button>
                  </TableHead>
                  <TableHead>Date & Time</TableHead>
                  <TableHead>Order ID</TableHead>
                  <TableHead>Order Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Student Name</TableHead>
                  <TableHead>Phone No</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sampleData.map((transaction, index) => (
                  <TableRow key={transaction.id} className="hover:bg-muted/50">
                    <TableCell className="font-medium">{index + 1}</TableCell>
                    <TableCell className="font-medium">{transaction.instituteName}</TableCell>
                    <TableCell className="text-sm">{transaction.dateTime}</TableCell>
                    <TableCell className="font-mono text-sm">{transaction.orderId}</TableCell>
                    <TableCell className="font-medium">{transaction.orderAmount}</TableCell>
                    <TableCell>{getStatusBadge(transaction.status)}</TableCell>
                    <TableCell>{transaction.studentName}</TableCell>
                    <TableCell>{transaction.phoneNo}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">Page 1 of 1</div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" disabled>
                <ChevronLeft className="h-4 w-4" />
                Previous
              </Button>
              <Button variant="outline" size="sm" disabled>
                Next
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// 4. CARD LAYOUTS COMPONENT
export function CardLayouts() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {/* Basic Card */}
      <Card>
        <CardHeader>
          <CardTitle>Basic Card</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">This is a basic card component with header and content.</p>
        </CardContent>
      </Card>

      {/* Stats Card */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Transactions</p>
              <p className="text-2xl font-bold">1,234</p>
            </div>
            <div className="h-8 w-8 bg-primary/10 rounded-full flex items-center justify-center">
              <LayoutDashboard className="h-4 w-4 text-primary" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Card */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <Button className="w-full" variant="default">
            Primary Action
          </Button>
          <Button className="w-full bg-transparent" variant="outline">
            Secondary Action
          </Button>
          <Button className="w-full" variant="ghost">
            Tertiary Action
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}

// 5. MAIN SHOWCASE COMPONENT
export default function UIComponentsShowcase() {
  return (
    <div className="min-h-screen bg-background p-8 space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-foreground mb-2">UI Components Showcase</h1>
        <p className="text-muted-foreground">All the layout components used in the Transaction Dashboard</p>
      </div>

      <div className="space-y-8">
        <section>
          <h2 className="text-2xl font-semibold mb-4">1. Sidebar Layout</h2>
          <div className="h-96 border rounded-lg overflow-hidden">
            <SidebarLayout />
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">2. Filter Controls</h2>
          <FilterControls />
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">3. Data Table</h2>
          <DataTable />
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">4. Card Layouts</h2>
          <CardLayouts />
        </section>
      </div>
    </div>
  )
}
