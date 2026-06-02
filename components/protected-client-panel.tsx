'use client'

import { SignInButton, SignUpButton, UserButton, useAuth, useUser } from '@clerk/nextjs'

export default function ProtectedClientPanel() {
  const { isLoaded, isSignedIn } = useAuth()
  const { user } = useUser()

  if (!isLoaded) {
    return (
      <section className="rounded-lg border border-border bg-surface p-4">
        <p className="text-sm text-muted">Checking your session...</p>
      </section>
    )
  }

  if (!isSignedIn) {
    return (
      <section className="rounded-lg border border-border bg-surface p-4">
        <h2 className="text-lg font-bold text-foreground">Members only</h2>
        <p className="mt-2 text-sm text-muted">
          Sign in to see this client-side content.
        </p>
        <div className="mt-4 flex gap-3">
          <SignInButton mode="modal">
            <button className="rounded-lg bg-navy px-4 py-2 text-sm font-bold text-white">
              Sign in
            </button>
          </SignInButton>
          <SignUpButton mode="modal">
            <button className="rounded-lg border border-border px-4 py-2 text-sm font-bold text-foreground">
              Sign up
            </button>
          </SignUpButton>
        </div>
      </section>
    )
  }

  return (
    <section className="rounded-lg border border-border bg-surface p-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-foreground">
            Client-only protected content
          </h2>
          <p className="mt-2 text-sm text-muted">
            Welcome, {user?.firstName ?? user?.primaryEmailAddress?.emailAddress ?? 'friend'}.
          </p>
        </div>
        <UserButton />
      </div>
    </section>
  )
}
