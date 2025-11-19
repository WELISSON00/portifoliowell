'use client'
import { motion } from 'framer-motion'
import ProjectCard from './ProjectCard'
import { projects } from './projects'

export default function ProjectsList(){
  const filters = ['all','web','ui','opensource']
  const [active,setActive] = require('react').useState('all')
  const filtered = projects.filter(p => active === 'all' ? true : p.tags.includes(active))
  return (
    <div>
      <div style={{display:'flex',gap:8,marginBottom:12}}>
        {filters.map(f => <button key={f} onClick={()=>setActive(f)} style={{padding:8,borderRadius:999}}>{f}</button>)}
      </div>
      <motion.div initial="hidden" animate="visible" variants={{hidden:{opacity:.1},visible:{opacity:1,transition:{staggerChildren:.06}}}} className="projects-grid">
        {filtered.map(p => <ProjectCard key={p.id} project={p} />)}
      </motion.div>
    </div>
  )
}
