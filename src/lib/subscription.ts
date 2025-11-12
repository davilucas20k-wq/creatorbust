// Sistema de assinatura e controle de acesso

export interface SubscriptionStatus {
  isActive: boolean
  isTrial: boolean
  trialEndsAt: Date | null
  subscriptionEndsAt: Date | null
  canAccessResults: boolean
}

export interface SubscriptionPlan {
  id: string
  name: string
  price: number
  currency: string
  interval: 'month' | 'year'
  features: string[]
}

// Plano mensal
export const MONTHLY_PLAN: SubscriptionPlan = {
  id: 'monthly_35_90',
  name: 'CreatorBoost Pro Mensal',
  price: 35.90,
  currency: 'BRL',
  interval: 'month',
  features: [
    'Análise completa de público',
    'Ideias virais ilimitadas',
    'Analytics avançado',
    'Estratégias personalizadas',
    'Suporte prioritário'
  ]
}

// Duração do teste grátis (7 dias)
const TRIAL_DURATION_DAYS = 7

// Chave do localStorage
const SUBSCRIPTION_KEY = 'creatorboost_subscription'

// Verifica se está no cliente
function isClient(): boolean {
  return typeof window !== 'undefined'
}

export function initializeSubscription(): SubscriptionStatus {
  if (!isClient()) {
    return {
      isActive: false,
      isTrial: false,
      trialEndsAt: null,
      subscriptionEndsAt: null,
      canAccessResults: false
    }
  }

  // Verifica se já existe uma assinatura no localStorage
  const stored = localStorage.getItem(SUBSCRIPTION_KEY)
  
  if (stored) {
    const data = JSON.parse(stored)
    return {
      isActive: data.isActive,
      isTrial: data.isTrial,
      trialEndsAt: data.trialEndsAt ? new Date(data.trialEndsAt) : null,
      subscriptionEndsAt: data.subscriptionEndsAt ? new Date(data.subscriptionEndsAt) : null,
      canAccessResults: data.canAccessResults
    }
  }
  
  // Primeira vez - inicia teste grátis
  const trialEndsAt = new Date()
  trialEndsAt.setDate(trialEndsAt.getDate() + TRIAL_DURATION_DAYS)
  
  const newSubscription: SubscriptionStatus = {
    isActive: true,
    isTrial: true,
    trialEndsAt,
    subscriptionEndsAt: null,
    canAccessResults: false // Teste grátis NÃO permite ver resultados
  }
  
  localStorage.setItem(SUBSCRIPTION_KEY, JSON.stringify(newSubscription))
  return newSubscription
}

export function getSubscriptionStatus(): SubscriptionStatus {
  if (!isClient()) {
    return {
      isActive: false,
      isTrial: false,
      trialEndsAt: null,
      subscriptionEndsAt: null,
      canAccessResults: false
    }
  }

  const stored = localStorage.getItem(SUBSCRIPTION_KEY)
  
  if (!stored) {
    return initializeSubscription()
  }
  
  const data = JSON.parse(stored)
  const now = new Date()
  
  // Verifica se o teste grátis expirou
  if (data.isTrial && data.trialEndsAt) {
    const trialEnd = new Date(data.trialEndsAt)
    if (now > trialEnd) {
      data.isActive = false
      data.isTrial = false
      data.canAccessResults = false
      localStorage.setItem(SUBSCRIPTION_KEY, JSON.stringify(data))
    }
  }
  
  // Verifica se a assinatura paga expirou
  if (!data.isTrial && data.subscriptionEndsAt) {
    const subEnd = new Date(data.subscriptionEndsAt)
    if (now > subEnd) {
      data.isActive = false
      data.canAccessResults = false
      localStorage.setItem(SUBSCRIPTION_KEY, JSON.stringify(data))
    }
  }
  
  return {
    isActive: data.isActive,
    isTrial: data.isTrial,
    trialEndsAt: data.trialEndsAt ? new Date(data.trialEndsAt) : null,
    subscriptionEndsAt: data.subscriptionEndsAt ? new Date(data.subscriptionEndsAt) : null,
    canAccessResults: data.canAccessResults
  }
}

export function activateSubscription(): void {
  if (!isClient()) return

  const subscriptionEndsAt = new Date()
  subscriptionEndsAt.setMonth(subscriptionEndsAt.getMonth() + 1)
  
  const subscription: SubscriptionStatus = {
    isActive: true,
    isTrial: false,
    trialEndsAt: null,
    subscriptionEndsAt,
    canAccessResults: true // Assinatura paga permite ver resultados
  }
  
  localStorage.setItem(SUBSCRIPTION_KEY, JSON.stringify(subscription))
}

export function cancelSubscription(): void {
  if (!isClient()) return

  const subscription: SubscriptionStatus = {
    isActive: false,
    isTrial: false,
    trialEndsAt: null,
    subscriptionEndsAt: null,
    canAccessResults: false
  }
  
  localStorage.setItem(SUBSCRIPTION_KEY, JSON.stringify(subscription))
}

export function getRemainingTrialDays(): number {
  if (!isClient()) return 0

  const status = getSubscriptionStatus()
  
  if (!status.isTrial || !status.trialEndsAt) {
    return 0
  }
  
  const now = new Date()
  const diff = status.trialEndsAt.getTime() - now.getTime()
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24))
  
  return Math.max(0, days)
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(price)
}
