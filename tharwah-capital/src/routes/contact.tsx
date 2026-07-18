import { createFileRoute } from '@tanstack/react-router'
export const Route = createFileRoute('/contact')({ component: Contact })
function Contact() { return <div className="p-8 max-w-5xl mx-auto"><h1 className="text-3xl font-bold mb-4">تواصل معنا - Contact</h1></div> }
