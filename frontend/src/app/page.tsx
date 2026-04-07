import { redirect } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import Dashboard from '@/components/Dashboard';
import Login from '@/components/Login';

export default function Home() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Login />;
  }

  return <Dashboard />;
}
