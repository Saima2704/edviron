"use client"

import { useState, useEffect } from "react"
import { TransactionTable } from "@/components/TransactionTable"
import { TransactionFilters } from "@/components/TransactionFilters"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, DollarSign, Users } from "lucide-react"
import { set } from "mongoose"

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
      if (filters.instituteFilter.length > 0) queryParams.append("institutes", filters.instituteFilter.join(","))
      if (filters.dateFrom) queryParams.append("dateFrom", filters.dateFrom.toISOString())
      if (filters.dateTo) queryParams.append("dateTo", filters.dateTo.toISOString())

      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/transactions?${queryParams}`)
      const data = await response.json()

      setTransactions(data.transactions)

      // Calculate stats
      const totalTransactions = data.totalCount
      const successfulTransactions = data.transactions.filter((t) => t.status === "Success").length
      const totalAmount = data.transactions.reduce((sum, t) => sum + t.transactionAmount, 0)
      const successRate = totalTransactions > 0 ? ((successfulTransactions / totalTransactions) * 100).toFixed(1) : 0

      setStats({
        totalTransactions,
        successfulTransactions,
        totalAmount,
        successRate,
      })
    } catch (error) {
      console.error("Error fetching transactions:", error)
    } finally {
      setLoading(false)
    }
    
  }

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Transaction Dashboard</h1>
        <p className="text-muted-foreground">Monitor and manage all school transactions in one place</p>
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
  )
}
