'use client'

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  SidebarProvider, 
  Sidebar, 
  SidebarHeader, 
  SidebarContent, 
  SidebarMenu, 
  SidebarMenuItem, 
  SidebarMenuButton, 
  SidebarFooter,
  SidebarInset
} from '@/components/ui/sidebar';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useRole, UserRole, ALL_ROLES } from '@/hooks/use-role.tsx';
import { ChefHat, LayoutDashboard, ShoppingCart, UtensilsCrossed, Calendar, FileText, BarChart2, UserCog, Package, Settings, LifeBuoy } from 'lucide-react';

const navItems = [
  { href: '/', label: 'Tableau de bord', icon: LayoutDashboard, roles: ['Admin', 'Sales', 'Planning', 'Accounting'] },
  { href: '/products', label: 'Produits', icon: Package, roles: ['Admin', 'Sales', 'Planning'] },
  { href: '/orders', label: 'Commandes', icon: ShoppingCart, roles: ['Admin', 'Sales', 'Planning', 'Accounting'] },
  { href: '/calendar', label: 'Calendrier', icon: Calendar, roles: ['Admin', 'Sales', 'Planning', 'Production', 'Quality'] },
  { href: '/production', label: 'Production', icon: UtensilsCrossed, roles: ['Admin', 'Planning', 'Production', 'Quality'] },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const { role, setRole } = useRole();
  const pathname = usePathname();

  const filteredNavItems = navItems.filter(item => item.roles.includes(role));

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <ChefHat className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-semibold font-headline">PastryFlow</span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {filteredNavItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href} legacyBehavior passHref>
                  <SidebarMenuButton isActive={pathname === item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <Separator className="my-2" />
           <div className="p-2 flex flex-col gap-2">
             <label className="text-xs font-medium text-muted-foreground">Rôle Actuel</label>
             <Select value={role} onValueChange={(value: UserRole) => setRole(value)}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Changer de rôle" />
                </SelectTrigger>
                <SelectContent>
                  {ALL_ROLES.map((roleName) => (
                    <SelectItem key={roleName} value={roleName}>{roleName}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
           </div>
          <Separator className="my-2" />
          <div className="p-2 flex items-center gap-3">
            <Avatar>
              <AvatarImage src="https://picsum.photos/100" alt="User" />
              <AvatarFallback>{role.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="text-sm font-medium">{role} User</span>
              <span className="text-xs text-muted-foreground">user@pastryflow.com</span>
            </div>
          </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}
