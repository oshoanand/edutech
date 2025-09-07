
"use client";

import { useState } from "react";
import { Camera, UserPlus, Upload } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "./ui/sheet";
import { Menu } from "lucide-react";

const AppHeader = () => {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const navLinks = [
    { href: "/#about", label: "About Us" },
    { href: "/#services", label: "Services" },
    { href: "/#contact", label: "Contact" },
    { href: "/upload", label: "Upload" },
  ];

  const handleLinkClick = () => {
    setIsSheetOpen(false);
  };

  return (
    <header className="sticky top-0 z-10 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 flex">
          <Link href="/" className="flex items-center gap-2">
            <Camera className="h-7 w-7 text-primary" />
            <h1 className="text-2xl font-bold tracking-tight text-foreground hidden md:block">
              Frame Shot
            </h1>
          </Link>
        </div>

        <div className="flex w-full items-center justify-end gap-4">
          <nav className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground link-underline"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <Link href="/register">
            <Button variant="outline">
              <UserPlus />
              Register
            </Button>
          </Link>
          
          <div className="flex md:hidden">
            <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="group hover:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 border-0">
                  <Menu className="h-6 w-6 transition-all duration-200 ease-in-out group-hover:scale-110 group-hover:text-black" />
                  <span className="sr-only">Toggle navigation menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <SheetHeader>
                  <SheetTitle>
                    <Link
                      href="/"
                      className="flex items-center gap-2 text-lg font-semibold"
                      onClick={handleLinkClick}
                    >
                      <Camera className="h-7 w-7 text-primary" />
                      <span>Frame Shot</span>
                    </Link>
                  </SheetTitle>
                </SheetHeader>
                <nav className="grid gap-6 text-lg font-medium mt-6">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="text-muted-foreground hover:text-foreground link-underline"
                      onClick={handleLinkClick}
                    >
                      {link.label}
                    </Link>
                  ))}
                  <Link
                      href="/register"
                      className="text-muted-foreground hover:text-foreground link-underline"
                      onClick={handleLinkClick}
                    >
                      Register
                    </Link>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AppHeader;
