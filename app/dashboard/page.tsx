import { auth, currentUser } from '@clerk/nextjs/server'
import ProtectedClientPanel from '@/components/protected-client-panel'

export default async function DashboardPage() {
  const { userId } = await auth.protect()
  const user = await currentUser()

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col gap-4 px-6 py-16">
      <p className="text-sm font-semibold uppercase tracking-wide text-muted">
        Protected frontend route
      </p>
      <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
      <p className="text-muted">
        Only signed-in users can see this page.
      </p>
      <pre className="overflow-auto rounded-lg border border-border bg-surface p-4 text-sm">
        {JSON.stringify(
          {
            userId,
            email: user?.primaryEmailAddress?.emailAddress,
          },
          null,
          2,
        )}
      </pre>
      {/* <ProtectedClientPanel /> */}
    </main>
  )
}
