import React from "react"

import LoginForm from "@/components/auth/LoginForm"
import Image from "next/image"
import tollIllustration from "@/public/images/toll-illustration.png"

export default function page() {
  return (
    <div className="grid grid-cols-3">
      <div className="col-span-1 flex items-center justify-center">
        <LoginForm />
      </div>
      <div className="col-span-2">
        <Image src={tollIllustration} alt=" jalan toll" />
      </div>
    </div>
  )
}
