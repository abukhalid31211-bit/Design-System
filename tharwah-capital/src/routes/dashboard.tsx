import { createFileRoute } from '@tanstack/react-router'
export const Route = createFileRoute('/dashboard')({ component: Dashboard })
function Dashboard() { return <div className="p-8 max-w-5xl mx-auto"><h1 className="text-3xl font-bold mb-4">لوحة التحكم - Dashboard</h1></div> }
