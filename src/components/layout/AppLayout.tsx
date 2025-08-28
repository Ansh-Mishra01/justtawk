'use client';

import { usePathname } from "next/navigation";
import { Header } from "./Header";
import { BottomNav } from "./BottomNav";

export function AppLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isDashboard = pathname.startsWith('/dashboard');
    const isLoginFlow = pathname.startsWith('/login');


    if (isDashboard || isLoginFlow) {
        return <div className="relative mx-auto flex h-screen w-full max-w-md flex-col bg-background shadow-2xl">{children}</div>;
    }

    return (
        <div className="relative mx-auto flex min-h-screen w-full max-w-md flex-col bg-background shadow-2xl">
            <Header />
            <main className="flex-1 overflow-y-auto pb-24 pt-16">{children}</main>
            <BottomNav />
        </div>
    );
}
