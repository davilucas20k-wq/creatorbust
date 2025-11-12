"use client"

import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Check, Crown, Sparkles, CreditCard, Lock, Copy, CheckCircle } from 'lucide-react'
import { MONTHLY_PLAN, formatPrice, activateSubscription } from '@/lib/subscription'

interface PaymentModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
}

export default function PaymentModal({ isOpen, onClose, onSuccess }: PaymentModalProps) {
  const [isProcessing, setIsProcessing] = useState(false)
  const [pixKeyCopied, setPixKeyCopied] = useState(false)

  const pixKey = '34991468827'

  const handleCopyPixKey = () => {
    navigator.clipboard.writeText(pixKey)
    setPixKeyCopied(true)
    setTimeout(() => setPixKeyCopied(false), 2000)
  }

  const handlePayment = async () => {
    setIsProcessing(true)
    
    // Simula processamento de pagamento (2 segundos)
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Ativa a assinatura
    activateSubscription()
    
    setIsProcessing(false)
    onSuccess()
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Assine o CreatorBoost Pro
          </DialogTitle>
          <DialogDescription className="text-base text-gray-600">
            Desbloqueie todo o potencial da plataforma e acelere seu crescimento
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Plano */}
          <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
                    <Crown className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{MONTHLY_PLAN.name}</h3>
                    <p className="text-sm text-gray-600">Acesso completo à plataforma</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-gray-900">
                    {formatPrice(MONTHLY_PLAN.price)}
                  </div>
                  <p className="text-sm text-gray-600">por mês</p>
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-purple-600" />
                  O que está incluído:
                </p>
                {MONTHLY_PLAN.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-sm text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Informações de Pagamento via Pix */}
          <Card className="border-gray-200">
            <CardContent className="p-6">
              <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-purple-600" />
                Pagamento via Pix
              </h4>
              
              <div className="space-y-4">
                {/* Chave Pix */}
                <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-lg">
                  <p className="text-sm font-semibold text-green-900 mb-3">
                    Chave Pix (Telefone):
                  </p>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 p-3 bg-white rounded-lg border border-green-300">
                      <p className="text-xl font-mono font-bold text-gray-900 text-center">
                        {pixKey}
                      </p>
                    </div>
                    <Button
                      onClick={handleCopyPixKey}
                      variant="outline"
                      size="sm"
                      className="border-green-500 text-green-700 hover:bg-green-50"
                    >
                      {pixKeyCopied ? (
                        <>
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Copiado!
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 mr-2" />
                          Copiar
                        </>
                      )}
                    </Button>
                  </div>
                </div>

                {/* Instruções */}
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-start gap-3">
                    <Lock className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <div className="space-y-3">
                      <p className="text-sm font-semibold text-blue-900">
                        Como realizar o pagamento:
                      </p>
                      <ol className="text-xs text-blue-700 space-y-2 list-decimal list-inside">
                        <li>Abra o aplicativo do seu banco</li>
                        <li>Escolha a opção Pix</li>
                        <li>Cole ou digite a chave: <strong>{pixKey}</strong></li>
                        <li>Confirme o valor de <strong>{formatPrice(MONTHLY_PLAN.price)}</strong></li>
                        <li>Finalize o pagamento</li>
                        <li>Após o pagamento, clique em "Confirmar Pagamento" abaixo</li>
                      </ol>
                      <p className="text-xs text-blue-600 mt-3 font-medium">
                        ⚠️ Importante: O pagamento é processado de forma anônima. Após realizar o Pix, clique no botão abaixo para ativar sua assinatura.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 text-sm text-gray-600">
                  <p>✓ Cobrança mensal de {formatPrice(MONTHLY_PLAN.price)}</p>
                  <p>✓ Cancele a qualquer momento</p>
                  <p>✓ Acesso imediato após confirmação</p>
                  <p>✓ Suporte prioritário incluído</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Botões */}
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={onClose}
              disabled={isProcessing}
              className="flex-1"
            >
              Cancelar
            </Button>
            <Button
              onClick={handlePayment}
              disabled={isProcessing}
              className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold"
              size="lg"
            >
              {isProcessing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                  Processando...
                </>
              ) : (
                <>
                  <Crown className="w-4 h-4 mr-2" />
                  Confirmar Pagamento
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
