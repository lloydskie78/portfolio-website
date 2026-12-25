import { isSignedIn } from '@/lib/analytics/auth';
import LoginForm from './LoginForm';

export const dynamic = 'force-dynamic';

export default async function AnalyticsPage() {
  if (!(await isSignedIn())) return <LoginForm />;
  return <main className="an-page">Signed in.</main>;
}
