"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Users, Target, MapPin, Calendar, Zap, TrendingUp, Heart, MessageCircle, Share2 } from 'lucide-react'

interface AudienceData {
  niche: string
  targetAge: string
  interests: string
  platform: string
  location: string
  goals: string
  contentStyle: string
}

interface AudienceInsight {
  title: string
  description: string
  score: number
  category: 'demographics' | 'interests' | 'behavior' | 'engagement'
}

interface AudienceAnalyzerProps {
  onAudienceAnalyzed: (insights: AudienceInsight[]) => void
}

export default function AudienceAnalyzer({ onAudienceAnalyzed }: AudienceAnalyzerProps) {
  const [audienceData, setAudienceData] = useState<AudienceData>({
    niche: '',
    targetAge: '',
    interests: '',
    platform: '',
    location: '',
    goals: '',
    contentStyle: ''
  })
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [currentStep, setCurrentStep] = useState(1)
  const [insights, setInsights] = useState<AudienceInsight[]>([])

  const analyzeAudience = async () => {
    setIsAnalyzing(true)
    
    // Simular análise avançada do público
    const generatedInsights: AudienceInsight[] = [
      {
        title: 'Horário de Maior Atividade',
        description: 'Seu público está mais ativo entre 18h-21h nos dias úteis e 14h-17h nos fins de semana',
        score: 92,
        category: 'behavior'
      },
      {
        title: 'Preferência de Conteúdo',
        description: 'Conteúdo visual (vídeos curtos e carrosséis) geram 3x mais engajamento que posts de texto',
        score: 88,
        category: 'engagement'
      },
      {
        title: 'Demografia Principal',
        description: `Seu público ideal tem entre ${audienceData.targetAge} anos, principalmente ${audienceData.location || 'Brasil'}`,
        score: 85,
        category: 'demographics'
      },
      {
        title: 'Interesses Correlacionados',
        description: 'Além do seu nicho, seu público se interessa por lifestyle, tecnologia e desenvolvimento pessoal',
        score: 79,
        category: 'interests'
      },
      {
        title: 'Padrão de Engajamento',
        description: 'Posts com perguntas diretas aumentam comentários em 150%. Use call-to-actions claros',
        score: 94,
        category: 'engagement'
      }
    ]

    setTimeout(() => {
      setInsights(generatedInsights)
      onAudienceAnalyzed(generatedInsights)
      setIsAnalyzing(false)
    }, 3000)
  }

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600 bg-green-50 border-green-200'
    if (score >= 80) return 'text-blue-600 bg-blue-50 border-blue-200'
    if (score >= 70) return 'text-yellow-600 bg-yellow-50 border-yellow-200'
    return 'text-red-600 bg-red-50 border-red-200'
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'demographics': return <Users className="w-4 h-4" />
      case 'interests': return <Heart className="w-4 h-4" />
      case 'behavior': return <TrendingUp className="w-4 h-4" />
      case 'engagement': return <MessageCircle className="w-4 h-4" />
      default: return <Target className="w-4 h-4" />
    }
  }

  const nextStep = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1)
  }

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1)
  }

  const isStepComplete = (step: number) => {
    switch (step) {
      case 1: return audienceData.niche && audienceData.platform && audienceData.targetAge
      case 2: return audienceData.interests && audienceData.location
      case 3: return audienceData.goals && audienceData.contentStyle
      default: return false
    }
  }

  return (
    <div className="space-y-6">
      {/* Progress Indicator */}
      <div className="flex items-center justify-center space-x-4 mb-8">
        {[1, 2, 3].map((step) => (
          <div key={step} className="flex items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-colors ${
              step <= currentStep 
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white' 
                : 'bg-gray-200 text-gray-500'
            }`}>
              {step}
            </div>
            {step < 3 && (
              <div className={`w-16 h-1 mx-2 transition-colors ${
                step < currentStep ? 'bg-gradient-to-r from-purple-500 to-pink-500' : 'bg-gray-200'
              }`} />
            )}
          </div>
        ))}
      </div>

      {/* Step 1: Básico */}
      {currentStep === 1 && (
        <Card className="bg-white/90 backdrop-blur-sm border-purple-100">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-purple-600" />
              Informações Básicas
            </CardTitle>
            <CardDescription>
              Vamos começar com o essencial sobre seu público-alvo
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="niche">Nicho/Área de Atuação *</Label>
                <Input
                  id="niche"
                  placeholder="Ex: Fitness, Culinária, Tech, Moda..."
                  value={audienceData.niche}
                  onChange={(e) => setAudienceData({...audienceData, niche: e.target.value})}
                  className="bg-white/80"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="platform">Plataforma Principal *</Label>
                <Select value={audienceData.platform} onValueChange={(value) => setAudienceData({...audienceData, platform: value})}>
                  <SelectTrigger className="bg-white/80">
                    <SelectValue placeholder="Escolha a plataforma" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="instagram">Instagram</SelectItem>
                    <SelectItem value="tiktok">TikTok</SelectItem>
                    <SelectItem value="youtube">YouTube</SelectItem>
                    <SelectItem value="linkedin">LinkedIn</SelectItem>
                    <SelectItem value="twitter">Twitter/X</SelectItem>
                    <SelectItem value="facebook">Facebook</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="age">Faixa Etária do Público *</Label>
              <Select value={audienceData.targetAge} onValueChange={(value) => setAudienceData({...audienceData, targetAge: value})}>
                <SelectTrigger className="bg-white/80">
                  <SelectValue placeholder="Selecione a faixa etária" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="13-17">13-17 anos (Gen Z jovem)</SelectItem>
                  <SelectItem value="18-24">18-24 anos (Gen Z)</SelectItem>
                  <SelectItem value="25-34">25-34 anos (Millennials)</SelectItem>
                  <SelectItem value="35-44">35-44 anos (Gen X jovem)</SelectItem>
                  <SelectItem value="45+">45+ anos (Gen X+)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex justify-end">
              <Button 
                onClick={nextStep}
                disabled={!isStepComplete(1)}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
              >
                Próximo Passo
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 2: Detalhado */}
      {currentStep === 2 && (
        <Card className="bg-white/90 backdrop-blur-sm border-purple-100">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5 text-purple-600" />
              Perfil Detalhado
            </CardTitle>
            <CardDescription>
              Agora vamos detalhar o perfil e localização do seu público
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="interests">Interesses e Comportamentos *</Label>
              <Textarea
                id="interests"
                placeholder="Descreva os interesses, hobbies e comportamentos do seu público ideal..."
                value={audienceData.interests}
                onChange={(e) => setAudienceData({...audienceData, interests: e.target.value})}
                className="bg-white/80 min-h-[120px]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Localização Principal *</Label>
              <Select value={audienceData.location} onValueChange={(value) => setAudienceData({...audienceData, location: value})}>
                <SelectTrigger className="bg-white/80">
                  <SelectValue placeholder="Onde está seu público?" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="brasil">Brasil</SelectItem>
                  <SelectItem value="sao-paulo">São Paulo</SelectItem>
                  <SelectItem value="rio-janeiro">Rio de Janeiro</SelectItem>
                  <SelectItem value="minas-gerais">Minas Gerais</SelectItem>
                  <SelectItem value="internacional">Internacional</SelectItem>
                  <SelectItem value="america-latina">América Latina</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex justify-between">
              <Button variant="outline" onClick={prevStep}>
                Voltar
              </Button>
              <Button 
                onClick={nextStep}
                disabled={!isStepComplete(2)}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
              >
                Próximo Passo
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 3: Objetivos */}
      {currentStep === 3 && (
        <Card className="bg-white/90 backdrop-blur-sm border-purple-100">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-purple-600" />
              Objetivos e Estilo
            </CardTitle>
            <CardDescription>
              Por último, defina seus objetivos e estilo de conteúdo
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="goals">Principais Objetivos *</Label>
              <Select value={audienceData.goals} onValueChange={(value) => setAudienceData({...audienceData, goals: value})}>
                <SelectTrigger className="bg-white/80">
                  <SelectValue placeholder="Qual seu principal objetivo?" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="aumentar-seguidores">Aumentar Seguidores</SelectItem>
                  <SelectItem value="gerar-vendas">Gerar Vendas</SelectItem>
                  <SelectItem value="construir-autoridade">Construir Autoridade</SelectItem>
                  <SelectItem value="educar-audiencia">Educar Audiência</SelectItem>
                  <SelectItem value="entretenimento">Entretenimento</SelectItem>
                  <SelectItem value="networking">Networking</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="contentStyle">Estilo de Conteúdo *</Label>
              <Select value={audienceData.contentStyle} onValueChange={(value) => setAudienceData({...audienceData, contentStyle: value})}>
                <SelectTrigger className="bg-white/80">
                  <SelectValue placeholder="Como você prefere se comunicar?" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="educativo">Educativo/Tutorial</SelectItem>
                  <SelectItem value="inspiracional">Inspiracional/Motivacional</SelectItem>
                  <SelectItem value="divertido">Divertido/Descontraído</SelectItem>
                  <SelectItem value="profissional">Profissional/Formal</SelectItem>
                  <SelectItem value="pessoal">Pessoal/Íntimo</SelectItem>
                  <SelectItem value="misto">Misto</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex justify-between">
              <Button variant="outline" onClick={prevStep}>
                Voltar
              </Button>
              <Button 
                onClick={analyzeAudience}
                disabled={!isStepComplete(3) || isAnalyzing}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                size="lg"
              >
                {isAnalyzing ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Analisando Público...
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4 mr-2" />
                    Analisar Público
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Insights Results */}
      {insights.length > 0 && (
        <div className="space-y-6">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Análise Completa do Seu Público</h3>
            <p className="text-gray-600">Insights personalizados baseados no seu perfil</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {insights.map((insight, index) => (
              <Card key={index} className="bg-white/90 backdrop-blur-sm border-purple-100 hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      {getCategoryIcon(insight.category)}
                      <CardTitle className="text-lg">{insight.title}</CardTitle>
                    </div>
                    <Badge className={`${getScoreColor(insight.score)} border`}>
                      {insight.score}%
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{insight.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="bg-gradient-to-r from-green-500 to-emerald-500 text-white">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <Share2 className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-lg mb-1">Análise Concluída!</h4>
                  <p className="text-green-100">
                    Agora você pode gerar ideias de conteúdo personalizadas baseadas nesta análise
                  </p>
                </div>
                <Button variant="secondary" className="bg-white text-green-600 hover:bg-gray-100">
                  Gerar Ideias
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}