import type { ReactNode } from 'react'
import AdminShell from '@/components/admin/AdminShell'
import '@carbon/styles/css/styles.css'
import './admin.css'

export const metadata = { title: 'Worketyamo Admin' }

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <AdminShell>{children}</AdminShell>
}
