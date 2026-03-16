import './index.css'

import { Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { CookiesProvider } from 'react-cookie'
import { GoogleOAuthProvider } from '@react-oauth/google';

const Loading = lazy(() => import('./components/Loading'))
const App = lazy(() => import('./App'))

createRoot(document.getElementById('root')!).render(
    <Suspense fallback={<Loading />}>
        <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID ?? (() => { throw new Error("VITE_GOOGLE_CLIENT_ID is not defined") })()}>
            <CookiesProvider>
                <BrowserRouter>
                    <App />
                </BrowserRouter>
            </CookiesProvider>
        </GoogleOAuthProvider >
    </Suspense>
)