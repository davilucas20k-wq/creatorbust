"use client"

import { useEffect, useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Crown, Lock, Sparkles, Clock } from 'lucide-react'
import { getSubscriptionStatus, getRemainingTrialDays, type SubscriptionStatus } from '@/lib/subscription'

interface SubscriptionBannerProps {
  onUpgrade: () => void
}

export default function SubscriptionBanner({ onUpgrade }: SubscriptionBannerProps) {
  const [status, setStatus] = useState<SubscriptionStatus | null>(null)
  const [remainingDays, setRemainingDays] = useState(0)

  useEffect(() => {
    const currentStatus = getSubscriptionStatus()
    setStatus(currentStatus)
    setRemainingDays(getRemainingTrialDays())
  }, [])

  if (!status) return null

  // Usuário com assinatura ativa e paga
  if (status.isActive && !status.isTrial && status.canAccessResults) {
    return null // Não mostra banner
  }

  // Teste grátis ativo
  if (status.isTrial && status.isActive) {
    return (
      <Card className="bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200 shadow-lg mb-6">
        <CardContent className="p-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-lg font-bold text-gray-900">Teste Grátis Ativo</h3>
                  <Badge className="bg-amber-500 text-white">
                    {remainingDays} {remainingDays === 1 ? 'dia restante' : 'dias restantes'}
                  </Badge>
                </div>
                <p className="text-sm text-gray-600">
                  Você pode explorar todas as funcionalidades, mas os resultados só ficam disponíveis após a assinatura.
                </p>
              </div>
            </div>
            <Button 
              onClick={onUpgrade}
              className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white font-semibold"
              size="lg"
            >
              <Crown className="w-4 h-4 mr-2" />
              Assinar Agora
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  // Teste grátis expirado ou sem assinatura
  return (
    <Card className="bg-gradient-to-r from-red-50 to-pink-50 border-red-200 shadow-lg mb-6">
      <CardContent className="p-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-pink-500 rounded-xl flex items-center justify-center">
              <Lock className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">Assinatura Necessária</h3>
              <p className="text-sm text-gray-600">
                Seu teste grátis expirou. Assine agora para acessar todos os resultados e funcionalidades premium.
              </p>
            </div>
          </div>
          <Button 
            onClick={onUpgrade}
            className="bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white font-semibold"
            size="lg"
          >
            <Sparkles className="w-4 h-4 mr-2" />
            Desbloquear Acesso
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
