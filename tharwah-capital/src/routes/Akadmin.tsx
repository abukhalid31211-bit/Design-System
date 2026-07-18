import { createFileRoute } from '@tanstack/react-router'
export const Route = createFileRoute('/Akadmin')({ component: Admin })
function Admin() { return <div className="p-8 max-w-5xl mx-auto"><h1 className="text-3xl font-bold mb-4">لوحة الإدارة - Admin Panel</h1></div> }
