"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { 
  Rocket, ArrowRight, ArrowLeft, CheckCircle,
  Sparkles, Target, Users, TrendingUp, Zap
} from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

interface Question {
  id: number
  question: string
  options: string[]
}

const questions: Question[] = [
  {
    id: 1,
    question: 'Qual é o seu principal objetivo como criador de conteúdo?',
    options: [
      'Aumentar número de seguidores',
      'Melhorar engajamento',
      'Monetizar meu conteúdo',
      'Construir autoridade no meu nicho'
    ]
  },
  {
    id: 2,
    question: 'Em qual plataforma você quer focar?',
    options: [
      'Instagram',
      'TikTok',
      'YouTube',
      'Múltiplas plataformas'
    ]
  },
  {
    id: 3,
    question: 'Qual é o seu nicho de conteúdo?',
    options: [
      'Lifestyle e Moda',
      'Fitness e Saúde',
      'Tecnologia',
      'Educação e Negócios',
      'Entretenimento',
      'Outro'
    ]
  },
  {
    id: 4,
    question: 'Quantos seguidores você tem atualmente?',
    options: [
      'Menos de 1K',
      '1K - 10K',
      '10K - 50K',
      '50K - 100K',
      'Mais de 100K'
    ]
  },
  {
    id: 5,
    question: 'Com que frequência você posta conteúdo?',
    options: [
      'Diariamente',
      '3-5 vezes por semana',
      '1-2 vezes por semana',
      'Irregularmente'
    ]
  },
  {
    id: 6,
    question: 'Qual é o seu maior desafio atual?',
    options: [
      'Falta de ideias de conteúdo',
      'Baixo engajamento',
      'Não sei quando postar',
      'Não entendo meu público',
      'Falta de tempo para criar'
    ]
  }
]

export default function QuizPage() {
  const router = useRouter()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [showResults, setShowResults] = useState(false)

  const progress = ((currentQuestion + 1) / questions.length) * 100

  const handleAnswer = (answer: string) => {
    setAnswers({ ...answers, [questions[currentQuestion].id]: answer })
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setShowResults(true)
    }
  }

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const isAnswered = answers[questions[currentQuestion].id] !== undefined

  if (showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
        <Card className="max-w-2xl w-full bg-white/90 backdrop-blur-sm border-purple-200 shadow-2xl">
          <CardContent className="p-8 md:p-12 text-center">
            <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-white" />
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Teste Concluído!
            </h2>
            
            <p className="text-lg text-gray-600 mb-8">
              Analisamos suas respostas e identificamos oportunidades incríveis para seu crescimento
            </p>

            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 mb-8 border-2 border-purple-200">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-purple-600" />
                <p className="font-semibold text-gray-900">Seus Resultados Personalizados:</p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-4 text-center">
                <div className="bg-white rounded-xl p-4 border border-purple-100">
                  <Target className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-gray-900">87%</p>
                  <p className="text-sm text-gray-600">Potencial de Crescimento</p>
                </div>
                
                <div className="bg-white rounded-xl p-4 border border-purple-100">
                  <Users className="w-8 h-8 text-purple-500 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-gray-900">12</p>
                  <p className="text-sm text-gray-600">Nichos Identificados</p>
                </div>
                
                <div className="bg-white rounded-xl p-4 border border-purple-100">
                  <TrendingUp className="w-8 h-8 text-green-500 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-gray-900">+250%</p>
                  <p className="text-sm text-gray-600">Crescimento Previsto</p>
                </div>
              </div>
            </div>

            <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-6 mb-8">
              <div className="flex items-start gap-3">
                <Zap className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-1" />
                <div className="text-left">
                  <p className="font-semibold text-gray-900 mb-2">
                    🔒 Para ver sua análise completa e estratégias personalizadas
                  </p>
                  <p className="text-sm text-gray-600">
                    Assine o plano Premium por apenas <span className="font-bold text-purple-600">R$ 35,90/mês</span> e tenha acesso a:
                  </p>
                  <ul className="text-sm text-gray-600 mt-2 space-y-1">
                    <li>✓ Análise detalhada do seu perfil</li>
                    <li>✓ Ideias virais personalizadas</li>
                    <li>✓ Estratégias profissionais exclusivas</li>
                    <li>✓ Analytics em tempo real</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={() => router.push('/app')}
                size="lg"
                className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
              >
                <Sparkles className="w-5 h-5 mr-2" />
                Ver Resultados Completos
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              
              <Link href="/" className="flex-1">
                <Button 
                  variant="outline"
                  size="lg"
                  className="w-full border-purple-300 text-purple-600 hover:bg-purple-50"
                >
                  Voltar ao Início
                </Button>
              </Link>
            </div>

            <p className="text-xs text-gray-500 mt-6">
              7 dias de teste grátis • Cancele quando quiser • Sem taxas ocultas
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md border-b border-purple-100 sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
                <Rocket className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  CreatorBoost Pro
                </h1>
                <p className="text-xs md:text-sm text-gray-600 font-medium">Teste de Perfil</p>
              </div>
            </Link>
            <Badge className="bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 border-purple-200">
              <Sparkles className="w-3 h-3 mr-1" />
              Teste Grátis
            </Badge>
          </div>
        </div>
      </header>

      {/* Quiz Content */}
      <div className="container mx-auto px-4 py-8 md:py-16">
        <div className="max-w-3xl mx-auto">
          {/* Progress */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">
                Pergunta {currentQuestion + 1} de {questions.length}
              </span>
              <span className="text-sm font-medium text-purple-600">
                {Math.round(progress)}% completo
              </span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Question Card */}
          <Card className="bg-white/90 backdrop-blur-sm border-purple-200 shadow-xl mb-6">
            <CardHeader>
              <CardTitle className="text-2xl md:text-3xl text-gray-900">
                {questions[currentQuestion].question}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {questions[currentQuestion].options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAnswer(option)}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                    answers[questions[currentQuestion].id] === option
                      ? 'border-purple-500 bg-purple-50 shadow-md'
                      : 'border-gray-200 hover:border-purple-300 hover:bg-purple-50/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      answers[questions[currentQuestion].id] === option
                        ? 'border-purple-500 bg-purple-500'
                        : 'border-gray-300'
                    }`}>
                      {answers[questions[currentQuestion].id] === option && (
                        <CheckCircle className="w-4 h-4 text-white" />
                      )}
                    </div>
                    <span className="text-gray-900 font-medium">{option}</span>
                  </div>
                </button>
              ))}
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex gap-4">
            {currentQuestion > 0 && (
              <Button
                onClick={handleBack}
                variant="outline"
                size="lg"
                className="border-purple-300 text-purple-600 hover:bg-purple-50"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Voltar
              </Button>
            )}
            
            <Button
              onClick={handleNext}
              disabled={!isAnswered}
              size="lg"
              className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {currentQuestion === questions.length - 1 ? 'Ver Resultados' : 'Próxima'}
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>

          {/* Info */}
          <p className="text-center text-sm text-gray-500 mt-6">
            Suas respostas nos ajudam a criar uma análise personalizada para você
          </p>
        </div>
      </div>
    </div>
  )
}
