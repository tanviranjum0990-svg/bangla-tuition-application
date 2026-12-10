'use client'

import { useState } from "react";
import { Link, Button } from "@heroui/react";

export default function Navbar() {

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="w-full p-4 shadow-md">

      <div className="flex justify-between items-center">

        <h1 className="text-2xl font-bold">
          বাংলা অন্বেষন
        </h1>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-6">
          <Link href="/">Home</Link>
          <Link href="/login">Logging</Link>
          <Link href="/register">Sign-up</Link>
          <Link href="/dashboard">Dashboard</Link>
        </div>

        {/* Mobile Toggle */}
        <Button
          className="md:hidden bg-green-700"
          onPress={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? "Close" : "Menu"}
        </Button>

      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="flex flex-col gap-4 mt-4 md:hidden">
          <Link href="/">Home</Link>
          <Link href="/login">Sign-up</Link>
          <Link href="/register">Logging</Link>
             <Link href="/dashboard">Dashboard</Link>
        </div>
      )}

    </nav>
  );
}