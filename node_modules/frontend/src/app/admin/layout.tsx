import { ReactNode } from 'react';
import AdminSidebar from '@/components/AdminSidebar';

export default function AdminLayout({ children }: { children: ReactNode }) {
    return (
        <div className="flex bg-gray-950 min-h-screen">
            <AdminSidebar />
            <div className="flex-1 ml-64 min-h-screen bg-gray-950">
                {children}
            </div>
        </div>
    );
}
