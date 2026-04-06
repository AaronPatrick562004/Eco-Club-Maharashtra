import { Leaf } from "lucide-react"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:py-12 lg:px-8">
        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-700">
                <Leaf className="h-4 w-4 text-white" />
              </div>
              <span className="font-mono text-sm font-bold text-gray-900">
                Eco-Club Tracker
              </span>
            </div>
            <p className="mt-3 text-xs sm:text-sm leading-relaxed text-gray-600">
              A Government of Maharashtra initiative under Mission LiFE to track and promote 
              environmental activities in schools.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900">Platform</h4>
            <ul className="mt-3 flex flex-col gap-2">
              <li>
                <Link href="/dashboard" className="text-xs sm:text-sm text-gray-600 transition-colors hover:text-green-700">
                  School Dashboard
                </Link>
              </li>
              <li>
                <Link href="/admin" className="text-xs sm:text-sm text-gray-600 transition-colors hover:text-green-700">
                  Admin Monitor
                </Link>
              </li>
              <li>
                <Link href="/reports" className="text-xs sm:text-sm text-gray-600 transition-colors hover:text-green-700">
                  Reports & Analytics
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900">Resources</h4>
            <ul className="mt-3 flex flex-col gap-2">
              <li className="text-xs sm:text-sm text-gray-600">
                GR dated 06 Feb 2026
              </li>
              <li className="text-xs sm:text-sm text-gray-600">
                Activity Guidelines
              </li>
              <li className="text-xs sm:text-sm text-gray-600">
                Mission LiFE Portal
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900">Contact</h4>
            <ul className="mt-3 flex flex-col gap-2">
              <li className="text-xs sm:text-sm text-gray-600">
                School Education & Sports Dept.
              </li>
              <li className="text-xs sm:text-sm text-gray-600">
                Mantralaya, Mumbai 400 032
              </li>
              <li className="text-xs sm:text-sm text-gray-600">
                Maharashtra, India
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-200 pt-6 text-center text-[10px] sm:text-xs text-gray-500">
          Government of Maharashtra - School Education and Sports Department. All rights reserved.
        </div>
      </div>
    </footer>
  )
}