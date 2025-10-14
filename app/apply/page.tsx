"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { User } from "lucide-react"

export default function ApplicationPage() {
  const [email, setEmail] = useState("")
  const [rememberMe, setRememberMe] = useState(false)

  const handleLogin = () => {
    // Login logic would go here
  }

  const handleApplyNow = () => {
    window.location.href = "/apply/personal-info"
  }

  return (
    <div className="min-h-screen bg-[#2b4c9f] flex items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="grid md:grid-cols-2 min-h-[700px]">
          {/* Left Side - Logo */}
          <div className="bg-[#f5f0e8] flex items-center justify-center p-12 md:p-16">
            <div className="w-full max-w-sm">
              <Image
                src="/bugema-logo.png"
                alt="Bugema University Vocational School Logo"
                width={400}
                height={400}
                className="w-full h-auto drop-shadow-lg"
                priority
              />
            </div>
          </div>

          {/* Right Side - Application Form */}
          <div className="bg-white flex flex-col">
            {/* Header */}
            <div className="bg-[#2b4c9f] text-white p-6">
              <div className="flex items-center gap-3">
                <Image
                  src="/bugema-logo.png"
                  alt="Logo"
                  width={70}
                  height={70}
                  className="w-16 h-16 md:w-[70px] md:h-[70px]"
                />
                <div className="flex-1">
                  <h1 className="text-2xl md:text-3xl font-bold tracking-wide">BUGEMA UNIVERSITY</h1>
                  <span className="text blue"> Vocational School</span>
                  <p className="text-xs md:text-sm text-blue-100 font-medium">Excellence in Service</p>
                 
                </div>
              </div>
            </div>

            {/* Application Content */}
            <div className="flex-1 flex flex-col items-center justify-center p-8 md:p-12">
              <h2 className="text-2xl md:text-3xl font-bold text-[#1a1a4d] mb-10 tracking-wide">ONLINE APPLICATION</h2>

              {/* User Icon */}
              <div className="w-28 h-28 md:w-36 md:h-36 bg-gray-500 rounded-full flex items-center justify-center mb-8 shadow-lg">
                <User className="w-14 h-14 md:w-20 md:h-20 text-white" strokeWidth={1.5} />
              </div>

              {/* Login Form */}
              <div className="w-full max-w-md space-y-6">
                <h3 className="text-xl md:text-2xl font-bold text-[#1a1a4d] text-center mb-6 tracking-wide">
                  APPLICANT LOGIN
                </h3>

                <div className="space-y-5">
                  <Input
                    type="email"
                    placeholder="Enter your registered email id."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-14 px-6 rounded-full border-2 border-blue-300 focus:border-blue-400 focus-visible:ring-0 focus-visible:ring-offset-0 text-base placeholder:text-gray-400"
                  />

                  <div className="flex items-center justify-between px-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="remember"
                        checked={rememberMe}
                        onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                        className="border-gray-400"
                      />
                      <Label htmlFor="remember" className="text-sm text-gray-700 cursor-pointer font-normal">
                        Remember Me
                      </Label>
                    </div>
                    <Link href="#" className="text-sm text-blue-600 hover:underline font-medium">
                      Forgot Password?
                    </Link>
                  </div>

                  <div className="flex gap-4 justify-center pt-6">
                    <Button
                      onClick={handleLogin}
                      className="bg-[#7cb342] hover:bg-[#6da036] text-white px-10 py-2.5 rounded-full text-base font-medium shadow-md"
                    >
                      Next
                    </Button>
                    <Button
                      variant="outline"
                      className="bg-[#ef5350] hover:bg-[#e53935] text-white border-0 px-10 py-2.5 rounded-full text-base font-medium shadow-md"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>

                {/* Apply Now Button */}
                <div className="pt-10 text-center">
                  <Button
                    onClick={handleApplyNow}
                    className="bg-[#ff8c00] hover:bg-[#ff7700] text-white px-14 py-3.5 rounded-lg text-lg font-bold shadow-lg tracking-wide"
                  >
                    APPLY NOW
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-4 left-0 right-0 text-center text-white text-xs md:text-sm">
        Copyright © 2025 ::Flair - ERMS:: Bugema University:: Online Application. All rights reserved
      </div>
    </div>
  )
}
