import { auth } from '@clerk/nextjs/server'

export async function GET() {
  const { userId } = await auth.protect()

  return Response.json({
    message: 'This is a protected backend API route.',
    userId,
  })
}
