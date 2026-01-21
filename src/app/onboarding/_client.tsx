"use client"

import { Loader2Icon } from "lucide-react"
import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { getUser } from "@/features/users/actions"

export function OnboardingClient({ userId } : { userId: string }) {
    const router = useRouter()

        useEffect(() => {
            const intervalid = setInterval(async () => {
                const user = await getUser(userId)
                if (user == null) return

                router.replace("/app")
                clearInterval(intervalid)
            }, 250)

            return () => {clearInterval(intervalid)}
        }, [userId, router])

        return <Loader2Icon className="animate-spin size-24" />
    
}