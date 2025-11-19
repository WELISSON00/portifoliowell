'use client'
import { motion } from 'framer-motion'
import ProjectsList from './(components)/ProjectsList'
import SkillsCarousel from './(components)/SkillsCarousel'

export default function Page(){
  return (
    <div>
      <section className="section hero">
        <div className="hero-grid container">
          <motion.div initial={{opacity:0, y:30}} animate={{opacity:1, y:0}} transition={{duration:.6}} className="card">
            <h1>DEVWELL <span className="accent">— Portfólio Avançado</span></h1>
            <p className="muted" style={{marginTop:8}}>Responsivo, animado, com scroll snap e pronto para Vercel.</p>
            <div style={{marginTop:12,display:'flex',gap:8}}>
              <a href="#projetos" className="card">Ver Projetos</a>
              <a href="#contato" className="card">Contato</a>
            </div>
          </motion.div>
          <motion.div initial={{opacity:0, x:40}} animate={{opacity:1, x:0}} transition={{duration:.6}} className="card hero-right">
            <img src="/avatar.svg" alt="DEVWELL" style={{width:'100%',borderRadius:10}} />
            <p className="muted" style={{marginTop:8}}>Disponível para trabalho</p>
          </motion.div>
        </div>
      </section>

      <section id="projetos" className="section container">
        <h2>Projetos</h2>
        <ProjectsList />
      </section>

      <section id="habilidades" className="section container">
        <h2>Habilidades</h2>
        <SkillsCarousel />
      </section>

      <section id="contato" className="section container">
        <h2>Contato</h2>
        <div className="card">
          <form id="contactForm" action="/api/contact" method="post">
            <div className="row">
              <input name="name" placeholder="Seu nome" required />
              <input name="email" placeholder="Seu email" type="email" required />
            </div>
            <input name="subject" placeholder="Assunto" />
            <textarea name="message" rows="6" placeholder="Mensagem" required></textarea>
            <div style={{display:'flex',gap:8,alignItems:'center'}}>
              <button className="card" type="submit">Enviar</button>
              <div className="muted" style={{fontSize:13}}>Ou envie um email para <strong>devwell@example.com</strong></div>
            </div>
          </form>
        </div>
      </section>
    </div>
  )
}
