"use client"

import { useState, useMemo } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChevronLeft, ChevronRight, ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react'
import { cn } from "@/lib/utils"

export function TransactionTable({
  searchTerm = "",
  statusFilter = [],
  instituteFilter = [],
  dateFrom = null,
  dateTo = null,
  transactions = [],
}) {
  const [currentPage, setCurrentPage] = useState(1)
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [sortField, setSortField] = useState(null)
  const [sortDirection, setSortDirection] = useState(null)

  // Filter and sort data
  const filteredAndSortedData = useMemo(() => {
    const filtered = transactions.filter((transaction) => {
      const matchesSearch =
        searchTerm === "" ||
        Object.values(transaction).some((value) => value.toString().toLowerCase().includes(searchTerm.toLowerCase()))

      const matchesStatus = statusFilter.length === 0 || statusFilter.includes(transaction.status)
      const matchesInstitute = instituteFilter.length === 0 || instituteFilter.includes(transaction.instituteName)

      // Date filtering
      let matchesDate = true
      if (dateFrom || dateTo) {
        try {
          const [datePart] = transaction.dateTime.split(" ")
          const [day, month, year] = datePart.split("/")
          const transactionDate = new Date(Number.parseInt(year), Number.parseInt(month) - 1, Number.parseInt(day))

          if (dateFrom && dateTo) {
            matchesDate = transactionDate >= dateFrom && transactionDate <= dateTo
          } else if (dateFrom) {
            matchesDate = transactionDate >= dateFrom
          } else if (dateTo) {
            matchesDate = transactionDate <= dateTo
          }
        } catch (error) {
          matchesDate = true
        }
      }

      return matchesSearch && matchesStatus && matchesInstitute && matchesDate
    })

    if (sortField && sortDirection) {
      filtered.sort((a, b) => {
        const aValue = a[sortField]
        const bValue = b[sortField]

        if (sortDirection === "asc") {
          return aValue > bValue ? 1 : -1
        } else {
          return aValue < bValue ? 1 : -1
        }
      })
    }

    return filtered
  }, [searchTerm, statusFilter, instituteFilter, dateFrom, dateTo, sortField, sortDirection, transactions])

  const totalPages = Math.ceil(filteredAndSortedData.length / rowsPerPage)
  const startIndex = (currentPage - 1) * rowsPerPage
  const paginatedData = filteredAndSortedData.slice(startIndex, startIndex + rowsPerPage)

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : sortDirection === "desc" ? null : "asc")
      if (sortDirection === "desc") {
        setSortField(null)
      }
    } else {
      setSortField(field)
      setSortDirection("asc")
    }
  }

  const getSortIcon = (field) => {
    if (sortField !== field) return <ArrowUpDown className="h-4 w-4" />
    if (sortDirection === "asc") return <ArrowUp className="h-4 w-4" />
    if (sortDirection === "desc") return <ArrowDown className="h-4 w-4" />
    return <ArrowUpDown className="h-4 w-4" />
  }

  const getStatusBadge = (status) => {
    const variants = {
      Success: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
      Pending: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
      Failed: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
    }

    return <Badge className={cn("font-medium", variants[status])}>{status}</Badge>
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Transaction Overview</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-muted-foreground">Rows per page:</span>
              <select
                value={rowsPerPage}
                onChange={(e) => {
                  setRowsPerPage(Number(e.target.value))
                  setCurrentPage(1)
                }}
                className="border rounded px-2 py-1 text-sm bg-background"
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
              </select>
            </div>
            <div className="text-sm text-muted-foreground">
              Showing {startIndex + 1} to {Math.min(startIndex + rowsPerPage, filteredAndSortedData.length)} of{" "}
              {filteredAndSortedData.length} entries
            </div>
          </div>

          <div className="border rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="w-16">Sr No</TableHead>
                  <TableHead>
                    <Button
                      variant="ghost"
                      onClick={() => handleSort("instituteName")}
                      className="h-auto p-0 font-semibold"
                    >
                      Institute Name {getSortIcon("instituteName")}
                    </Button>
                  </TableHead>
                  <TableHead>
                    <Button variant="ghost" onClick={() => handleSort("dateTime")} className="h-auto p-0 font-semibold">
                      Date & Time {getSortIcon("dateTime")}
                    </Button>
                  </TableHead>
                  <TableHead>Order ID</TableHead>
                  <TableHead>
                    <Button
                      variant="ghost"
                      onClick={() => handleSort("orderAmount")}
                      className="h-auto p-0 font-semibold"
                    >
                      Order Amt {getSortIcon("orderAmount")}
                    </Button>
                  </TableHead>
                  <TableHead>Transaction Amt</TableHead>
                  <TableHead>Payment Method</TableHead>
                  <TableHead>
                    <Button variant="ghost" onClick={() => handleSort("status")} className="h-auto p-0 font-semibold">
                      Status {getSortIcon("status")}
                    </Button>
                  </TableHead>
                  <TableHead>Student Name</TableHead>
                  <TableHead>Phone No</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedData.map((transaction, index) => (
                  <TableRow key={transaction.id} className="hover:bg-muted/50">
                    <TableCell className="font-medium">{startIndex + index + 1}</TableCell>
                    <TableCell className="font-medium">{transaction.instituteName}</TableCell>
                    <TableCell className="text-sm">{transaction.dateTime}</TableCell>
                    <TableCell className="font-mono text-sm">{transaction.orderId}</TableCell>
                    <TableCell className="font-medium">₹{transaction.orderAmount}</TableCell>
                    <TableCell className="font-medium">₹{transaction.transactionAmount}</TableCell>
                    <TableCell>{transaction.paymentMethod}</TableCell>
                    <TableCell>{getStatusBadge(transaction.status)}</TableCell>
                    <TableCell>{transaction.studentName}</TableCell>
                    <TableCell>{transaction.phoneNo}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              Page {currentPage} of {totalPages}
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
              >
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
