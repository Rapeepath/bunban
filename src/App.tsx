import { lazy, Suspense, type ReactNode } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import { Layout } from './components/Layout'
import { AudienceProvider } from './lib/audience'
import { ConsentProvider } from './lib/consent'
import type { Audience } from './lib/types'
import ArticlePage from './pages/ArticlePage'
import ArticlesPage from './pages/ArticlesPage'
import CateringPage from './pages/CateringPage'
import ContactPage from './pages/ContactPage'
import HomePage from './pages/HomePage'
import LocationsPage from './pages/LocationsPage'
import NotFoundPage from './pages/NotFoundPage'
import PairingPage from './pages/PairingPage'
import PartnersPage from './pages/PartnersPage'
import PrivacyPage from './pages/PrivacyPage'
import ProductPage from './pages/ProductPage'
import ProductsPage from './pages/ProductsPage'
import StoryPage from './pages/StoryPage'

// The back office is for the web team and the company's admin only, so visitors never download it
const AdminPage = lazy(() => import('./pages/AdminPage'))

/** The visitor pages, mounted once at the root (Thai) and once under /en (English) */
function pages() {
  return (
    <>
      <Route index element={<HomePage />} />
      <Route path="story" element={<StoryPage />} />
      <Route path="products" element={<ProductsPage />} />
      <Route path="products/:slug" element={<ProductPage />} />
      <Route path="locations" element={<LocationsPage />} />
      <Route path="pairing" element={<PairingPage />} />
      <Route path="articles" element={<ArticlesPage />} />
      <Route path="articles/:slug" element={<ArticlePage />} />
      <Route path="partners" element={<PartnersPage />} />
      <Route path="catering" element={<CateringPage />} />
      <Route path="contact" element={<ContactPage />} />
      <Route path="privacy" element={<PrivacyPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </>
  )
}

export function AppRoutes() {
  return (
    <Routes>
      <Route
        path="admin/*"
        element={
          <Suspense fallback={null}>
            <AdminPage />
          </Suspense>
        }
      />
      <Route path="en" element={<Layout />}>
        {pages()}
      </Route>
      <Route element={<Layout />}>{pages()}</Route>
    </Routes>
  )
}

/** Everything around the routes that the browser and the tests share */
export function AppProviders({ children, audience }: { children: ReactNode; audience?: Audience | null }) {
  return (
    <AudienceProvider initial={audience}>
      <ConsentProvider>{children}</ConsentProvider>
    </AudienceProvider>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProviders>
        <AppRoutes />
      </AppProviders>
    </BrowserRouter>
  )
}
