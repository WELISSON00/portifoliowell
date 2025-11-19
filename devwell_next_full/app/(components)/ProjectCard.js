'use client'
import { motion } from 'framer-motion'
export default function ProjectCard({project}){
  return (
    <motion.article whileHover={{scale:1.03, y:-6}} whileTap={{scale:.98}} className="project card" style={{cursor:'pointer'}}>
      <motion.div className="thumb" initial={{scale:1}} whileHover={{scale:1.02}} transition={{type:'spring', stiffness:180}}>
        <div style={{fontWeight:700,color:'#9CA3AF'}}>{project.title}</div>
      </motion.div>
      <div style={{padding:12}}>
        <h4>{project.title}</h4>
        <p className="muted">{project.desc}</p>
        <p style={{marginTop:8,fontSize:13}}><strong>Tecnologias:</strong> {project.tech.join(', ')}</p>
        <div style={{marginTop:10,display:'flex',gap:8}}>
          <button className="card" onClick={()=> alert('Demo placeholder')}>Ver demo</button>
          <button className="card" onClick={()=> alert('Código placeholder')}>Repositório</button>
        </div>
      </div>
    </motion.article>
  )
}
