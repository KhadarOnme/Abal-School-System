"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Edit, DollarSign } from "lucide-react"
import Link from "next/link"
import { Card } from "@/components/ui/card"

type Fee = {
  id: string
  fee_type: string
  amount: number
  paid_amount: number
  due_date: string
  status: string
  students?: {
    student_id: string
    full_name: string
  }
}

export function FeesTable({ fees }: { fees: Fee[] }) {
  if (fees.length === 0) {
    return (
      <Card className="p-8 text-center">
        <p className="text-gray-600">No fee records found. Add your first fee to get started.</p>
      </Card>
    )
  }

  return (
    <Card>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Student</TableHead>
            <TableHead>Fee Type</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Paid</TableHead>
            <TableHead>Balance</TableHead>
            <TableHead>Due Date</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {fees.map((fee) => {
            const balance = Number(fee.amount) - Number(fee.paid_amount || 0)
            return (
              <TableRow key={fee.id}>
                <TableCell className="font-medium">
                  {fee.students?.full_name || "N/A"}
                  <br />
                  <span className="text-xs text-gray-500">{fee.students?.student_id}</span>
                </TableCell>
                <TableCell className="capitalize">{fee.fee_type}</TableCell>
                <TableCell>${Number(fee.amount).toFixed(2)}</TableCell>
                <TableCell>${Number(fee.paid_amount || 0).toFixed(2)}</TableCell>
                <TableCell className={balance > 0 ? "text-orange-600" : "text-green-600"}>
                  ${balance.toFixed(2)}
                </TableCell>
                <TableCell>{new Date(fee.due_date).toLocaleDateString()}</TableCell>
                <TableCell>
                  <span
                    className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${
                      fee.status === "paid"
                        ? "bg-green-100 text-green-800"
                        : fee.status === "overdue"
                          ? "bg-red-100 text-red-800"
                          : fee.status === "partial"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-orange-100 text-orange-800"
                    }`}
                  >
                    {fee.status}
                  </span>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="icon" asChild>
                      <Link href={`/admin/fees/${fee.id}/payment`}>
                        <DollarSign className="h-4 w-4 text-green-600" />
                      </Link>
                    </Button>
                    <Button variant="ghost" size="icon" asChild>
                      <Link href={`/admin/fees/${fee.id}`}>
                        <Edit className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </Card>
  )
}
