import { createFileRoute } from '@tanstack/react-router'
export const Route = createFileRoute('/about')({ component: About })
function About() { return <div className="p-8 max-w-5xl mx-auto"><h1 className="text-3xl font-bold mb-4">من نحن - About Us</h1></div> }
