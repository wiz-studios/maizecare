import type {
  ChatMessage,
  ChatThread,
  DashboardMetric,
  DiseaseGuide,
  FarmTask,
  FarmTransaction,
  MachineryListing,
  MachineryRequest,
  ProduceListing,
  UserRole,
} from '../types'

export const roleLabels: Record<UserRole, string> = {
  FARMER: 'Farmer',
  CUSTOMER: 'Customer',
  ADMIN: 'Admin',
}

export const counties = ['Kericho', 'Nakuru', 'Uasin Gishu', 'Narok', 'Bungoma', 'Trans Nzoia']

export const diseaseGuides: DiseaseGuide[] = [
  {
    id: 'fall-armyworm',
    title: 'Fall armyworm',
    type: 'PEST',
    affectedStage: 'Seedling to vegetative',
    symptoms: 'Ragged leaf holes, sawdust-like frass, and feeding damage in the whorl.',
    prevention: 'Scout fields weekly, remove heavily damaged plants early, and keep fields clean.',
    controlMeasures:
      'Use recommended biological or chemical controls through local extension guidance and apply early before severe whorl damage.',
    severity: 'High',
  },
  {
    id: 'maize-lethal-necrosis',
    title: 'Maize lethal necrosis',
    type: 'DISEASE',
    affectedStage: 'Vegetative to flowering',
    symptoms: 'Yellow streaking, leaf drying from margins, stunted plants, and poor cob formation.',
    prevention: 'Use certified seed, rotate crops, remove infected plants, and control insect vectors.',
    controlMeasures:
      'Destroy infected plants safely and avoid replanting maize immediately in severely affected fields.',
    severity: 'High',
  },
  {
    id: 'northern-leaf-blight',
    title: 'Northern leaf blight',
    type: 'DISEASE',
    affectedStage: 'Vegetative to grain filling',
    symptoms: 'Long cigar-shaped grey-green lesions that turn tan as infection develops.',
    prevention: 'Plant tolerant varieties, rotate crops, and reduce infected residue carryover.',
    controlMeasures: 'Apply suitable fungicide early where disease pressure is high and extension advice supports it.',
    severity: 'Medium',
  },
]

export const produceListings: ProduceListing[] = [
  {
    id: 'produce-1',
    farmerId: 'demo-farmer',
    farmerName: 'Demo Farmer',
    farmerPhone: '+254 700 000 000',
    county: 'Kericho',
    locationDescription: 'Kipkelion, near main road',
    maizeVariety: 'H614D',
    quantityKg: 1800,
    pricePerKg: 56,
    pricingMode: 'PER_KG',
    moistureLevel: 'Dry',
    description: 'Clean shelled maize packed in 90kg bags.',
    status: 'ACTIVE',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'produce-2',
    farmerId: 'demo-farmer-2',
    farmerName: 'Nakuru Growers',
    farmerPhone: '+254 711 222 333',
    county: 'Nakuru',
    locationDescription: 'Njoro collection point',
    maizeVariety: 'DK777',
    quantityKg: 3200,
    pricePerKg: 54,
    pricingMode: 'WHOLE_LOT',
    moistureLevel: '13 percent',
    description: 'Bulk maize available for immediate pickup.',
    status: 'ACTIVE',
    createdAt: new Date().toISOString(),
  },
]

export const machineryListings: MachineryListing[] = [
  {
    id: 'machine-1',
    name: 'Maize Sheller',
    category: 'Shelling',
    description: 'Mobile sheller suitable for small and medium farms.',
    county: 'Kericho',
    locationDescription: 'Litein service yard',
    pricePerDay: 4500,
    ownerContact: '+254 722 333 444',
    availabilityStatus: 'AVAILABLE',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'machine-2',
    name: 'Tractor and Plough',
    category: 'Land preparation',
    description: 'Tractor with plough attachment and operator.',
    county: 'Nakuru',
    locationDescription: 'Molo depot',
    pricePerDay: 8500,
    ownerContact: '+254 733 444 555',
    availabilityStatus: 'AVAILABLE',
    createdAt: new Date().toISOString(),
  },
]

export const machineryRequests: MachineryRequest[] = []

export const farmTransactions: FarmTransaction[] = [
  {
    id: 'txn-1',
    farmerId: 'demo-farmer',
    type: 'EXPENSE',
    category: 'Fertilizer',
    description: 'Top dressing fertilizer',
    amount: 12500,
    transactionDate: new Date().toISOString().slice(0, 10),
    season: '2026 Long rains',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'txn-2',
    farmerId: 'demo-farmer',
    type: 'INCOME',
    category: 'Maize sales',
    description: 'Sold 20 bags',
    amount: 72000,
    transactionDate: new Date().toISOString().slice(0, 10),
    season: '2026 Long rains',
    createdAt: new Date().toISOString(),
  },
]

export const farmTasks: FarmTask[] = [
  {
    id: 'task-1',
    farmerId: 'demo-farmer',
    title: 'Scout for fall armyworm',
    description: 'Check whorls and record affected rows.',
    taskType: 'Pest scouting',
    dueDate: new Date(Date.now() + 86400000).toISOString().slice(0, 10),
    completed: false,
    reminderEnabled: true,
    createdAt: new Date().toISOString(),
  },
]

export const chatThreads: ChatThread[] = [
  {
    id: 'thread-1',
    farmerId: 'demo-farmer',
    farmerName: 'Demo Farmer',
    subject: 'Disease identification support',
    updatedAt: new Date().toISOString(),
    unreadForAdmin: 1,
    unreadForFarmer: 0,
  },
]

export const chatMessages: ChatMessage[] = [
  {
    id: 'msg-1',
    threadId: 'thread-1',
    senderId: 'demo-farmer',
    senderName: 'Demo Farmer',
    message: 'Some leaves have long grey lesions. Could this be leaf blight?',
    createdAt: new Date().toISOString(),
  },
]

export const metricsByRole: Record<UserRole, DashboardMetric[]> = {
  FARMER: [
    { label: 'Active listings', value: '3', detail: 'Maize lots visible to buyers' },
    { label: 'Pending requests', value: '2', detail: 'Machinery hire requests' },
    { label: 'Season margin', value: '18%', detail: 'Demo profit estimate' },
  ],
  CUSTOMER: [
    { label: 'Active produce', value: '42', detail: 'Listings across counties' },
    { label: 'Nearby counties', value: '6', detail: 'Available market filters' },
    { label: 'Saved contacts', value: '5', detail: 'Farmers ready for follow-up' },
  ],
  ADMIN: [
    { label: 'Guide entries', value: '7', detail: 'Pests and diseases library' },
    { label: 'Open requests', value: '9', detail: 'Machinery requests awaiting review' },
    { label: 'Support chats', value: '4', detail: 'Farmer questions needing response' },
  ],
}
