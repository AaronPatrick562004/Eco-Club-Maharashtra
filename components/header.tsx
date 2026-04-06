"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Leaf, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { LanguageDropdown } from "./LanguageDropdown"

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [menuOpen])

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-200">
        <div className="mx-auto flex h-14 md:h-16 max-w-7xl items-center justify-between px-3 md:px-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="flex h-8 w-8 md:h-9 md:w-9 items-center justify-center rounded-lg bg-green-700">
              <Leaf className="h-4 w-4 md:h-5 md:w-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-mono text-xs md:text-sm font-bold leading-tight text-gray-900">
                Eco-Club Tracker
              </span>
              <span className="text-[8px] md:text-[10px] leading-tight text-gray-500">
                Mission LiFE | Maharashtra
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            <Link
              href="/"
              className="rounded-md px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100"
            >
              Home
            </Link>
            <Link
              href="/dashboard"
              className="rounded-md px-3 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900"
            >
              Dashboard
            </Link>
            <Link
              href="/admin"
              className="rounded-md px-3 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900"
            >
              Admin
            </Link>
            <Link
              href="/reports"
              className="rounded-md px-3 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900"
            >
              Reports
            </Link>
          </nav>

          {/* Desktop Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <LanguageDropdown />
            <Button variant="outline" size="sm" asChild>
              <Link href="/dashboard">School Login</Link>
            </Button>
            <Button size="sm" className="bg-green-700 hover:bg-green-800" asChild>
              <Link href="/admin">Officer Login</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="flex items-center justify-center rounded-md p-2 text-gray-700 hover:bg-gray-100 md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Overlay Menu */}
      {menuOpen && (
        <div className="fixed inset-x-0 top-14 z-40 md:hidden">
          <div className="bg-white shadow-xl border-b border-gray-200">
            <div className="px-4 py-3">
              <nav className="flex flex-col gap-1">
                <Link
                  href="/"
                  className="rounded-lg px-4 py-3 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-green-700 transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  Home
                </Link>
                <Link
                  href="/dashboard"
                  className="rounded-lg px-4 py-3 text-base font-medium text-gray-600 hover:bg-gray-50 hover:text-green-700 transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  Dashboard
                </Link>
                <Link
                  href="/admin"
                  className="rounded-lg px-4 py-3 text-base font-medium text-gray-600 hover:bg-gray-50 hover:text-green-700 transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  Admin
                </Link>
                <Link
                  href="/reports"
                  className="rounded-lg px-4 py-3 text-base font-medium text-gray-600 hover:bg-gray-50 hover:text-green-700 transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  Reports
                </Link>
              </nav>

              <div className="mt-3 flex flex-col gap-2">
                <div className="flex justify-center">
                  <LanguageDropdown />
                </div>
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/dashboard" onClick={() => setMenuOpen(false)}>School Login</Link>
                </Button>
                <Button className="w-full bg-green-700 hover:bg-green-800" asChild>
                  <Link href="/admin" onClick={() => setMenuOpen(false)}>Officer Login</Link>
                </Button>
              </div>
            </div>
          </div>
          
          <div 
            className="fixed inset-0 -z-10 bg-black/30"
            onClick={() => setMenuOpen(false)}
          />
        </div>
      )}
    </>
  )
}