import { StrictMode } from 'react'
import ReactDOM from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider, createRouter } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'
import { Analytics } from '@vercel/analytics/react'
import { NotFound } from './shared/components/NotFound'
import './index.css'

const queryClient = new QueryClient()
const router = createRouter({
  context: { queryClient },
  routeTree,
  scrollRestoration: true,
  defaultNotFoundComponent: NotFound,
  notFoundMode: 'root'
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

const rootElement = document.getElementById('root')!
if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement)
  root.render(
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <Analytics />
        <RouterProvider router={router} />
      </QueryClientProvider>
    </StrictMode>
  )
}
