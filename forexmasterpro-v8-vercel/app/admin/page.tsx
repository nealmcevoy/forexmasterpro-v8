import type { Metadata } from 'next';
import AdminClient from '@/components/admin/AdminClient';

// Owner-only page: keep it out of search engines entirely. The real
// protection is the sign-in check in AdminClient plus row level
// security in Supabase (see supabase/phase4-commercial.sql).
export const metadata: Metadata = {
  title: 'Owner Admin | ForexMasterProFX',
  description: 'Private owner admin for ForexMasterProFX.',
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminClient />;
}
