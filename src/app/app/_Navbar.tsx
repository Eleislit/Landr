'use client';

import { BrainCircuitIcon, LogOut, User } from 'lucide-react';
import Link from 'next/link';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { SignOutButton, useClerk } from '@clerk/nextjs';
import { useEffect, useState } from 'react';
import { UserAvatar } from "@/features/users/components/UserAvatar"

export function Navbar({ user }: { user: { name: string; imageUrl: string } }) {
    const { openUserProfile} = useClerk();

    
    return (
        <nav className="h-header border-b">
            <div className='flex h-full items-center justify-between'>
            {/* Left side - Logo and app name */}
            <Link href="/app" className="flex items-center gap-2">
                <BrainCircuitIcon className="h-8 w-8 text-primary" />
                <span className="text-xl font-bold">Landr</span>
            </Link>

            {/* Right side - Theme toggle and user menu */}
            <div className="flex items-center gap-4">
                <ThemeToggle />

                <DropdownMenu> 
                    <DropdownMenuTrigger>
                            <UserAvatar user={user} />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56">
                        <DropdownMenuItem onClick={() => openUserProfile()}>
                            <User className="mr-2" />
                            Profile
                        </DropdownMenuItem>
                        <SignOutButton>
                            <DropdownMenuItem >
                                <LogOut className="mr-2" />
                                Logout
                            </DropdownMenuItem>
                        </SignOutButton>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
            </div>
        </nav>
    );
}