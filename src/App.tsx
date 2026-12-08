import { BrowserRouter } from 'react-router-dom'
import { AppRoutes } from './routes/AppRoutes'
import './styles/app.css'

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <div className="min-h-screen bg-light-background text-main-text">
        <AppRoutes />
      </div>
    </BrowserRouter>
  )
}

export default App
