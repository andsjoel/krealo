import { Route, Routes } from 'react-router'
import { siteConfig } from '@/config/site'
import { HomePage } from '@/features/home/HomePage'
import { NotFoundPage } from '@/features/not-found/NotFoundPage'
import { RootLayout } from '@/layouts/RootLayout'

export function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route path={siteConfig.homePath} element={<HomePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
