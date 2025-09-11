"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { TransactionTable } from "@/components/TransactionTable"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, DollarSign, Users, Percent } from "lucide-react"
import { DashboardLayout } from "@/components/DashboardLayout"

 function Schools() {
  const [schools, setSchools] = useState([])
  const [selectedSchool, setSelectedSchool] = useState("")
  const [schoolData, setSchoolData] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchSchools()
  }, [])

  useEffect(() => {
    if (selectedSchool) {
      fetchSchoolData(selectedSchool)
    }
  }, [selectedSchool])

  const fetchSchools = async () => {
    try {
      const response = await fetch("/api/schools")
      const data = await response.json()
      setSchools(data)
    } catch (error) {
      console.error("Error fetching schools:", error)
    }
  }

  const fetchSchoolData = async (schoolId) => {
    try {
      setLoading(true)
      const response = await fetch(`/api/schools/${schoolId}/transactions`)
      const data = await response.json()
      setSchoolData(data)
    } catch (error) {
      console.error("Error fetching school data:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <DashboardLayout>
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">School Transactions</h1>
        <p className="text-muted-foreground">View detailed transaction data for individual schools</p>
      </div>

      {/* School Selector */}
      <Card>
        <CardHeader>
          <CardTitle>Select School</CardTitle>
        </CardHeader>
        <CardContent>
          <Select value={selectedSchool} onValueChange={setSelectedSchool}>
            <SelectTrigger className="w-full max-w-md">
              <SelectValue placeholder="Choose a school to view transactions" />
            </SelectTrigger>
            <SelectContent>
              {schools.map((school) => (
                <SelectItem key={school.id} value={school.id}>
                  {school.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* School Stats */}
      {schoolData && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Transactions</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{schoolData.stats.totalTransactions}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Successful Transactions</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{schoolData.stats.successfulTransactions}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Amount</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₹{schoolData.stats.totalAmount.toLocaleString()}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
                <Percent className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{schoolData.stats.successRate}%</div>
                <Badge variant={schoolData.stats.successRate > 80 ? "default" : "destructive"} className="mt-1">
                  {schoolData.stats.successRate > 80 ? "Good" : "Needs Attention"}
                </Badge>
              </CardContent>
            </Card>
          </div>

          {/* School Transactions Table */}
          {loading ? (
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-center h-32">
                  <div className="text-muted-foreground">Loading school transactions...</div>
                </div>
              </CardContent>
            </Card>
          ) : (
            <TransactionTable transactions={schoolData.transactions} />
          )}
        </>
      )}

      {!selectedSchool && (
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-center h-32">
              <div className="text-muted-foreground">Please select a school to view transactions</div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
    </DashboardLayout>
  )
}

export default Schools