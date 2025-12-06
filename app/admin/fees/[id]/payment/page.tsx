import { createClient } from "@/lib/server"
import { RecordPaymentForm } from "@/components/record-payment-form"
import { notFound } from "next/navigation"

export default async function RecordPaymentPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const { data: fee } = await supabase
    .from("fees")
    .select(
      `
      *,
      students:student_id (
        student_id,
        full_name
      )
    `,
    )
    .eq("id", id)
    .single()

  if (!fee) {
    notFound()
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Record Payment</h2>
        <p className="text-gray-600">
          Record payment for {fee.students?.full_name} - {fee.fee_type}
        </p>
      </div>

      <RecordPaymentForm fee={fee} />
    </div>
  )
}
