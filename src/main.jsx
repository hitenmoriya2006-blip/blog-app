import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import store from './store/store.js'
import {Provider} from 'react-redux'
import { Toaster } from './components/ui/sonner'
import { ThemeProvider } from "next-themes";





createRoot(document.getElementById('root')).render(
    <Provider store={store}>
       <ThemeProvider attribute="class" defaultTheme="dark">
        <App />
       <Toaster 
        toastOptions={{
          classNames: {
            success: '!bg-neutral-950 !border-none  !text-zinc-400',
            error: '!bg-neutral-950 !border-none !text-red-900',
        }
    }} />
       </ThemeProvider>
    </Provider>
)
