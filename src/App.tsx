import type { ReactNode } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router'
import { Layout } from './components/Layout'
import { AudienceProvider } from './lib/audience'
import { ConsentProvider } from './lib/consent'
import type { Audience } from './lib/types'
import AgeGatePage from './pages/AgeGatePage'
import ArticleDetailPage from './pages/ArticleDetailPage'
import BranchesPage from './pages/BranchesPage'
import CateringPage from './pages/CateringPage'
import ContactPage from './pages/ContactPage'
import HomePage from './pages/HomePage'
import NewsPage from './pages/NewsPage'
import NotFoundPage from './pages/NotFoundPage'
import PairingPage from './pages/PairingPage'
import PartnersPage from './pages/PartnersPage'
import PortfolioPage from './pages/PortfolioPage'
import PrivacyPage from './pages/PrivacyPage'
import ProductsPage from './pages/ProductsPage'
import StoryPage from './pages/StoryPage'
import ThemeChooserPage from './pages/ThemeChooserPage'

function innerRoutes() {
  return (
    <>
      <Route path="home" element={<HomePage />} />
      <Route path="products" element={<ProductsPage />} />
      <Route path="pairing" element={<PairingPage />} />
      <Route path="branches" element={<BranchesPage />} />
      <Route path="news" element={<NewsPage />} />
      <Route path="news/:slug" element={<ArticleDetailPage />} />
      <Route path="story" element={<StoryPage />} />
      <Route path="portfolio" element={<PortfolioPage />} />
      <Route path="partners" element={<PartnersPage />} />
      <Route path="catering" element={<CateringPage />} />
      <Route path="contact" element={<ContactPage />} />
      <Route path="privacy" element={<PrivacyPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </>
  )
}

function themeBranch(prefix: '1' | '2' | '3') {
  return (
    <Route key={prefix} path={prefix}>
      <Route index element={<AgeGatePage />} />
      <Route path="en">
        <Route index element={<AgeGatePage />} />
        <Route element={<Layout />}>{innerRoutes()}</Route>
      </Route>
      <Route element={<Layout />}>{innerRoutes()}</Route>
    </Route>
  )
}

/** Redirect legacy unprefixed paths (e.g. /story/ or /en/story/) cleanly into Theme 1 (/1/...) */
function LegacyRedirect() {
  const { pathname, search, hash } = useLocation()
  return <Navigate to={`/1${pathname}${search}${hash}`} replace />
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<ThemeChooserPage />} />
      <Route path="/en" element={<ThemeChooserPage />} />
      {themeBranch('1')}
      {themeBranch('2')}
      {themeBranch('3')}
      <Route path="*" element={<LegacyRedirect />} />
    </Routes>
  )
}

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
