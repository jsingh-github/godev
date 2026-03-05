import React from "react";
import { Button } from "./ui/button";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import logoImage from "figma:asset/d06e960b2ba12f203bc8cf3df8d02963278acf79.png";

export function Header() {
  return (
    <header className="w-full py-4 px-6 flex items-center justify-between bg-[#021818] text-white fixed top-0 left-0 right-0 z-50 border-b border-white/10 backdrop-blur-md bg-[#021818]/90">
      <div className="flex items-center gap-2">
        <div className="flex items-center h-16 md:h-[100px] gap-1 select-none relative">
          <span className="text-[#ccff00] text-4xl md:text-6xl font-bold font-sans tracking-tighter">
            Gravityᴼ
          </span>
        </div>
      </div>

      {/* Desktop Nav */}
      <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-gray-300">
        <a
          href="#"
          className="hover:text-white transition-colors"
        >
          Services
        </a>
        <a
          href="#"
          className="hover:text-white transition-colors"
        >
          Our work
        </a>
        <a
          href="#"
          className="hover:text-white transition-colors"
        >
          Why us
        </a>
        <a
          href="#"
          className="hover:text-white transition-colors"
        >
          Resources
        </a>
        <a
          href="#"
          className="hover:text-white transition-colors"
        >
          Pricing
        </a>
        <a
          href="#"
          className="hover:text-white transition-colors"
        >
          Enterprise
        </a>
      </nav>

      {/* Desktop Actions */}
      <div className="hidden lg:flex items-center gap-4">
        <Button className="bg-[#ccff00] text-black hover:bg-[#b3e600] rounded-full px-6 font-medium">
          Book a demo
        </Button>
        <Button
          variant="outline"
          className="bg-transparent border-white text-white hover:bg-white hover:text-black rounded-full px-6"
        >
          Sign in
        </Button>
      </div>

      {/* Mobile Menu */}
      <div className="lg:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="text-white"
            >
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="bg-[#021818] border-l-white/10 text-white"
          >
            <div className="flex flex-col gap-6 mt-8">
              <a href="#" className="text-lg font-medium">
                Services
              </a>
              <a href="#" className="text-lg font-medium">
                Our work
              </a>
              <a href="#" className="text-lg font-medium">
                Why us
              </a>
              <a href="#" className="text-lg font-medium">
                Resources
              </a>
              <a href="#" className="text-lg font-medium">
                Pricing
              </a>
              <a href="#" className="text-lg font-medium">
                Enterprise
              </a>
              <div className="flex flex-col gap-3 mt-4">
                <Button className="bg-[#ccff00] text-black hover:bg-[#b3e600] rounded-full w-full">
                  Book a demo
                </Button>
                <Button
                  variant="outline"
                  className="bg-transparent border-white text-white hover:bg-white hover:text-black rounded-full w-full"
                >
                  Sign in
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}