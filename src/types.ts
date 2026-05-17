export type UserRole = 'FARMER' | 'CUSTOMER' | 'ADMIN'

export type Profile = {
  id: string
  fullName: string
  email: string
  phone: string
  county: string
  role: UserRole
}

export type DiseaseGuide = {
  id: string
  title: string
  type: 'PEST' | 'DISEASE'
  affectedStage: string
  symptoms: string
  prevention: string
  controlMeasures: string
  severity: 'Low' | 'Medium' | 'High'
}

export type DashboardMetric = {
  label: string
  value: string
  detail: string
}

export type ProduceListing = {
  id: string
  farmerId: string
  farmerName: string
  farmerPhone: string
  county: string
  locationDescription: string
  maizeVariety: string
  quantityKg: number
  pricePerKg: number
  pricingMode: 'PER_KG' | 'WHOLE_LOT'
  moistureLevel: string
  description: string
  status: 'ACTIVE' | 'SOLD' | 'CANCELLED'
  createdAt: string
}

export type MachineryListing = {
  id: string
  name: string
  category: string
  description: string
  county: string
  locationDescription: string
  pricePerDay: number
  ownerContact: string
  availabilityStatus: 'AVAILABLE' | 'BOOKED' | 'MAINTENANCE'
  createdAt: string
}

export type MachineryRequest = {
  id: string
  machineryId: string
  machineryName: string
  farmerId: string
  farmerName: string
  farmerPhone: string
  requestedStartDate: string
  requestedEndDate: string
  farmLocation: string
  notes: string
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'COMPLETED' | 'CANCELLED'
  createdAt: string
}

export type FarmTransaction = {
  id: string
  farmerId: string
  type: 'EXPENSE' | 'INCOME'
  category: string
  description: string
  amount: number
  transactionDate: string
  season: string
  createdAt: string
}

export type FarmTask = {
  id: string
  farmerId: string
  title: string
  description: string
  taskType: string
  dueDate: string
  completed: boolean
  reminderEnabled: boolean
  createdAt: string
}

export type FarmRecord = {
  id: string
  farmerId: string
  farmName: string
  farmSizeAcres: number
  plantingDate: string
  fertilizerDate: string
  pesticideDate: string
  expectedHarvestDate: string
  season: string
  notes: string
  createdAt: string
}

export type DiagnosisSubmission = {
  id: string
  farmerId: string
  imagePreviewUrl?: string
  symptoms: string[]
  growthStage: string
  notes: string
  suggestedGuideIds: string[]
  createdAt: string
}

export type MarketRequest = {
  id: string
  listingId: string
  listingTitle: string
  buyerId: string
  buyerName: string
  farmerId: string
  farmerName: string
  quantityKg: number
  offeredPricePerKg: number
  message: string
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'COMPLETED'
  createdAt: string
}

export type MarketMessage = {
  id: string
  requestId: string
  senderId: string
  senderName: string
  message: string
  createdAt: string
}

export type ChatThread = {
  id: string
  farmerId: string
  farmerName: string
  subject: string
  updatedAt: string
  unreadForAdmin: number
  unreadForFarmer: number
}

export type ChatMessage = {
  id: string
  threadId: string
  senderId: string
  senderName: string
  message: string
  createdAt: string
}
