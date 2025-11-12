"use client"

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Heart, 
  MessageCircle, 
  Share2,
  Eye,
  Clock,
  Calendar,
  Target,
  Zap,
  Award,
  AlertCircle
} from 'lucide-react'

interface CompetitorData {
  name: string
  followers: number
  engagement: number
  avgLikes: number
  avgComments: number
  postFrequency: string
  topContent: string[]
  strengths: string[]
  weaknesses: string[]
}

interface MarketInsight {
  title: string
  value: string
  trend: 'up' | 'down' | 'stable'
  description: string
}

interface AudienceInsightsProps {
  audienceData?: any
}

export default function AudienceInsights({ audienceData }: AudienceInsightsProps) {
  const [activeView, setActiveView] = useState<'overview' | 'competitors' | 'trends' | 'opportunities'>('overview')
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const marketInsights: MarketInsight[] = [
    {
      title: 'Crescimento do Nicho',
      value: '+23.5%',
      trend: 'up',
      description: 'Seu nicho cresceu 23.5% nos últimos 6 meses'
    },
    {
      title: 'Engajamento Médio',
      value: '7.2%',
      trend: 'stable',
      description: 'Taxa de engajamento média do seu segmento'
    },
    {
      title: 'Melhor Horário',
      value: '19h-21h',
      trend: 'up',
      description: 'Horário de pico de atividade da sua audiência'
    },
    {
      title: 'Formato Trending',
      value: 'Reels',
      trend: 'up',
      description: 'Formato com maior crescimento no seu nicho'
    }
  ]

  const competitors: CompetitorData[] = [
    {
      name: '@fitness_guru_br',
      followers: 250000,
      engagement: 8.5,
      avgLikes: 12500,
      avgComments: 450,
      postFrequency: '2x por dia',
      topContent: ['Treinos HIIT', 'Receitas fit', 'Transformações'],
      strengths: ['Alto engajamento', 'Conteúdo consistente', 'Comunidade ativa'],
      weaknesses: ['Pouca variedade', 'Foco só em fitness']
    },
    {
      name: '@vida_saudavel_sp',
      followers: 180000,
      engagement: 6.8,
      avgLikes: 8900,
      avgComments: 320,
      postFrequency: '1x por dia',
      topContent: ['Lifestyle saudável', 'Dicas de bem-estar', 'Rotina matinal'],
      strengths: ['Conteúdo diversificado', 'Boa qualidade visual'],
      weaknesses: ['Engajamento baixo', 'Inconsistência']
    }
  ]

  const opportunities = [
    {
      title: 'Horário Descoberto',
      description: 'Seus concorrentes não postam entre 14h-16h. Oportunidade de dominar esse horário.',
      priority: 'high',
      impact: 'Alto'
    },
    {
      title: 'Formato Inexplorado',
      description: 'Poucos criadores usam carrosséis educativos no seu nicho.',
      priority: 'medium',
      impact: 'Médio'
    },
    {
      title: 'Público Subestimado',
      description: 'Homens 25-35 são pouco atendidos no nicho fitness feminino.',
      priority: 'high',
      impact: 'Alto'
    },
    {
      title: 'Colaborações',
      description: 'Oportunidade de parcerias com nutricionistas e psicólogos.',
      priority: 'medium',
      impact: 'Alto'
    }
  ]

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-4 h-4 text-green-600" />
      case 'down': return <TrendingUp className="w-4 h-4 text-red-600 rotate-180" />
      default: return <div className="w-4 h-4 bg-gray-400 rounded-full" />
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-700 border-red-200'
      case 'medium': return 'bg-yellow-100 text-yellow-700 border-yellow-200'
      case 'low': return 'bg-green-100 text-green-700 border-green-200'
      default: return 'bg-gray-100 text-gray-700 border-gray-200'
    }
  }

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`
    if (num >= 1000) return `${(num / 1000).toFixed(0)}K`
    return num.toString()
  }

  return (
    <div className="space-y-6">
      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 p-1 bg-white/60 backdrop-blur-sm rounded-lg border border-purple-100">
        {[
          { id: 'overview', label: 'Visão Geral', icon: BarChart3 },
          { id: 'competitors', label: 'Concorrentes', icon: Users },
          { id: 'trends', label: 'Tendências', icon: TrendingUp },
          { id: 'opportunities', label: 'Oportunidades', icon: Target }
        ].map((tab) => (
          <Button
            key={tab.id}
            variant={activeView === tab.id ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setActiveView(tab.id as any)}
            className={activeView === tab.id ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white' : ''}
          >
            <tab.icon className="w-4 h-4 mr-2" />
            {tab.label}
          </Button>
        ))}
      </div>

      {/* Overview */}
      {activeView === 'overview' && (
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {marketInsights.map((insight, index) => (
              <Card key={index} className="bg-white/90 backdrop-blur-sm border-purple-100">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-gray-900">{insight.title}</h4>
                    {getTrendIcon(insight.trend)}
                  </div>
                  <div className="text-2xl font-bold text-purple-600 mb-1">{insight.value}</div>
                  <p className="text-sm text-gray-600">{insight.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-white/90 backdrop-blur-sm border-purple-100">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-purple-600" />
                  Melhores Horários para Postar
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Segunda a Sexta</span>
                    <Badge variant="secondary">19h - 21h</Badge>
                  </div>
                  <Progress value={85} className="h-2" />
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Fins de Semana</span>
                    <Badge variant="secondary">14h - 17h</Badge>
                  </div>
                  <Progress value={72} className="h-2" />
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Stories</span>
                    <Badge variant="secondary">08h - 10h</Badge>
                  </div>
                  <Progress value={68} className="h-2" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/90 backdrop-blur-sm border-purple-100">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-pink-600" />
                  Tipos de Conteúdo Mais Engajados
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Vídeos Tutoriais</span>
                    <span className="text-sm font-semibold">9.2%</span>
                  </div>
                  <Progress value={92} className="h-2" />
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Carrosséis Educativos</span>
                    <span className="text-sm font-semibold">7.8%</span>
                  </div>
                  <Progress value={78} className="h-2" />
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Stories Interativos</span>
                    <span className="text-sm font-semibold">6.5%</span>
                  </div>
                  <Progress value={65} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* Competitors */}
      {activeView === 'competitors' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">Análise de Concorrentes</h3>
              <p className="text-gray-600">Principais competidores no seu nicho</p>
            </div>
            <Button 
              onClick={() => setIsAnalyzing(!isAnalyzing)}
              variant="outline"
              className="border-purple-200 text-purple-600 hover:bg-purple-50"
            >
              <Zap className="w-4 h-4 mr-2" />
              Atualizar Análise
            </Button>
          </div>

          <div className="grid gap-6">
            {competitors.map((competitor, index) => (
              <Card key={index} className="bg-white/90 backdrop-blur-sm border-purple-100">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-xl">{competitor.name}</CardTitle>
                      <CardDescription className="text-base">
                        {formatNumber(competitor.followers)} seguidores • {competitor.engagement}% engajamento
                      </CardDescription>
                    </div>
                    <Badge className="bg-purple-100 text-purple-700">
                      Top Competitor
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <Heart className="w-5 h-5 text-pink-600 mx-auto mb-1" />
                      <div className="font-semibold">{formatNumber(competitor.avgLikes)}</div>
                      <div className="text-xs text-gray-600">Likes médios</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <MessageCircle className="w-5 h-5 text-blue-600 mx-auto mb-1" />
                      <div className="font-semibold">{competitor.avgComments}</div>
                      <div className="text-xs text-gray-600">Comentários</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <Calendar className="w-5 h-5 text-green-600 mx-auto mb-1" />
                      <div className="font-semibold">{competitor.postFrequency}</div>
                      <div className="text-xs text-gray-600">Frequência</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <BarChart3 className="w-5 h-5 text-purple-600 mx-auto mb-1" />
                      <div className="font-semibold">{competitor.engagement}%</div>
                      <div className="text-xs text-gray-600">Engajamento</div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Conteúdo Principal</h4>
                      <div className="space-y-2">
                        {competitor.topContent.map((content, idx) => (
                          <Badge key={idx} variant="outline" className="block text-center text-xs">
                            {content}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-green-700 mb-3">Pontos Fortes</h4>
                      <div className="space-y-2">
                        {competitor.strengths.map((strength, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-sm">
                            <div className="w-2 h-2 bg-green-500 rounded-full" />
                            {strength}
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-red-700 mb-3">Pontos Fracos</h4>
                      <div className="space-y-2">
                        {competitor.weaknesses.map((weakness, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-sm">
                            <div className="w-2 h-2 bg-red-500 rounded-full" />
                            {weakness}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Trends */}
      {activeView === 'trends' && (
        <div className="space-y-6">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Tendências do Mercado</h3>
            <p className="text-gray-600">Acompanhe as principais tendências do seu nicho</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-gradient-to-r from-green-500 to-emerald-500 text-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Em Alta
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span>Vídeos de Transformação</span>
                    <Badge className="bg-white/20 text-white">+45%</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Receitas Fit Rápidas</span>
                    <Badge className="bg-white/20 text-white">+38%</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Treinos em Casa</span>
                    <Badge className="bg-white/20 text-white">+32%</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-red-500 to-pink-500 text-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 rotate-180" />
                  Em Queda
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span>Posts só com Texto</span>
                    <Badge className="bg-white/20 text-white">-25%</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Vídeos Longos</span>
                    <Badge className="bg-white/20 text-white">-18%</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Conteúdo Genérico</span>
                    <Badge className="bg-white/20 text-white">-15%</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-white/90 backdrop-blur-sm border-purple-100">
            <CardHeader>
              <CardTitle>Hashtags Trending</CardTitle>
              <CardDescription>Hashtags com maior crescimento no seu nicho</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {[
                  '#fitnessmotivation', '#vidasaudavel', '#treino', '#dieta', '#transformacao',
                  '#fitness', '#academia', '#saude', '#bemestar', '#lifestyle'
                ].map((tag, index) => (
                  <Badge key={index} variant="secondary" className="bg-purple-100 text-purple-700">
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Opportunities */}
      {activeView === 'opportunities' && (
        <div className="space-y-6">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Oportunidades de Crescimento</h3>
            <p className="text-gray-600">Lacunas no mercado que você pode explorar</p>
          </div>

          <div className="grid gap-6">
            {opportunities.map((opportunity, index) => (
              <Card key={index} className="bg-white/90 backdrop-blur-sm border-purple-100 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                        <Award className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-lg text-gray-900 mb-1">{opportunity.title}</h4>
                        <p className="text-gray-600">{opportunity.description}</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <Badge className={getPriorityColor(opportunity.priority)}>
                        {opportunity.priority === 'high' ? 'Alta Prioridade' : 
                         opportunity.priority === 'medium' ? 'Média Prioridade' : 'Baixa Prioridade'}
                      </Badge>
                      <span className="text-sm text-gray-500">Impacto: {opportunity.impact}</span>
                    </div>
                  </div>
                  <Button 
                    size="sm" 
                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                  >
                    Explorar Oportunidade
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <AlertCircle className="w-8 h-8" />
                <div>
                  <h4 className="font-semibold text-lg mb-1">Dica Estratégica</h4>
                  <p className="text-blue-100">
                    Foque nas oportunidades de alta prioridade primeiro. Elas têm maior potencial de impacto no seu crescimento.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}