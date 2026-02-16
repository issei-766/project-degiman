"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

const serviceSubMenu = [
  { name: "営業代行事業", href: "/service/sales-outsourcing" },
  { name: "営業コンサル事業", href: "/service/sales-consulting" },
  { name: "Salesforce導入事業", href: "/service/salesforce" },
  { name: "Sales AI構築支援事業", href: "/service/sales-ai" },
];

const navigation = [
  { name: "ホーム", href: "/" },
  { name: "DigiManについて", href: "/about" },
  { name: "サービス", href: "/service", hasSubmenu: true },
  { name: "営業note", href: "/cases" },
  { name: "メンバー", href: "/members" },
  { name: "お知らせ", href: "/news" },
  { name: "採用サイト", href: "/careers" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [serviceMenuOpen, setServiceMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-neutral-200">
      <nav className="container flex items-center justify-between h-[72px]">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="/img/logo.png"
            alt="DigiMan"
            width={180}
            height={50}
            className="h-11 w-auto"
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {navigation.map((item) => (
            item.hasSubmenu ? (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => setServiceMenuOpen(true)}
                onMouseLeave={() => setServiceMenuOpen(false)}
              >
                <Link
                  href={item.href}
                  className="text-sm text-neutral-700 hover:text-primary-500 transition-colors flex items-center gap-1"
                >
                  {item.name}
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className={`transition-transform ${serviceMenuOpen ? 'rotate-180' : ''}`}
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </Link>
                {/* Dropdown Menu */}
                {serviceMenuOpen && (
                  <div className="absolute top-full left-0 pt-2 w-56">
                    <div className="bg-white rounded-xl shadow-xl border border-neutral-100 py-2 overflow-hidden">
                      {serviceSubMenu.map((subItem) => (
                        <Link
                          key={subItem.name}
                          href={subItem.href}
                          className="block px-4 py-3 text-sm text-neutral-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm text-neutral-700 hover:text-primary-500 transition-colors"
              >
                {item.name}
              </Link>
            )
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          <Link href="/contact" className="btn btn-secondary text-sm py-2 px-5">
            資料請求
          </Link>
          <Link href="/contact" className="btn btn-primary text-sm py-2 px-5">
            まずは相談する
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="メニューを開く"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            {mobileMenuOpen ? (
              <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" strokeLinejoin="round" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-neutral-200">
          <div className="container py-4 space-y-4">
            {navigation.map((item) => (
              item.hasSubmenu ? (
                <div key={item.name} className="space-y-2">
                  <Link
                    href={item.href}
                    className="block text-neutral-700 hover:text-primary-500 transition-colors font-medium"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                  <div className="pl-4 space-y-2 border-l-2 border-neutral-200">
                    {serviceSubMenu.map((subItem) => (
                      <Link
                        key={subItem.name}
                        href={subItem.href}
                        className="block text-sm text-neutral-500 hover:text-primary-500 transition-colors"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {subItem.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block text-neutral-700 hover:text-primary-500 transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              )
            ))}
            <div className="flex flex-col gap-3 pt-4 border-t border-neutral-200">
              <Link href="/contact" className="btn btn-secondary text-center">
                資料請求
              </Link>
              <Link href="/contact" className="btn btn-primary text-center">
                まずは相談する
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
