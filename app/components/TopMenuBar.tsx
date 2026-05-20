'use client';

import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from "@/components/ui/menubar";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { Download, Cloud, FileImage, User, Settings, Undo, Redo, Menu, SlidersHorizontal } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useEditorStore } from "@/app/store/editor-store";
import { Sidebar } from "@/app/components/Sidebar";
import { PropertyPanel } from "@/app/components/PropertyPanel";
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';

export function TopMenuBar() {
  const { mode } = useEditorStore();
  const router = useRouter();

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push('/login');
  };

  return (
    <div className="flex h-12 items-center px-4 border-b bg-background shadow-sm justify-between">
      <div className="flex items-center gap-2 sm:gap-4">
        {/* Mobile Sidebar Trigger */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger className="p-1.5 hover:bg-secondary rounded-md">
              <Menu className="h-5 w-5" />
            </SheetTrigger>
            <SheetContent side="left" className="p-0 w-64 flex flex-col">
              <SheetTitle className="sr-only">Tools and Layers</SheetTitle>
              <Sidebar className="w-full border-r-0" />
            </SheetContent>
          </Sheet>
        </div>
        
        <div className="font-bold text-xl bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-blue-500 hidden sm:block">
          MagicLayer Studio
        </div>
        <Menubar className="border-none bg-transparent">
          <MenubarMenu>
            <MenubarTrigger className="font-medium cursor-pointer">File</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>
                New Project <MenubarShortcut>Ctrl+N</MenubarShortcut>
              </MenubarItem>
              <MenubarItem>
                Open... <MenubarShortcut>Ctrl+O</MenubarShortcut>
              </MenubarItem>
              <MenubarSeparator />
              <MenubarItem>
                <Cloud className="mr-2 h-4 w-4" /> Save to PeaDrive
              </MenubarItem>
              <MenubarItem>
                <Download className="mr-2 h-4 w-4" /> Export as PDF
              </MenubarItem>
            </MenubarContent>
          </MenubarMenu>

          <MenubarMenu>
            <MenubarTrigger className="font-medium cursor-pointer">Edit</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>
                <Undo className="mr-2 h-4 w-4" /> Undo <MenubarShortcut>Ctrl+Z</MenubarShortcut>
              </MenubarItem>
              <MenubarItem>
                <Redo className="mr-2 h-4 w-4" /> Redo <MenubarShortcut>Ctrl+Y</MenubarShortcut>
              </MenubarItem>
            </MenubarContent>
          </MenubarMenu>

          <MenubarMenu>
            <MenubarTrigger className="font-medium cursor-pointer">Layer</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>New Layer</MenubarItem>
              <MenubarItem>Duplicate Layer</MenubarItem>
              <MenubarItem>Delete Layer</MenubarItem>
              <MenubarSeparator />
              <MenubarItem>Extract Magic Layers</MenubarItem>
            </MenubarContent>
          </MenubarMenu>

          <MenubarMenu>
            <MenubarTrigger className="font-medium cursor-pointer">View</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>Zoom In</MenubarItem>
              <MenubarItem>Zoom Out</MenubarItem>
              <MenubarItem>Fit to Screen</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
      </div>

      <div className="flex items-center gap-3 text-sm font-medium">
        <div className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs uppercase tracking-wider hidden sm:block">
          {mode} MODE
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger className="h-8 w-8 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 flex items-center justify-center text-white cursor-pointer hover:opacity-90 transition-opacity focus:outline-none">
            <User className="h-4 w-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48 bg-[#0d111c] border-white/10 text-white">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-white/10" />
            <DropdownMenuItem 
              onClick={handleSignOut}
              className="text-red-400 focus:text-red-300 focus:bg-white/5 cursor-pointer"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Sign Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        
        {/* Mobile Properties Trigger */}
        <div className="lg:hidden ml-2">
          <Sheet>
            <SheetTrigger className="p-1.5 hover:bg-secondary rounded-md">
              <SlidersHorizontal className="h-5 w-5" />
            </SheetTrigger>
            <SheetContent side="right" className="p-0 w-72 flex flex-col">
              <SheetTitle className="sr-only">Properties</SheetTitle>
              <PropertyPanel className="w-full border-l-0" />
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </div>
  );
}
