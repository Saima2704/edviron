"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CalendarIcon, Search, X, Filter } from 'lucide-react'
import { format } from "date-fns"
import { cn } from "@/lib/utils"

export function TransactionFilters({
  onFiltersChange,
  searchTerm,
  statusFilter,
  instituteFilter,
  dateFrom,
  dateTo
}) {
  const [localSearchTerm, setLocalSearchTerm] = useState(searchTerm || "")
  const [localStatusFilter, setLocalStatusFilter] = useState(statusFilter || [])
  const [localInstituteFilter, setLocalInstituteFilter] = useState(instituteFilter || [])
  const [localDateFrom, setLocalDateFrom] = useState(dateFrom)
  const [localDateTo, setLocalDateTo] = useState(dateTo)

  const statusOptions = ["Success", "Pending", "Failed"]
  const instituteOptions = [
    "Bhavans Newsprint Vidyalaya Velloor",
    "St. Mary's High School", 
    "Delhi Public School",
    "Modern English School",
    "Kendriya Vidyalaya",
    "Ryan International School",
    "DAV Public School",
    "Navodaya Vidyalaya"
  ]
useEffect(() => {
  const timeoutId = setTimeout(() => {
    onFiltersChange((prev) => {
      const current = {
        searchTerm: localSearchTerm,
        statusFilter: localStatusFilter,
        instituteFilter: localInstituteFilter,
        dateFrom: localDateFrom,
        dateTo: localDateTo
      }

      // Only call if filters actually changed
      if (JSON.stringify(prev) !== JSON.stringify(current)) {
        return current
      }
      return prev
    })
  }, 300)

  return () => clearTimeout(timeoutId)
}, [localSearchTerm, localStatusFilter, localInstituteFilter, localDateFrom, localDateTo, onFiltersChange])


  const handleStatusToggle = (status) => {
    setLocalStatusFilter(prev => 
      prev.includes(status) 
        ? prev.filter(s => s !== status)
        : [...prev, status]
    )
  }

  const handleInstituteToggle = (institute) => {
    setLocalInstituteFilter(prev => 
      prev.includes(institute) 
        ? prev.filter(i => i !== institute)
        : [...prev, institute]
    )
  }

  const clearAllFilters = () => {
    setLocalSearchTerm("")
    setLocalStatusFilter([])
    setLocalInstituteFilter([])
    setLocalDateFrom(null)
    setLocalDateTo(null)
  }

  const activeFiltersCount = 
    (localSearchTerm ? 1 : 0) +
    localStatusFilter.length +
    localInstituteFilter.length +
    (localDateFrom ? 1 : 0) +
    (localDateTo ? 1 : 0)

  return (
    <Card>
      <CardContent className="p-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4" />
              <span className="font-medium">Filters</span>
              {activeFiltersCount > 0 && (
                <Badge variant="secondary">{activeFiltersCount}</Badge>
              )}
            </div>
            {activeFiltersCount > 0 && (
              <Button variant="ghost" size="sm" onClick={clearAllFilters}>
                Clear All
              </Button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search transactions..."
                value={localSearchTerm}
                onChange={(e) => setLocalSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="justify-start">
                  Status {localStatusFilter.length > 0 && `(${localStatusFilter.length})`}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-48" align="start">
                <div className="space-y-2">
                  {statusOptions.map((status) => (
                    <div key={status} className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id={`status-${status}`}
                        name="statusFilter" 
                        checked={localStatusFilter.includes(status)}
                        onChange={() => handleStatusToggle(status)}
                        className="rounded"
                      />
                      <label htmlFor={`status-${status}`} className="text-sm">
                        {status}
                      </label>
                    </div>
                  ))}
                </div>
              </PopoverContent>
            </Popover>

            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="justify-start">
                  Institute {localInstituteFilter.length > 0 && `(${localInstituteFilter.length})`}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-64" align="start">
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {instituteOptions.map((institute) => (
                    <div key={institute} className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id={`institute-${institute}`}
                        name="instituteFilter"
                        checked={localInstituteFilter.includes(institute)}
                        onChange={() => handleInstituteToggle(institute)}
                        className="rounded"
                      />
                      <label htmlFor={`institute-${institute}`} className="text-sm">
                        {institute}
                      </label>
                    </div>
                  ))}
                </div>
              </PopoverContent>
            </Popover>

            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="justify-start">
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {localDateFrom ? format(localDateFrom, "PPP") : "From Date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={localDateFrom}
                  onSelect={setLocalDateFrom}
                  initialFocus
                />
              </PopoverContent>
            </Popover>

            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="justify-start">
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {localDateTo ? format(localDateTo, "PPP") : "To Date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={localDateTo}
                  onSelect={setLocalDateTo}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          {(localStatusFilter.length > 0 || localInstituteFilter.length > 0 || localDateFrom || localDateTo) && (
            <div className="flex flex-wrap gap-2">
              {localStatusFilter.map((status) => (
                <Badge key={status} variant="secondary" className="gap-1">
                  Status: {status}
                  <X 
                    className="h-3 w-3 cursor-pointer" 
                    onClick={() => handleStatusToggle(status)}
                  />
                </Badge>
              ))}
              {localInstituteFilter.map((institute) => (
                <Badge key={institute} variant="secondary" className="gap-1">
                  {institute.length > 20 ? `${institute.substring(0, 20)}...` : institute}
                  <X 
                    className="h-3 w-3 cursor-pointer" 
                    onClick={() => handleInstituteToggle(institute)}
                  />
                </Badge>
              ))}
              {localDateFrom && (
                <Badge variant="secondary" className="gap-1">
                  From: {format(localDateFrom, "PP")}
                  <X 
                    className="h-3 w-3 cursor-pointer" 
                    onClick={() => setLocalDateFrom(null)}
                  />
                </Badge>
              )}
              {localDateTo && (
                <Badge variant="secondary" className="gap-1">
                  To: {format(localDateTo, "PP")}
                  <X 
                    className="h-3 w-3 cursor-pointer" 
                    onClick={() => setLocalDateTo(null)}
                  />
                </Badge>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}