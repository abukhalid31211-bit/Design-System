import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/Akadmin')({ component: AdminPage });

function AdminPage() {
  return (
    <div className="flex h-screen items-center justify-center bg-primary">
      <div className="text-center">
        <h1 className="text-4xl font-black text-gold-deep mb-4">Tharwah Capital Admin</h1>
        <p className="text-text-secondary">Admin Dashboard Authentication required.</p>
      </div>
    </div>
  );
}
