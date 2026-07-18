import { createFileRoute } from '@tanstack/react-router'
export const Route = createFileRoute('/markets')({ component: Markets })
function Markets() { return <div className="p-8 max-w-5xl mx-auto"><h1 className="text-3xl font-bold mb-4">الأسواق - Markets</h1></div> }
