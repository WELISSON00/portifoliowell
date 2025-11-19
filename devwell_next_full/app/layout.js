'use client'
import './globals.css'
import { useEffect, useState } from 'react'
import Header from './(components)/Header'
import Footer from './(components)/Footer'

export const metadata = {
  title: 'DEVWELL — Portfólio Avançado',
  description: 'Portfólio responsivo, animado e pronto para Vercel.'
}

export default function RootLayout({ children }){
  const [theme,setTheme] = useState('dark')
  const [loading,setLoading] = useState(true)
  useEffect(()=>{
    const saved = localStorage.getItem('theme') || 'dark'
    setTheme(saved); document.body.setAttribute('data-theme', saved)
    // fake loader
    const t = setTimeout(()=> setLoading(false), 700)
    return ()=> clearTimeout(t)
  },[])
  useEffect(()=>{ document.body.setAttribute('data-theme', theme); localStorage.setItem('theme', theme) },[theme])

  return (
    <html lang="pt-BR">
      <body>
        {loading && (
          <div id="pageLoader">
            <div style={{display:'flex'}}>
              <div className="loader-dot" style={{animationDelay:'0s'}}></div>
              <div className="loader-dot" style={{animationDelay:'.1s'}}></div>
              <div className="loader-dot" style={{animationDelay:'.2s'}}></div>
            </div>
          </div>
        )}
        <Header theme={theme} setTheme={setTheme} />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
