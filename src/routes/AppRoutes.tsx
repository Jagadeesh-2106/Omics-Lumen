import { Navigate, Route, Routes } from 'react-router-dom'
import { MainLayout } from '../layouts/MainLayout'
import { About } from '../pages/About'
import { Analysis } from '../pages/Analysis'
import { Home } from '../pages/Home'
import { Tutorials } from '../pages/Tutorials'
import { Upload } from '../pages/Upload'
import { Visualizations } from '../pages/Visualizations'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="upload" element={<Upload />} />
        <Route path="analysis" element={<Analysis />} />
        <Route path="visualizations" element={<Visualizations />} />
        <Route path="tutorials" element={<Tutorials />} />
        <Route path="about" element={<About />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}