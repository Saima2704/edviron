"use client"

import { useState, useEffect } from "react"
import { TransactionTable } from "@/components/TransactionTable"
import { TransactionFilters } from "@/components/TransactionFilters"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, DollarSign, Users } from "lucide-react"
import { DashboardLayout } from "@/components/DashboardLayout"

export function Dashboard() {
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    searchTerm: "",
    statusFilter: [],
    instituteFilter: [],
    dateFrom: null,
    dateTo: null,
  })

  const [stats, setStats] = useState({
    totalTransactions: 0,
    successfulTransactions: 0,
    totalAmount: 0,
    successRate: 0,
    pendingOrders: 0,
    completedOrders: 0,
  })

  useEffect(() => {
    fetchTransactions()
  }, [filters])

  const fetchTransactions = async () => {
    try {
      setLoading(true)
      const queryParams = new URLSearchParams()

      if (filters.searchTerm) queryParams.append("search", filters.searchTerm)
      if (filters.statusFilter.length > 0) queryParams.append("status", filters.statusFilter.join(","))
      if (filters.instituteFilter.length > 0) queryParams.append("institute", filters.instituteFilter.join(","))
      if (filters.dateFrom) queryParams.append("startDate", filters.dateFrom.toISOString())
      if (filters.dateTo) queryParams.append("endDate", filters.dateTo.toISOString())

      const url = `${import.meta.env.VITE_API_BASE_URL}/api/transactions?${queryParams}`

      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()

      // ✅ Your API returns { page, limit, count, data: [] }
      const transactionsArray = data.data || []

      // Transform API response to frontend structure
      const transformedTransactions = transactionsArray.map(transaction => ({
        id: transaction._id,
        transactionId: transaction._id,
        studentName: transaction.student_info?.name,
        studentId: transaction.student_info?.student_id,
        email: transaction.student_info?.email,
        className: transaction.class || "-",
        instituteName: transaction.instituteName || transaction.school_id,
        orderId: transaction.custom_order_id || transaction._id,
        orderAmount: transaction.status?.order_amount || 0,
        transactionAmount: transaction.status?.transaction_amount || 0,
        paymentMethod: transaction.status?.payment_mode || "N/A",
        status: transaction.status?.status || "Pending",
        paymentDate: transaction.createdAt
          ? new Date(transaction.createdAt).toLocaleDateString()
          : "-",
        orderStatus: transaction.orderStatus || "Pending",
      }))

      setTransactions(transformedTransactions)

      // Stats
    const successfulTransactions = transformedTransactions.filter(
  (t) => String(t.status).toLowerCase() === "success"
).length
      const totalAmount = transformedTransactions.reduce(
        (sum, t) => sum + (Number(t.transactionAmount) || 0),
        0
      )

      const successRate =
        data.count > 0
          ? ((successfulTransactions / data.count) * 100).toFixed(1)
          : "0"

      const pendingOrders = transformedTransactions.filter(
        (t) => t.orderStatus?.toLowerCase() === "pending"
      ).length
      const completedOrders = transformedTransactions.filter(
        (t) => t.orderStatus?.toLowerCase() === "completed"
      ).length

      setStats({
        totalTransactions: data.count || transformedTransactions.length,
        successfulTransactions,
        totalAmount,
        successRate: Number(successRate),
        pendingOrders,
        completedOrders,
      })
    } catch (error) {
      console.error("Error fetching transactions from MongoDB:", error)
      setTransactions([])
      setStats({
        totalTransactions: 0,
        successfulTransactions: 0,
        totalAmount: 0,
        successRate: 0,
        pendingOrders: 0,
        completedOrders: 0,
      })
    } finally {
      setLoading(false)
    }
  }

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters)
  }

  return (
    <DashboardLayout>
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Transaction Dashboard</h1>
        <p className="text-muted-foreground">
          Monitor and manage all school transactions in one place
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Transactions</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalTransactions}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 mr-1" />
              +12% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Successful Transactions</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.successfulTransactions}</div>
            <span className="text-xs text-muted-foreground">
              <Badge variant="secondary" className="text-green-600">
                {stats.successRate}% success rate
              </Badge>
            </span>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Amount</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{stats.totalAmount.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 mr-1" />
              +8% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Failed Transactions</CardTitle>
            <TrendingDown className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalTransactions - stats.successfulTransactions}</div>
            <span className="text-xs text-muted-foreground">
              <Badge variant="destructive" className="text-xs">
                {(100 - stats.successRate).toFixed(1)}% failure rate
              </Badge>
            </span>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <TransactionFilters
        onFiltersChange={handleFiltersChange}
        searchTerm={filters.searchTerm}
        statusFilter={filters.statusFilter}
        instituteFilter={filters.instituteFilter}
        dateFrom={filters.dateFrom}
        dateTo={filters.dateTo}
      />

      {/* Transaction Table */}
      {loading ? (
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-center h-32">
              <div className="text-muted-foreground">Loading transactions...</div>
            </div>
          </CardContent>
        </Card>
      ) : (
        <TransactionTable
          transactions={transactions}
          searchTerm={filters.searchTerm}
          statusFilter={filters.statusFilter}
          instituteFilter={filters.instituteFilter}
          dateFrom={filters.dateFrom}
          dateTo={filters.dateTo}
        />
      )}
    </div>
    </DashboardLayout>
  )
}