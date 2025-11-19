'use client'
import { useState, useEffect } from 'react'
export default function Header({theme,setTheme}){
  const [scrolled,setScrolled] = useState(false)
  useEffect(()=>{
    const onScroll = ()=> setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return ()=> window.removeEventListener('scroll', onScroll)
  },[])
  return (
    <header className="container" style={{marginTop:12}}>
      <div className="navbar" style={{transition:'all .3s', transform: scrolled ? 'translateY(-2px) scale(.995)' : 'none'}}>
        <div className="brand">
          <div className="logo">DW</div>
          <div>
            <div style={{fontWeight:800}}>DEVWELL</div>
            <div style={{fontSize:12}} className="muted">Desenvolvedor Full‑Stack</div>
          </div>
        </div>
        <div style={{display:'flex',gap:8,alignItems:'center'}}>
          <nav style={{display:'flex',gap:10}} className="muted">
            <a href="#projetos">Projetos</a>
            <a href="#habilidades">Habilidades</a>
            <a href="#contato">Contato</a>
          </nav>
          <button className="theme-toggle" onClick={()=> setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Alternar tema">
            {theme === 'dark' ? '🌙' : '☀️'}
          </button>
        </div>
      </div>
    </header>
  )
}
