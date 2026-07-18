import { createFileRoute } from '@tanstack/react-router'
export const Route = createFileRoute('/login')({ component: Login })
function Login() { return <div className="p-8 max-w-sm mx-auto mt-20"><h1 className="text-3xl font-bold mb-4 text-center">تسجيل الدخول</h1></div> }
