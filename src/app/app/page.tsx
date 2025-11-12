"use client"

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Lightbulb, Target, TrendingUp, Users, Video, 
  BarChart3, Sparkles, Zap, Search, 
  Rocket, Trophy, Star, RefreshCw, 
  Settings, Layers, Database, Flame, Play,
  Heart, MessageCircle, Share2, Eye, CheckCircle, Copy,
  Activity, PieChart, LineChart, ArrowUpRight, ArrowDownRight
} from 'lucide-react'

import AudienceAnalyzer from '@/components/audience/AudienceAnalyzer'
import AudienceFinder from '@/components/audience/AudienceFinder'
import AudienceInsights from '@/components/audience/AudienceInsights'
import SubscriptionBanner from '@/components/subscription/SubscriptionBanner'
import PaymentModal from '@/components/subscription/PaymentModal'
import ResultsBlocker from '@/components/subscription/ResultsBlocker'
import { getSubscriptionStatus, type SubscriptionStatus } from '@/lib/subscription'

interface AudienceInsight {
  title: string
  description: string
  score: number
  category: 'demographics' | 'interests' | 'behavior' | 'engagement'
}

interface AudienceSegment {
  id: string
  name: string
  description: string
  size: number
  engagement: number
  growth: number
  demographics: {
    age: string
    gender: string
    location: string
  }
  interests: string[]
  platforms: string[]
  bestTimes: string[]
  contentPreferences: string[]
}

interface ViralIdea {
  id: string
  title: string
  description: string
  category: string
  platform: string[]
  engagement: string
  difficulty: 'Fácil' | 'Médio' | 'Avançado'
  exampleMedia: {
    type: 'video' | 'image'
    url: string
    caption: string
    stats?: {
      views?: string
      likes?: string
      comments?: string
      shares?: string
    }
  }[]
}

