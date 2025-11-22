"use client"

import React, { ReactNode } from "react"
import PythonSidebar from "./sidebar"

interface PythonLayoutProps {
  children: ReactNode
}

export default function PythonLayout({ children }: PythonLayoutProps) {
  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 border-r border-gray-200 bg-white">
        <PythonSidebar />
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto bg-gray-50 p-6">
        {children}
      </main>
    </div>
  )
}
