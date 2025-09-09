// "use client"

// import { useState } from "react"
// import { Button } from "./ui/button"
// import { Input } from "./ui/input"
// import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
// import { Badge } from "./ui/badge"
// import { Separator } from "./ui/separator"
// import { Search, Copy, CheckCircle, Clock, XCircle, AlertCircle } from "lucide-react"
// import { cn } from "../lib/utils"

// export function StatusChecker() {
//   const [orderId, setOrderId] = useState("")
//   const [loading, setLoading] = useState(false)
//   const [transactionData, setTransactionData] = useState(null)
//   const [error, setError] = useState("")

//   const handleSearch = async () => {
//     if (!orderId.trim()) {
//       setError("Please enter an Order ID")
//       return
//     }

//     setLoading(true)
//     setError("")

//     try {
//       const response = await fetch(`/api/transaction-status/${orderId}`)
//       if (!response.ok) {
//         throw new Error("Transaction not found")
//       }
//       const data = await response.json()
//       setTransactionData(data)
//     } catch (err) {
//       setError(err.message)
//       setTransactionData(null)
//     } finally {
//       setLoading(false)
//     }
//   }

//   const copyToClipboard = (text) => {
//     navigator.clipboard.writeText(text)
//   }

//   const getStatusIcon = (status) => {
//     switch (status) {
//       case "Success":
//       case "Completed":
//         return <CheckCircle className="h-4 w-4 text-green-600" />
//       case "Pending":
//       case "Processing":
//         return <Clock className="h-4 w-4 text-yellow-600" />
//       case "Failed":
//         return <XCircle className="h-4 w-4 text-red-600" />
//       default:
//         return <AlertCircle className="h-4 w-4 text-gray-600" />
//     }
//   }

//   const getStatusBadge = (status) => {
//     const variants = {
//       Success: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
//       Pending: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
//       Failed: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
//       Completed: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
//       Processing: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
//       Initiated: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
//     }

//     return <Badge className={cn("font-medium", variants[status])}>{status}</Badge>
//   }

//   return (
//     <div className="space-y-6">
//       <Card>
//         <CardHeader>
//           <CardTitle>Transaction Status Checker</CardTitle>
//         </CardHeader>
//         <CardContent>
//           <div className="space-y-4">
//             <div className="flex gap-2">
//               <div className="flex-1">
//                 <Input
//                   placeholder="Enter Order ID (e.g., 608A17341801088057031)"
//                   value={orderId}
//                   onChange={(e) => setOrderId(e.target.value)}
//                   onKeyPress={(e) => e.key === "Enter" && handleSearch()}
//                 />
//               </div>
//               <Button onClick={handleSearch} disabled={loading}>
//                 <Search className="h-4 w-4 mr-2" />
//                 {loading ? "Searching..." : "Check Status"}
//               </Button>
//             </div>

//             {error && (
//               <div className="p-3 bg-red-50 border border-red-200 rounded-md text-red-700 text-sm">{error}</div>
//             )}

//             <div className="text-sm text-muted-foreground">
//               <p>Test Order IDs:</p>
//               <div className="flex flex-wrap gap-2 mt-1">
//                 {["608A17341801088057031", "608A17341801088057032", "608A17341801088057033"].map((testId) => (
//                   <Button
//                     key={testId}
//                     variant="outline"
//                     size="sm"
//                     onClick={() => setOrderId(testId)}
//                     className="font-mono text-xs"
//                   >
//                     {testId}
//                   </Button>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </CardContent>
//       </Card>

//       {transactionData && (
//         <Card>
//           <CardHeader>
//             <CardTitle className="flex items-center justify-between">
//               Transaction Details
//               {getStatusBadge(transactionData.status)}
//             </CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="space-y-6">
//               {/* Basic Info */}
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div className="space-y-2">
//                   <div className="flex items-center justify-between">
//                     <span className="text-sm font-medium text-muted-foreground">Order ID</span>
//                     <div className="flex items-center gap-2">
//                       <span className="font-mono text-sm">{transactionData.orderId}</span>
//                       <Button variant="ghost" size="sm" onClick={() => copyToClipboard(transactionData.orderId)}>
//                         <Copy className="h-3 w-3" />
//                       </Button>
//                     </div>
//                   </div>
//                   <div className="flex items-center justify-between">
//                     <span className="text-sm font-medium text-muted-foreground">Institute</span>
//                     <span className="text-sm">{transactionData.instituteName}</span>
//                   </div>
//                   <div className="flex items-center justify-between">
//                     <span className="text-sm font-medium text-muted-foreground">Student</span>
//                     <span className="text-sm">{transactionData.studentName}</span>
//                   </div>
//                   <div className="flex items-center justify-between">
//                     <span className="text-sm font-medium text-muted-foreground">Phone</span>
//                     <span className="text-sm">{transactionData.phoneNo}</span>
//                   </div>
//                 </div>

//                 <div className="space-y-2">
//                   <div className="flex items-center justify-between">
//                     <span className="text-sm font-medium text-muted-foreground">Order Amount</span>
//                     <span className="text-sm font-medium">₹{transactionData.orderAmount}</span>
//                   </div>
//                   <div className="flex items-center justify-between">
//                     <span className="text-sm font-medium text-muted-foreground">Transaction Amount</span>
//                     <span className="text-sm font-medium">₹{transactionData.transactionAmount}</span>
//                   </div>
//                   <div className="flex items-center justify-between">
//                     <span className="text-sm font-medium text-muted-foreground">Payment Method</span>
//                     <span className="text-sm">{transactionData.paymentMethod}</span>
//                   </div>
//                   <div className="flex items-center justify-between">
//                     <span className="text-sm font-medium text-muted-foreground">Date & Time</span>
//                     <span className="text-sm">{transactionData.dateTime}</span>
//                   </div>
//                 </div>
//               </div>

//               <Separator />

//               {/* Timeline */}
//               {transactionData.timeline && (
//                 <div>
//                   <h4 className="font-medium mb-4">Transaction Timeline</h4>
//                   <div className="space-y-3">
//                     {transactionData.timeline.map((step, index) => (
//                       <div key={index} className="flex items-center gap-3">
//                         {getStatusIcon(step.status)}
//                         <div className="flex-1">
//                           <div className="flex items-center justify-between">
//                             <span
//                               className={cn(
//                                 "text-sm font-medium",
//                                 step.completed ? "text-foreground" : "text-muted-foreground",
//                               )}
//                             >
//                               {step.status}
//                             </span>
//                             <span className="text-xs text-muted-foreground">{step.timestamp}</span>
//                           </div>
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               )}

//               {transactionData.status === "Failed" && (
//                 <div className="p-4 bg-red-50 border border-red-200 rounded-md">
//                   <h4 className="font-medium text-red-800 mb-2">Transaction Failed</h4>
//                   <p className="text-sm text-red-700">
//                     The transaction could not be completed. Please contact support or try again.
//                   </p>
//                 </div>
//               )}
//             </div>
//           </CardContent>
//         </Card>
//       )}
//     </div>
//   )
// }
