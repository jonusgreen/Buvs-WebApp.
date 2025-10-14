"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft } from "lucide-react"
import { createClient } from "@/lib/supabase/client"

export default function PersonalInfoPage() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [formData, setFormData] = useState({
    surname: "",
    givenName: "",
    otherNames: "",
    dateOfBirth: "",
    gender: "",
    nationality: "",
    nationalId: "",
    phoneNumber: "",
    email: "",
    postalAddress: "",
    district: "",
    country: "",
    nextOfKinName: "",
    nextOfKinPhone: "",
    nextOfKinRelationship: "",
    nextOfKinAddress: "",
    programType: "",
    courseLevel: "",
    courseName: "",
  })

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const getCourseOptions = () => {
    if (formData.programType === "Technical" && formData.courseLevel === "Certificate") {
      return [
        "Certificate in Building Construction",
        "Certificate in Welding and Metal Fabrication",
        "Certificate in Electrical Installation",
        "Certificate in Electronics Technology",
        "Certificate in Tailoring and Fashion Design",
        "Certificate in Carpentry and Joinery",
      ]
    } else if (formData.programType === "Technical" && formData.courseLevel === "Diploma") {
      return [
        "Diploma in Building Construction",
        "Diploma in Electrical Engineering",
        "Diploma in Mechanical Engineering",
      ]
    } else if (formData.programType === "Business" && formData.courseLevel === "Certificate") {
      return [
        "Certificate in Hotel and Institutional Catering",
        "Certificate in Information and Communication Technology",
        "Certificate in Hairdressing and Cosmetology",
        "Certificate in Beauty Therapy",
        "Certificate in Counseling and Guidance",
      ]
    } else if (formData.programType === "Business" && formData.courseLevel === "Diploma") {
      return [
        "Diploma in Business Administration/Accountancy",
        "Diploma in Office Administration/Secretarial",
        "Diploma in Purchasing and Stores Management",
        "Diploma in Business Management",
        "Diploma in Marketing",
        "Diploma in Cosmetology",
        "Diploma in Hotel and Institutional Catering",
        "Diploma in Information and Communication",
        "Diploma in Hairdressing",
      ]
    }
    return []
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    try {
      const supabase = createClient()

      const { error: insertError } = await supabase.from("applications").insert({
        surname: formData.surname,
        given_name: formData.givenName,
        other_names: formData.otherNames || null,
        date_of_birth: formData.dateOfBirth,
        gender: formData.gender,
        nationality: formData.nationality,
        national_id: formData.nationalId || null,
        email: formData.email,
        phone: formData.phoneNumber,
        address: formData.postalAddress,
        district: formData.district,
        country: formData.country,
        kin_name: formData.nextOfKinName,
        kin_relationship: formData.nextOfKinRelationship,
        kin_phone: formData.nextOfKinPhone,
        kin_address: formData.nextOfKinAddress,
        program_type: formData.programType,
        course_level: formData.courseLevel,
        course_name: formData.courseName,
        status: "pending",
      })
if (insertError) throw new Error(insertError.message)

      router.push("/apply/success")
    } catch (err) {
      console.error("[v0] Application submission error:", err)
      setError(err instanceof Error ? err.message : "Failed to submit application")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-6 md:p-8">
        <div className="flex items-center gap-3 mb-6">
          <Link href="/apply">
            <Button variant="ghost" size="icon" className="hover:bg-gray-100">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-2xl md:text-3xl font-bold text-blue-900">Application Form</h1>
        </div>

        {error && <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Personal Details Section */}
          <div>
            <h2 className="text-xl font-semibold text-blue-900 mb-4 pb-2 border-b-2 border-blue-200">
              Personal Details
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="surname">
                  Surname <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="surname"
                  value={formData.surname}
                  onChange={(e) => handleInputChange("surname", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="givenName">
                  Given Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="givenName"
                  value={formData.givenName}
                  onChange={(e) => handleInputChange("givenName", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="otherNames">Other Names</Label>
                <Input
                  id="otherNames"
                  value={formData.otherNames}
                  onChange={(e) => handleInputChange("otherNames", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="dateOfBirth">
                  Date of Birth <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="dateOfBirth"
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="gender">
                  Gender <span className="text-red-500">*</span>
                </Label>
                <Select value={formData.gender} onValueChange={(value) => handleInputChange("gender", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="nationality">
                  Nationality <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="nationality"
                  value={formData.nationality}
                  onChange={(e) => handleInputChange("nationality", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="nationalId">National ID</Label>
                <Input
                  id="nationalId"
                  value={formData.nationalId}
                  onChange={(e) => handleInputChange("nationalId", e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Contact Information Section */}
          <div>
            <h2 className="text-xl font-semibold text-blue-900 mb-4 pb-2 border-b-2 border-blue-200">
              Contact Information
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="phoneNumber">
                  Phone Number <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="phoneNumber"
                  type="tel"
                  value={formData.phoneNumber}
                  onChange={(e) => handleInputChange("phoneNumber", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">
                  Email Address <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="postalAddress">
                  Postal Address <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="postalAddress"
                  value={formData.postalAddress}
                  onChange={(e) => handleInputChange("postalAddress", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="district">
                  District <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="district"
                  value={formData.district}
                  onChange={(e) => handleInputChange("district", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="country">
                  Country <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="country"
                  value={formData.country}
                  onChange={(e) => handleInputChange("country", e.target.value)}
                  required
                />
              </div>
            </div>
          </div>

          {/* Next of Kin Section */}
          <div>
            <h2 className="text-xl font-semibold text-blue-900 mb-4 pb-2 border-b-2 border-blue-200">Next of Kin</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="nextOfKinName">
                  Full Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="nextOfKinName"
                  value={formData.nextOfKinName}
                  onChange={(e) => handleInputChange("nextOfKinName", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="nextOfKinPhone">
                  Phone Number <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="nextOfKinPhone"
                  type="tel"
                  value={formData.nextOfKinPhone}
                  onChange={(e) => handleInputChange("nextOfKinPhone", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="nextOfKinRelationship">
                  Relationship <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="nextOfKinRelationship"
                  value={formData.nextOfKinRelationship}
                  onChange={(e) => handleInputChange("nextOfKinRelationship", e.target.value)}
                  placeholder="e.g., Father, Mother, Guardian"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="nextOfKinAddress">
                  Address <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="nextOfKinAddress"
                  value={formData.nextOfKinAddress}
                  onChange={(e) => handleInputChange("nextOfKinAddress", e.target.value)}
                  required
                />
              </div>
            </div>
          </div>

          {/* Course Selection Section */}
          <div>
            <h2 className="text-xl font-semibold text-blue-900 mb-4 pb-2 border-b-2 border-blue-200">
              Course Selection
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="programType">
                  Program Type <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.programType}
                  onValueChange={(value) => {
                    handleInputChange("programType", value)
                    handleInputChange("courseLevel", "")
                    handleInputChange("courseName", "")
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select program type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Technical">Technical Courses</SelectItem>
                    <SelectItem value="Business">Business Courses</SelectItem>
                    <SelectItem value="Non-formal">Non-formal</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="courseLevel">
                  Course Level <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.courseLevel}
                  onValueChange={(value) => {
                    handleInputChange("courseLevel", value)
                    handleInputChange("courseName", "")
                  }}
                  disabled={!formData.programType}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select course level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Certificate">Certificate</SelectItem>
                    <SelectItem value="Diploma">Diploma</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="courseName">
                  Course Name <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.courseName}
                  onValueChange={(value) => handleInputChange("courseName", value)}
                  disabled={!formData.courseLevel}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select course" />
                  </SelectTrigger>
                  <SelectContent>
                    {getCourseOptions().map((course) => (
                      <SelectItem key={course} value={course}>
                        {course}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex gap-4 justify-center pt-4">
            <Button type="submit" className="bg-green-500 hover:bg-green-600 text-white px-8" disabled={isSubmitting}>
              {isSubmitting ? "Submitting..." : "Submit Application"}
            </Button>
            <Button
              type="button"
              className="bg-red-500 hover:bg-red-600 text-white px-8"
              onClick={() => router.back()}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
