import { createFileRoute } from '@tanstack/react-router'
export const Route = createFileRoute('/services')({ component: Services })
function Services() { return <div className="p-8 max-w-5xl mx-auto"><h1 className="text-3xl font-bold mb-4">خدماتنا - Our Services</h1></div> }
