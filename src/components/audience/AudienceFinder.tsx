"use client"

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  Search, 
  Filter, 
  TrendingUp, 
  Users, 
  MapPin, 
  Calendar,
  Eye,
  Heart,
  MessageCircle,
  Share2,
  Clock,
  Target
} from 'lucide-react'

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

interface AudienceFinderProps {
  onSegmentSelect: (segment: AudienceSegment) => void
}

export default function AudienceFinder({ onSegmentSelect }: AudienceFinderProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedNiche, setSelectedNiche] = useState('')
  const [selectedPlatform, setSelectedPlatform] = useState('')
  const [selectedAge, setSelectedAge] = useState('')
  const [isSearching, setIsSearching] = useState(false)
  const [segments, setSegments] = useState<AudienceSegment[]>([])

  const findAudience = async () => {
    setIsSearching(true)
    
    // Simular busca de segmentos de público
    const foundSegments: AudienceSegment[] = [
      {
        id: '1',
        name: 'Fitness Enthusiasts 25-35',
        description: 'Jovens profissionais interessados em fitness, vida saudável e bem-estar',
        size: 2500000,
        engagement: 8.5,
        growth: 15.2,
        demographics: {
          age: '25-35 anos',
          gender: '60% Mulheres, 40% Homens',
          location: 'São Paulo, Rio de Janeiro, Belo Horizonte'
        },
        interests: ['Fitness', 'Nutrição', 'Lifestyle', 'Wellness', 'Receitas Saudáveis'],
        platforms: ['Instagram', 'TikTok', 'YouTube'],
        bestTimes: ['06:00-08:00', '18:00-21:00'],
        contentPreferences: ['Vídeos de treino', 'Receitas', 'Transformações', 'Dicas rápidas']
      },
      {
        id: '2',
        name: 'Tech Early Adopters',
        description: 'Profissionais de tecnologia e entusiastas de inovação',
        size: 1800000,
        engagement: 9.2,
        growth: 22.8,
        demographics: {
          age: '28-40 anos',
          gender: '70% Homens, 30% Mulheres',
          location: 'São Paulo, Florianópolis, Porto Alegre'
        },
        interests: ['Tecnologia', 'Startups', 'IA', 'Programação', 'Gadgets'],
        platforms: ['LinkedIn', 'Twitter', 'YouTube'],
        bestTimes: ['07:00-09:00', '19:00-22:00'],
        contentPreferences: ['Tutoriais', 'Reviews', 'Análises', 'Novidades tech']
      },
      {
        id: '3',
        name: 'Lifestyle Millennials',
        description: 'Millennials interessados em lifestyle, viagens e experiências',
        size: 3200000,
        engagement: 7.8,
        growth: 12.5,
        demographics: {
          age: '28-38 anos',
          gender: '65% Mulheres, 35% Homens',
          location: 'Capitais e grandes centros urbanos'
        },
        interests: ['Viagens', 'Gastronomia', 'Decoração', 'Moda', 'Cultura'],
        platforms: ['Instagram', 'Pinterest', 'TikTok'],
        bestTimes: ['12:00-14:00', '20:00-22:00'],
        contentPreferences: ['Stories', 'Carrosséis', 'Reels', 'IGTV']
      },
      {
        id: '4',
        name: 'Business Professionals',
        description: 'Executivos e empreendedores focados em crescimento profissional',
        size: 1500000,
        engagement: 6.9,
        growth: 18.3,
        demographics: {
          age: '30-45 anos',
          gender: '55% Homens, 45% Mulheres',
          location: 'São Paulo, Rio de Janeiro, Brasília'
        },
        interests: ['Negócios', 'Liderança', 'Empreendedorismo', 'Investimentos', 'Networking'],
        platforms: ['LinkedIn', 'YouTube', 'Podcast'],
        bestTimes: ['07:00-09:00', '17:00-19:00'],
        contentPreferences: ['Artigos', 'Vídeos longos', 'Cases', 'Insights']
      }
    ]

    setTimeout(() => {
      setSegments(foundSegments)
      setIsSearching(false)
    }, 2000)
  }

  const getEngagementColor = (engagement: number) => {
    if (engagement >= 8) return 'text-green-600 bg-green-50'
    if (engagement >= 6) return 'text-yellow-600 bg-yellow-50'
    return 'text-red-600 bg-red-50'
  }

  const getGrowthColor = (growth: number) => {
    if (growth >= 15) return 'text-green-600'
    if (growth >= 10) return 'text-yellow-600'
    return 'text-red-600'
  }

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`
    }
    if (num >= 1000) {
      return `${(num / 1000).toFixed(0)}K`
    }
    return num.toString()
  }

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <Card className="bg-white/90 backdrop-blur-sm border-purple-100">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="w-5 h-5 text-purple-600" />
            Encontrar Público-Alvo
          </CardTitle>
          <CardDescription>
            Descubra segmentos de público ideais para o seu nicho
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Buscar por palavra-chave</label>
              <Input
                placeholder="Ex: fitness, tech, lifestyle..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-white/80"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Nicho</label>
              <Select value={selectedNiche} onValueChange={setSelectedNiche}>
                <SelectTrigger className="bg-white/80">
                  <SelectValue placeholder="Selecionar nicho" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="fitness">Fitness & Saúde</SelectItem>
                  <SelectItem value="tech">Tecnologia</SelectItem>
                  <SelectItem value="lifestyle">Lifestyle</SelectItem>
                  <SelectItem value="business">Negócios</SelectItem>
                  <SelectItem value="food">Gastronomia</SelectItem>
                  <SelectItem value="travel">Viagens</SelectItem>
                  <SelectItem value="fashion">Moda</SelectItem>
                  <SelectItem value="education">Educação</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Plataforma</label>
              <Select value={selectedPlatform} onValueChange={setSelectedPlatform}>
                <SelectTrigger className="bg-white/80">
                  <SelectValue placeholder="Plataforma" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="instagram">Instagram</SelectItem>
                  <SelectItem value="tiktok">TikTok</SelectItem>
                  <SelectItem value="youtube">YouTube</SelectItem>
                  <SelectItem value="linkedin">LinkedIn</SelectItem>
                  <SelectItem value="twitter">Twitter/X</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Faixa Etária</label>
              <Select value={selectedAge} onValueChange={setSelectedAge}>
                <SelectTrigger className="bg-white/80">
                  <SelectValue placeholder="Idade" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="18-24">18-24 anos</SelectItem>
                  <SelectItem value="25-34">25-34 anos</SelectItem>
                  <SelectItem value="35-44">35-44 anos</SelectItem>
                  <SelectItem value="45+">45+ anos</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button 
            onClick={findAudience}
            disabled={isSearching}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            size="lg"
          >
            {isSearching ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Buscando públicos...
              </>
            ) : (
              <>
                <Search className="w-4 h-4 mr-2" />
                Encontrar Públicos
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Results */}
      {segments.length > 0 && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">Públicos Encontrados</h3>
              <p className="text-gray-600">{segments.length} segmentos compatíveis com seu perfil</p>
            </div>
            <Badge variant="secondary" className="bg-green-100 text-green-700">
              {segments.length} resultados
            </Badge>
          </div>

          <div className="grid gap-6">
            {segments.map((segment) => (
              <Card key={segment.id} className="bg-white/90 backdrop-blur-sm border-purple-100 hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-xl mb-2">{segment.name}</CardTitle>
                      <CardDescription className="text-base">{segment.description}</CardDescription>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <Badge className={`${getEngagementColor(segment.engagement)} border`}>
                        {segment.engagement}% engajamento
                      </Badge>
                      <div className={`flex items-center gap-1 text-sm ${getGrowthColor(segment.growth)}`}>
                        <TrendingUp className="w-3 h-3" />
                        +{segment.growth}% crescimento
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <Users className="w-5 h-5 text-purple-600 mx-auto mb-1" />
                      <div className="font-semibold text-lg">{formatNumber(segment.size)}</div>
                      <div className="text-xs text-gray-600">Pessoas</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <Heart className="w-5 h-5 text-pink-600 mx-auto mb-1" />
                      <div className="font-semibold text-lg">{segment.engagement}%</div>
                      <div className="text-xs text-gray-600">Engajamento</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <TrendingUp className="w-5 h-5 text-green-600 mx-auto mb-1" />
                      <div className="font-semibold text-lg">+{segment.growth}%</div>
                      <div className="text-xs text-gray-600">Crescimento</div>
                    </div>
                  </div>

                  {/* Demographics */}
                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-900">Demografia</h4>
                    <div className="grid md:grid-cols-3 gap-3 text-sm">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-gray-500" />
                        <span>{segment.demographics.age}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-gray-500" />
                        <span>{segment.demographics.gender}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-gray-500" />
                        <span>{segment.demographics.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Interests */}
                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-900">Principais Interesses</h4>
                    <div className="flex flex-wrap gap-2">
                      {segment.interests.map((interest, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {interest}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Platforms */}
                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-900">Plataformas Ativas</h4>
                    <div className="flex flex-wrap gap-2">
                      {segment.platforms.map((platform, index) => (
                        <Badge key={index} variant="secondary" className="text-xs bg-purple-100 text-purple-700">
                          {platform}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Best Times */}
                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-900">Melhores Horários</h4>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="w-4 h-4 text-gray-500" />
                      <span>{segment.bestTimes.join(', ')}</span>
                    </div>
                  </div>

                  {/* Content Preferences */}
                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-900">Preferências de Conteúdo</h4>
                    <div className="flex flex-wrap gap-2">
                      {segment.contentPreferences.map((pref, index) => (
                        <Badge key={index} variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                          {pref}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4 border-t">
                    <Button 
                      onClick={() => onSegmentSelect(segment)}
                      className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                    >
                      <Target className="w-4 h-4 mr-2" />
                      Selecionar Este Público
                    </Button>
                    <Button variant="outline" size="sm">
                      <Eye className="w-4 h-4 mr-2" />
                      Ver Detalhes
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {segments.length === 0 && !isSearching && (
        <Card className="bg-white/90 backdrop-blur-sm border-purple-100">
          <CardContent className="p-12 text-center">
            <Search className="w-16 h-16 text-purple-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Encontre Seu Público Ideal</h3>
            <p className="text-gray-600 mb-6">
              Use os filtros acima para descobrir segmentos de público que combinam com seu nicho
            </p>
            <Button 
              onClick={findAudience}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            >
              Começar Busca
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}