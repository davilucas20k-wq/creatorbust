"use client"

import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Rocket, Star, Zap, TrendingUp, Users, 
  CheckCircle, Sparkles, Target, BarChart3,
  Trophy, ArrowRight, Play
} from 'lucide-react'
import Link from 'next/link'

export default function LandingPage() {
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
                <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  CreatorBoost Pro
                </h1>
                <p className="text-xs md:text-sm text-gray-600 font-medium">Transforme sua paixão em sucesso</p>
              </div>
            </div>
            <Link href="/quiz">
              <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white">
                <Play className="w-4 h-4 mr-2" />
                Fazer Teste Grátis
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 rounded-3xl blur-3xl"></div>
            <div className="relative">
              <Badge className="bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 border-purple-200 mb-6">
                <Sparkles className="w-3 h-3 mr-1" />
                Plataforma #1 para Criadores de Conteúdo
              </Badge>
              
              <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
                Descubra seu potencial
                <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent block mt-2">
                  como criador digital
                </span>
              </h2>
              
              <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
                Análise completa do seu público, ideias virais personalizadas e estratégias profissionais para crescer nas redes sociais
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                <Link href="/quiz" className="w-full sm:w-auto">
                  <Button 
                    size="lg" 
                    className="w-full sm:w-auto bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white text-lg px-8 py-6 shadow-xl hover:shadow-2xl transition-all"
                  >
                    <Play className="w-5 h-5 mr-2" />
                    Começar Teste Grátis
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <p className="text-sm text-gray-500">
                  Sem cartão de crédito • Resultados em 2 minutos
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8 text-sm md:text-base">
                <div className="flex items-center gap-2 text-gray-600">
                  <Star className="w-5 h-5 text-yellow-500" />
                  <span className="font-semibold">4.9/5</span> • 12K avaliações
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Users className="w-5 h-5 text-purple-500" />
                  <span className="font-semibold">2.4M+</span> criadores
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <TrendingUp className="w-5 h-5 text-green-500" />
                  <span className="font-semibold">95%</span> crescimento médio
                </div>
              </div>
            </div>
          </div>

          {/* Preview da Plataforma */}
          <div className="relative mt-16">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-3xl blur-2xl"></div>
            <Card className="relative bg-white/90 backdrop-blur-sm border-purple-200 shadow-2xl overflow-hidden">
              <CardContent className="p-0">
                <img 
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=600&fit=crop" 
                  alt="Dashboard Preview"
                  className="w-full h-auto"
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefícios */}
      <section className="container mx-auto px-4 py-16 md:py-24 bg-white/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Por que escolher o CreatorBoost Pro?
            </h3>
            <p className="text-lg text-gray-600">
              Tudo que você precisa para crescer como criador de conteúdo
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200 shadow-lg hover:shadow-xl transition-all">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mb-4">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Análise de Público</h4>
                <p className="text-gray-600">
                  Descubra quem é seu público ideal, seus interesses e comportamentos para criar conteúdo certeiro
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200 shadow-lg hover:shadow-xl transition-all">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Ideias Virais</h4>
                <p className="text-gray-600">
                  Receba ideias de conteúdo personalizadas com exemplos reais de sucesso para inspirar suas criações
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200 shadow-lg hover:shadow-xl transition-all">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center mb-4">
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Analytics Avançado</h4>
                <p className="text-gray-600">
                  Acompanhe seu crescimento com métricas detalhadas e insights acionáveis em tempo real
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-orange-50 to-red-50 border-orange-200 shadow-lg hover:shadow-xl transition-all">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center mb-4">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Estratégias Profissionais</h4>
                <p className="text-gray-600">
                  Acesse táticas comprovadas usadas por criadores de sucesso para acelerar seu crescimento
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-pink-50 to-rose-50 border-pink-200 shadow-lg hover:shadow-xl transition-all">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-pink-500 rounded-xl flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Segmentação Inteligente</h4>
                <p className="text-gray-600">
                  Encontre nichos específicos e públicos altamente engajados para maximizar seus resultados
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-200 shadow-lg hover:shadow-xl transition-all">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-indigo-500 rounded-xl flex items-center justify-center mb-4">
                  <Trophy className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Suporte Premium</h4>
                <p className="text-gray-600">
                  Conte com nossa equipe especializada para tirar dúvidas e otimizar sua estratégia
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Planos e Preços */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Comece com teste grátis
            </h3>
            <p className="text-lg text-gray-600">
              Experimente todas as funcionalidades por 7 dias, sem compromisso
            </p>
          </div>

          <Card className="bg-gradient-to-br from-purple-500 to-pink-500 border-0 shadow-2xl">
            <CardContent className="p-8 md:p-12 text-white">
              <div className="text-center mb-8">
                <Badge className="bg-white/20 text-white border-white/30 mb-4">
                  <Sparkles className="w-3 h-3 mr-1" />
                  Plano Premium
                </Badge>
                <div className="flex items-baseline justify-center gap-2 mb-4">
                  <span className="text-5xl md:text-6xl font-bold">R$ 35,90</span>
                  <span className="text-xl text-purple-100">/mês</span>
                </div>
                <p className="text-purple-100 text-lg">
                  7 dias de teste grátis • Cancele quando quiser
                </p>
              </div>

              <div className="space-y-4 mb-8">
                {[
                  'Análise completa de público e segmentação',
                  'Ideias virais personalizadas ilimitadas',
                  'Analytics avançado em tempo real',
                  'Estratégias profissionais exclusivas',
                  'Suporte prioritário via chat',
                  'Atualizações e novos recursos inclusos'
                ].map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-white flex-shrink-0" />
                    <span className="text-white">{feature}</span>
                  </div>
                ))}
              </div>

              <Link href="/quiz" className="block">
                <Button 
                  size="lg" 
                  className="w-full bg-white text-purple-600 hover:bg-purple-50 text-lg py-6 shadow-xl"
                >
                  <Play className="w-5 h-5 mr-2" />
                  Começar Teste Grátis Agora
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>

              <p className="text-center text-purple-100 text-sm mt-4">
                Após o teste, apenas R$ 35,90/mês • Sem taxas ocultas
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Depoimentos */}
      <section className="container mx-auto px-4 py-16 md:py-24 bg-white/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              O que nossos criadores dizem
            </h3>
            <p className="text-lg text-gray-600">
              Histórias reais de crescimento e sucesso
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: 'Ana Silva',
                role: 'Criadora de Lifestyle',
                followers: '150K',
                text: 'Em 3 meses, dobrei meus seguidores usando as estratégias da plataforma. As ideias virais são incríveis!',
                avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
              },
              {
                name: 'Carlos Mendes',
                role: 'Creator Tech',
                followers: '280K',
                text: 'O analytics me ajudou a entender meu público de verdade. Agora sei exatamente o que postar e quando.',
                avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
              },
              {
                name: 'Juliana Costa',
                role: 'Influencer Fitness',
                followers: '420K',
                text: 'Melhor investimento que fiz! A plataforma é completa e me economiza horas de planejamento todo dia.',
                avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop'
              }
            ].map((testimonial, idx) => (
              <Card key={idx} className="bg-white border-purple-100 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4 italic">"{testimonial.text}"</p>
                  <div className="flex items-center gap-3">
                    <img 
                      src={testimonial.avatar} 
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-semibold text-gray-900">{testimonial.name}</p>
                      <p className="text-sm text-gray-600">{testimonial.role} • {testimonial.followers} seguidores</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 border-0 shadow-2xl">
            <CardContent className="p-8 md:p-12 text-center text-white">
              <Rocket className="w-16 h-16 mx-auto mb-6 opacity-90" />
              <h3 className="text-3xl md:text-4xl font-bold mb-4">
                Pronto para decolar sua carreira?
              </h3>
              <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
                Junte-se a milhares de criadores que já transformaram sua paixão em sucesso
              </p>
              <Link href="/quiz">
                <Button 
                  size="lg" 
                  className="bg-white text-purple-600 hover:bg-purple-50 text-lg px-8 py-6 shadow-xl"
                >
                  <Play className="w-5 h-5 mr-2" />
                  Fazer Teste Grátis Agora
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <p className="text-purple-100 text-sm mt-4">
                Sem cartão de crédito • Teste por 7 dias grátis
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <Rocket className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold">CreatorBoost Pro</span>
            </div>
            <p className="text-gray-400 mb-6">
              Transformando criadores em referências digitais desde 2024
            </p>
            <div className="flex items-center justify-center gap-6 text-sm text-gray-400">
              <span>© 2024 CreatorBoost Pro</span>
              <span>•</span>
              <span>Todos os direitos reservados</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
