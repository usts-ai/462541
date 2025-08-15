export interface Campaign {
  id: string;
  name: string;
  sentDate: string;
  openRate: number;
  clickRate: number;
  conversionRate: number;
  revenue: number;
}

export interface Flow {
  id: string;
  name: string;
  type: string;
  status: 'active' | 'draft' | 'paused';
  performance: {
    sent: number;
    openRate: number;
    clickRate: number;
    conversionRate: number;
    revenue: number;
  };
}

export interface Segment {
  id: string;
  name: string;
  count: number;
  criteria: string[];
  lastUpdated: string;
}

export interface PerformanceMetric {
  date: string;
  openRate: number;
  clickRate: number;
  revenue: number;
}

// Mock des données pour les campagnes
export const recentCampaigns: Campaign[] = [
  {
    id: 'c1',
    name: 'Nouvelle Collection Été',
    sentDate: '12 août 2025',
    openRate: 32.4,
    clickRate: 5.8,
    conversionRate: 2.1,
    revenue: 3450,
  },
  {
    id: 'c2',
    name: 'Offre Flash - 24h Seulement',
    sentDate: '5 août 2025',
    openRate: 41.7,
    clickRate: 8.9,
    conversionRate: 3.6,
    revenue: 5720,
  },
  {
    id: 'c3',
    name: 'Produits Best-sellers',
    sentDate: '28 juillet 2025',
    openRate: 29.5,
    clickRate: 4.2,
    conversionRate: 1.8,
    revenue: 2950,
  },
];

// Mock des données pour les flows automatisés
export const automatedFlows: Flow[] = [
  {
    id: 'f1',
    name: 'Email de Bienvenue',
    type: 'Onboarding',
    status: 'active',
    performance: {
      sent: 458,
      openRate: 65.3,
      clickRate: 24.7,
      conversionRate: 12.8,
      revenue: 8950,
    },
  },
  {
    id: 'f2',
    name: 'Abandon de Panier',
    type: 'Recovery',
    status: 'active',
    performance: {
      sent: 732,
      openRate: 45.8,
      clickRate: 18.2,
      conversionRate: 8.5,
      revenue: 12480,
    },
  },
  {
    id: 'f3',
    name: 'Réactivation Clients',
    type: 'Re-engagement',
    status: 'paused',
    performance: {
      sent: 1250,
      openRate: 28.4,
      clickRate: 6.9,
      conversionRate: 2.4,
      revenue: 4560,
    },
  },
  {
    id: 'f4',
    name: 'Post-achat',
    type: 'Nurture',
    status: 'active',
    performance: {
      sent: 895,
      openRate: 54.2,
      clickRate: 12.6,
      conversionRate: 5.8,
      revenue: 7820,
    },
  },
];

// Mock des données pour les segments
export const customerSegments: Segment[] = [
  {
    id: 's1',
    name: 'Clients Premium',
    count: 845,
    criteria: ['Dépense > 500€', 'Achats répétés > 3'],
    lastUpdated: '14 août 2025',
  },
  {
    id: 's2',
    name: 'Premiers acheteurs',
    count: 1268,
    criteria: ['Premier achat dans les 30 jours'],
    lastUpdated: '13 août 2025',
  },
  {
    id: 's3',
    name: 'Clients Inactifs',
    count: 2357,
    criteria: ['Sans achat > 60 jours', 'A ouvert un email récemment'],
    lastUpdated: '10 août 2025',
  },
];

// Mock des données pour les graphiques de performance
export const monthlyPerformance: PerformanceMetric[] = [
  { date: 'Jan', openRate: 28.4, clickRate: 4.2, revenue: 12500 },
  { date: 'Fév', openRate: 29.1, clickRate: 4.5, revenue: 13200 },
  { date: 'Mar', openRate: 30.5, clickRate: 4.8, revenue: 14800 },
  { date: 'Avr', openRate: 32.7, clickRate: 5.3, revenue: 16500 },
  { date: 'Mai', openRate: 31.9, clickRate: 5.1, revenue: 15900 },
  { date: 'Jun', openRate: 33.4, clickRate: 5.8, revenue: 18200 },
  { date: 'Jul', openRate: 34.8, clickRate: 6.2, revenue: 19800 },
  { date: 'Aoû', openRate: 36.5, clickRate: 6.9, revenue: 22500 },
];

// KPIs pour le dashboard
export const kpiData = {
  totalSubscribers: 24750,
  activeFlows: 7,
  monthlyRevenue: 42800,
  averageOpenRate: 35.7,
  growthRate: 8.3,
};

// Données de projection pour les 3 prochains mois
export const revenueProjection = [
  { month: 'Septembre', predicted: 46500 },
  { month: 'Octobre', predicted: 52300 },
  { month: 'Novembre', predicted: 58700 },
];

// Recommandations d'optimisation
export const optimizationTips = [
  {
    id: 'tip1',
    title: 'Segmentation avancée',
    description: 'Créer un segment spécifique pour les clients ayant consulté la nouvelle collection sans acheter',
    impact: 'Fort',
    difficulty: 'Moyenne',
  },
  {
    id: 'tip2',
    title: 'Personnalisation des objets',
    description: 'Tester des variantes d'objets d'emails avec le prénom du client en A/B testing',
    impact: 'Moyen',
    difficulty: 'Faible',
  },
  {
    id: 'tip3',
    title: 'Optimisation du flow Abandon de Panier',
    description: 'Ajouter un second email de relance avec une offre spéciale après 48h',
    impact: 'Très fort',
    difficulty: 'Faible',
  },
];
