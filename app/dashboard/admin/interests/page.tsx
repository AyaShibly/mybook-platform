'use client'

import { useEffect, useState } from 'react'
import DashboardHeader from '@/components/layout/DashboardHeader'
import InterestsTable from '@/components/dashboard/InterestsTable'
import Loader from '@/components/ui/Loader'

export default function AdminInterestsPage() {
  const [interests, setInterests] = useState<unknown[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/interests', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (payload?.success) setInterests(payload.data.interests)
      })
      .catch(() => undefined)
      .finally(() => setLoading(false))
  }, [])

  return (
    <main className="space-y-4">
      <DashboardHeader title="Book Interests" subtitle="Track reader interest submissions and follow up with potential readers." />
      {loading ? <Loader label="Loading interests..." /> : <InterestsTable interests={interests as never[]} />}
    </main>
  )
}
