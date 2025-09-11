"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Copy, CheckCircle, Clock, XCircle } from "lucide-react"
import { DashboardLayout } from "@/components/DashboardLayout"

function StatusCheck() {
  const [orderId, setOrderId] = useState("")
  const [transactionData, setTransactionData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSearch = async () => {
    if (!orderId.trim()) {
      setError("Please enter an Order ID")
      return
    }

    try {
      setLoading(true)
      setError("")
      const response = await fetch(`/api/transaction-status/${orderId}`)

      if (!response.ok) {
        throw new Error("Transaction not found")
      }

      const data = await response.json()
      setTransactionData(data)
    } catch (error) {
      setError(error.message)
      setTransactionData(null)
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case "Success":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "Pending":
        return <Clock className="h-4 w-4 text-yellow-500" />
      case "Failed":
        return <XCircle className="h-4 w-4 text-red-500" />
      default:
        return <Clock className="h-4 w-4 text-gray-500" />
    }
  }

  const getStatusBadge = (status) => {
    const variants = {
      Success: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
      Pending: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
      Failed: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
    }

    return <Badge className={variants[status]}>{status}</Badge>
  }

  return (
    <DashboardLayout>
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Transaction Status Check</h1>
        <p className="text-muted-foreground">Enter an Order ID to check the current status of any transaction</p>
      </div>

      {/* Search Form */}
      <Card>
        <CardHeader>
          <CardTitle>Check Transaction Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <div className="flex-1">
              <Input
                placeholder="Enter Order ID (e.g., 608A172418010886057031)"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSearch()}
              />
              {error && <p className="text-sm text-red-500 mt-2">{error}</p>}
            </div>
            <Button onClick={handleSearch} disabled={loading}>
              <Search className="h-4 w-4 mr-2" />
              {loading ? "Searching..." : "Search"}
            </Button>
          </div>

          {/* Test Order IDs */}
          <div className="mt-4 p-4 bg-muted rounded-lg">
            <p className="text-sm font-medium mb-2">Test Order IDs:</p>
            <div className="flex flex-wrap gap-2">
              {["608A172418010886057031", "608A172418010886057032", "608A172418010886057033"].map((testId) => (
                <Button key={testId} variant="outline" size="sm" onClick={() => setOrderId(testId)}>
                  {testId}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Transaction Details */}
      {transactionData && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Transaction Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Order ID</p>
                  <div className="flex items-center gap-2">
                    <p className="font-mono text-sm">{transactionData.orderId}</p>
                    <Button variant="ghost" size="sm" onClick={() => copyToClipboard(transactionData.orderId)}>
                      <Copy className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Status</p>
                  <div className="flex items-center gap-2">
                    {getStatusIcon(transactionData.status)}
                    {getStatusBadge(transactionData.status)}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Amount</p>
                  <p className="font-semibold">₹{transactionData.transactionAmount}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Payment Method</p>
                  <p>{transactionData.paymentMethod}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Student Name</p>
                  <p>{transactionData.studentName}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Institute</p>
                  <p>{transactionData.instituteName}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Transaction Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {transactionData.timeline?.map((step, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${step.completed ? "bg-green-500" : "bg-gray-300"}`} />
                    <div className="flex-1">
                      <p className="font-medium">{step.status}</p>
                      <p className="text-sm text-muted-foreground">{step.timestamp}</p>
                    </div>
                    {step.completed && <CheckCircle className="h-4 w-4 text-green-500" />}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
    </DashboardLayout>
  )
}

export default StatusCheck