export default function AppPage() {
  const [activeTab, setActiveTab] = useState('discover')
  const [discoverSubTab, setDiscoverSubTab] = useState('analyzer')
  const [audienceInsights, setAudienceInsights] = useState<AudienceInsight[]>([])
  const [selectedSegment, setSelectedSegment] = useState<AudienceSegment | null>(null)
  const [selectedIdeas, setSelectedIdeas] = useState<string[]>([])
  const [subscriptionStatus, setSubscriptionStatus] = useState<SubscriptionStatus | null>(null)
  const [showPaymentModal, setShowPaymentModal] = useState(false)

  useEffect(() => {
    // Carrega status da assinatura
    const status = getSubscriptionStatus()
    setSubscriptionStatus(status)
  }, [])

  const handleAudienceAnalyzed = (insights: AudienceInsight[]) => {
    setAudienceInsights(insights)
  }

  const handleSegmentSelect = (segment: AudienceSegment) => {
    setSelectedSegment(segment)
    setDiscoverSubTab('insights')
  }

  const handleUseIdea = (ideaId: string) => {
    if (selectedIdeas.includes(ideaId)) {
      setSelectedIdeas(selectedIdeas.filter(id => id !== ideaId))
    } else {
      setSelectedIdeas([...selectedIdeas, ideaId])
    }
  }

  const isIdeaSelected = (ideaId: string) => selectedIdeas.includes(ideaId)

  const handleUpgrade = () => {
    setShowPaymentModal(true)
  }

  const handlePaymentSuccess = () => {
    // Atualiza o status da assinatura
    const newStatus = getSubscriptionStatus()
    setSubscriptionStatus(newStatus)
  }

  const canAccessResults = subscriptionStatus?.canAccessResults || false

  // Ideias virais com exemplos visuais
  const viralIdeas: ViralIdea[] = [
    {
      id: '1',
      title: 'Transformação em 30 Segundos',
      description: 'Mostre uma transformação rápida e impactante - antes e depois de algo surpreendente',
      category: 'Transformação',
      platform: ['TikTok', 'Instagram Reels', 'YouTube Shorts'],
      engagement: 'Muito Alto',
      difficulty: 'Fácil',
      exampleMedia: [
        {
          type: 'image',
          url: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=600&h=800&fit=crop',
          caption: 'Exemplo: Transformação de ambiente - antes e depois',
          stats: {
            views: '2.4M',
            likes: '340K',
            comments: '12K',
            shares: '45K'
          }
        }
      ]
    },
    {
      id: '2',
      title: 'Tutorial Rápido e Prático',
      description: 'Ensine algo útil em menos de 60 segundos com passos claros e visuais',
      category: 'Educacional',
      platform: ['Instagram', 'TikTok', 'YouTube'],
      engagement: 'Alto',
      difficulty: 'Médio',
      exampleMedia: [
        {
          type: 'image',
          url: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&h=800&fit=crop',
          caption: 'Exemplo: Tutorial de produtividade',
          stats: {
            views: '1.2M',
            likes: '180K'
          }
        }
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md border-b border-purple-100 sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
                <Rocket className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  CreatorBoost Pro
                </h1>
                <p className="text-sm text-gray-600 font-medium">Sua plataforma de crescimento digital</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {subscriptionStatus?.canAccessResults ? (
                <Badge variant="secondary" className="bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 border-purple-200">
                  <Trophy className="w-3 h-3 mr-1" />
                  Premium Ativo
                </Badge>
              ) : (
                <Button
                  onClick={handleUpgrade}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
                  size="sm"
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  Assinar Premium
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Banner de Assinatura */}
          <SubscriptionBanner onUpgrade={handleUpgrade} />

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-8 bg-white/70 backdrop-blur-sm shadow-lg rounded-2xl p-2">
              <TabsTrigger 
                value="discover" 
                className="flex items-center gap-2 rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-500 data-[state=active]:to-purple-500 data-[state=active]:text-white"
              >
                <Search className="w-4 h-4" />
                Descobrir Público
              </TabsTrigger>
              <TabsTrigger 
                value="ideas" 
                className="flex items-center gap-2 rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-pink-500 data-[state=active]:text-white"
              >
                <Lightbulb className="w-4 h-4" />
                Ideias Virais
              </TabsTrigger>
              <TabsTrigger 
                value="strategy" 
                className="flex items-center gap-2 rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500 data-[state=active]:to-orange-500 data-[state=active]:text-white"
              >
                <BarChart3 className="w-4 h-4" />
                Estratégias
              </TabsTrigger>
              <TabsTrigger 
                value="analytics" 
                className="flex items-center gap-2 rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-red-500 data-[state=active]:text-white"
              >
                <Database className="w-4 h-4" />
                Analytics
              </TabsTrigger>
            </TabsList>

            {/* Aba Descobrir Público */}
            <TabsContent value="discover" className="space-y-6">
              {!canAccessResults ? (
                <ResultsBlocker 
                  onUpgrade={handleUpgrade}
                  message="Assine para acessar análises completas de público e insights avançados"
                />
              ) : (
                <>
                  <div className="flex flex-wrap gap-2 p-1 bg-white/60 backdrop-blur-sm rounded-xl border border-purple-100">
                    <Button
                      variant={discoverSubTab === 'analyzer' ? 'default' : 'ghost'}
                      size="sm"
                      onClick={() => setDiscoverSubTab('analyzer')}
                      className={discoverSubTab === 'analyzer' ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white' : ''}
                    >
                      <Settings className="w-4 h-4 mr-2" />
                      Analisador Inteligente
                    </Button>
                    <Button
                      variant={discoverSubTab === 'finder' ? 'default' : 'ghost'}
                      size="sm"
                      onClick={() => setDiscoverSubTab('finder')}
                      className={discoverSubTab === 'finder' ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white' : ''}
                    >
                      <Search className="w-4 h-4 mr-2" />
                      Buscar Públicos
                    </Button>
                  </div>

                  {discoverSubTab === 'analyzer' && (
                    <AudienceAnalyzer onAudienceAnalyzed={handleAudienceAnalyzed} />
                  )}

                  {discoverSubTab === 'finder' && (
                    <AudienceFinder onSegmentSelect={handleSegmentSelect} />
                  )}
                </>
              )}
            </TabsContent>

            {/* Outras abas com bloqueio similar */}
            <TabsContent value="ideas">
              {!canAccessResults ? (
                <ResultsBlocker 
                  onUpgrade={handleUpgrade}
                  message="Assine para acessar ideias virais personalizadas"
                />
              ) : (
                <div className="text-center py-12">
                  <Sparkles className="w-16 h-16 mx-auto mb-4 text-purple-500" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Ideias Virais Disponíveis</h3>
                  <p className="text-gray-600">Conteúdo completo em breve</p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="strategy">
              {!canAccessResults ? (
                <ResultsBlocker 
                  onUpgrade={handleUpgrade}
                  message="Assine para acessar estratégias profissionais"
                />
              ) : (
                <div className="text-center py-12">
                  <Target className="w-16 h-16 mx-auto mb-4 text-purple-500" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Estratégias Disponíveis</h3>
                  <p className="text-gray-600">Conteúdo completo em breve</p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="analytics">
              {!canAccessResults ? (
                <ResultsBlocker 
                  onUpgrade={handleUpgrade}
                  message="Assine para acessar analytics detalhado"
                />
              ) : (
                <div className="text-center py-12">
                  <BarChart3 className="w-16 h-16 mx-auto mb-4 text-purple-500" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Analytics Disponível</h3>
                  <p className="text-gray-600">Conteúdo completo em breve</p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Modal de Pagamento */}
      <PaymentModal 
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        onSuccess={handlePaymentSuccess}
      />
    </div>
  )
}
