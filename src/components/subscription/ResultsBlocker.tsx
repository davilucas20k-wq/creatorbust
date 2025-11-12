"use client"

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Lock, Crown, Sparkles } from 'lucide-react'

interface ResultsBlockerProps {
  onUpgrade: () => void
  message?: string
}

export default function ResultsBlocker({ onUpgrade, message }: ResultsBlockerProps) {
  return (
    <Card className="bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 border-purple-200 shadow-xl">
      <CardContent className="p-12 text-center">
        <div className="max-w-md mx-auto space-y-6">
          {/* Ícone */}
          <div className="relative inline-block">
            <div className="w-24 h-24 bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl flex items-center justify-center mx-auto shadow-2xl">
              <Lock className="w-12 h-12 text-white" />
            </div>
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
              <Crown className="w-4 h-4 text-white" />
            </div>
          </div>

          {/* Título */}
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-3">
              Conteúdo Premium
            </h3>
            <p className="text-lg text-gray-600">
              {message || 'Assine para desbloquear todos os resultados e funcionalidades avançadas'}
            </p>
          </div>

          {/* Benefícios */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 space-y-3 text-left">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-3 h-3 text-white" />
              </div>
              <span className="text-sm text-gray-700">Análises completas de público</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-3 h-3 text-white" />
              </div>
              <span className="text-sm text-gray-700">Ideias virais personalizadas</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-3 h-3 text-white" />
              </div>
              <span className="text-sm text-gray-700">Analytics detalhado em tempo real</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-3 h-3 text-white" />
              </div>
              <span className="text-sm text-gray-700">Estratégias profissionais exclusivas</span>
            </div>
          </div>

          {/* Preço */}
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-6 text-white">
            <p className="text-sm font-medium mb-2">Apenas</p>
            <div className="text-5xl font-bold mb-2">R$ 35,90</div>
            <p className="text-sm text-purple-100">por mês • cancele quando quiser</p>
          </div>

          {/* Botão */}
          <Button
            onClick={onUpgrade}
            size="lg"
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold text-lg py-6 shadow-xl"
          >
            <Crown className="w-5 h-5 mr-2" />
            Assinar Agora e Desbloquear
          </Button>

          <p className="text-xs text-gray-500">
            ✓ Acesso imediato • ✓ Sem compromisso • ✓ Cancele quando quiser
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
