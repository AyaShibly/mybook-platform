'use client'

import { useEffect, useState } from 'react'
import DashboardHeader from '@/components/layout/DashboardHeader'
import MessagesTable from '@/components/dashboard/MessagesTable'
import Loader from '@/components/ui/Loader'

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<unknown[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/contact', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (payload?.success) setMessages(payload.data.messages)
      })
      .catch(() => undefined)
      .finally(() => setLoading(false))
  }, [])

  return (
    <main className="space-y-4">
      <DashboardHeader title="Contact Messages" subtitle="Review and respond to incoming messages from visitors and users." />
      {loading ? <Loader label="Loading messages..." /> : <MessagesTable messages={messages as never[]} />}
    </main>
  )
}
