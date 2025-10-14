import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CheckCircle } from "lucide-react"

export default function SuccessPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
        <div className="flex justify-center mb-6">
          <CheckCircle className="h-20 w-20 text-green-500" />
        </div>

        <h1 className="text-3xl font-bold text-blue-900 mb-4">Application Submitted!</h1>

        <p className="text-gray-600 mb-6">
          Thank you for applying to Bugema University Vocational School. Your application has been successfully
          submitted and is now under review.
        </p>

        <p className="text-gray-600 mb-8">
          You will receive an email confirmation shortly with further instructions. Our admissions team will review your
          application and contact you within 5-7 business days.
        </p>

        <div className="space-y-3">
          <Link href="/" className="block">
            <Button className="w-full bg-blue-600 hover:bg-blue-700">Return to Home</Button>
          </Link>
          <Link href="/apply" className="block">
            <Button variant="outline" className="w-full bg-transparent">
              Submit Another Application
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
