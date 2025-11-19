'use client'
import { motion } from 'framer-motion'
const skills = ['HTML5','CSS3','JavaScript','React','Next.js','Node.js','Docker','Postgres']
export default function SkillsCarousel(){
  return (
    <motion.div initial={{opacity:0, y:20}} animate={{opacity:1,y:0}} transition={{duration:.6}} className="skills-carousel">
      {skills.map((s,i)=> (
        <motion.div key={s} className="skill-pill" whileHover={{scale:1.04}} style={{background:'#0f1724'}}>
          {s}
        </motion.div>
      ))}
    </motion.div>
  )
}
