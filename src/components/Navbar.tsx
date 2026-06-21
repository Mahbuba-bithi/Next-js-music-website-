'use client';

import React, { useState } from "react";
import { HoveredLink, Menu, MenuItem, ProductItem } from "./ui/navbar-menu";
import { cn } from "@/utils/cn";
import Link from "next/link";

function Navbar({ className }: { className?: string }) {
    const [active, setActive] = useState<string | null>(null);
  return (
    <div
    className={cn("fixed top-10 inset-x-0 max-w-2xl mx-auto z-50", className)}
    >
        <Menu setActive={setActive}>
            <Link href={"/"}>
            <MenuItem setActive={setActive} active={active} item="Home">
            
            </MenuItem>
            </Link>
            <MenuItem
            setActive={setActive} active={active} item="Our Courses" href="/courses"
            >
               <div className="flex flex-col space-y-4 text-sm">
               <HoveredLink href="/courses">All Courses</HoveredLink>
            <HoveredLink href="/courses/guitar-fundamentals">
              Guitar Fundamentals
            </HoveredLink>
            <HoveredLink href="/courses/piano-for-beginners">
              Piano for Beginners
            </HoveredLink>
            <HoveredLink href="/courses/songwriting-essentials">Songwriting Essentials</HoveredLink>
            <HoveredLink href="/courses/music-production-fundamentals">
              Music Production Fundamentals
            </HoveredLink>
               </div>
            </MenuItem>
            <MenuItem setActive={setActive} active={active} item="Contact Us" href="/contact">
            </MenuItem>
        </Menu>
    </div>
  )
}

export default Navbar