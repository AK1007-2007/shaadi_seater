'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import Amplify, { Auth } from 'aws-amplify'
import config from '@/aws-exports'

Amplify.configure(config)

export function useAuth() {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    async function initAuth() {
      try {
        const user = await Auth.currentUserInfo()
        setSession(user)
      } catch (error) {
        // No authenticated user
      } finally {
        setLoading(false)
      }
    }
    initAuth()
  }, [router])

  return { session, loading }
}

export function useWeddingId() {
  const { data: session } = useSession()
  const weddingId = session?.user?.weddingId
  return weddingId
}

export function useRequireWedding(weddingId: string) {
  const { data: session } = useSession()
  if (!session?.user?.weddingId || session.user.weddingId !== weddingId) {
    router.replace('/')
    return false
  }
  return true
}