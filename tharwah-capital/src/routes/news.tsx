import { createFileRoute } from '@tanstack/react-router'
export const Route = createFileRoute('/news')({ component: News })
function News() { return <div className="p-8 max-w-5xl mx-auto"><h1 className="text-3xl font-bold mb-4">الأخبار - News</h1></div> }
