import { Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/app-shell'
import { ProtectedRoute } from './components/protected-route'
import { AuthPage } from './pages/auth-page'
import { ChatPage } from './pages/chat-page'
import { DashboardPage } from './pages/dashboard-page'
import { DiseaseLibraryPage } from './pages/disease-library-page'
import { LandingPage } from './pages/landing-page'
import { MachineryPage } from './pages/machinery-page'
import { MarketplacePage } from './pages/marketplace-page'
import { ProfitsPage } from './pages/profits-page'
import { TasksPage } from './pages/tasks-page'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/auth" element={<AuthPage />} />
      <Route
        path="/app"
        element={
          <ProtectedRoute>
            <AppShell />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="diseases" element={<DiseaseLibraryPage />} />
        <Route path="market" element={<MarketplacePage />} />
        <Route path="machinery" element={<MachineryPage />} />
        <Route path="profits" element={<ProfitsPage />} />
        <Route path="tasks" element={<TasksPage />} />
        <Route path="chat" element={<ChatPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
