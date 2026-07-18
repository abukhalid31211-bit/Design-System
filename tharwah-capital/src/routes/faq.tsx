import { createFileRoute } from '@tanstack/react-router'
export const Route = createFileRoute('/faq')({ component: FAQ })
function FAQ() { return <div className="p-8 max-w-5xl mx-auto"><h1 className="text-3xl font-bold mb-4">الأسئلة الشائعة - FAQ</h1></div> }
