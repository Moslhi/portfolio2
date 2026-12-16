import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, MapPin, ArrowRight, FileDown } from 'lucide-react'
import { useI18n } from '../i18n'
import { links, whatsappDisplay } from '../data/projects'
import HeroScene from './HeroScene'

const ease = [0.22, 1, 0.36, 1] as const

async function downloadCV() {
  const response = await fetch('/cv/mahmoud-moslhey-cv.pdf.b64')
  if (!response.ok) throw new Error('CV file is not available')
  const encoded = (await response.text()).trim()
  const binary = atob(encoded)
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0))
  const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }))
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = 'Mahmoud_Moslhey_CV.pdf'
  anchor.click()
  URL.revokeObjectURL(url)
}

export default function Hero() {
  const { t, lang } = useI18n()
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className="hero" id="home">
      <HeroScene />
      <div className="container hero-inner">
        <div className="hero-copy">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }}>
            <span className="status-pill">
              <span className="status-dot" />
              {t('hero.status')} · {t('hero.tag')}
            </span>
          </motion.div>

          <motion.h1
            className="hero-name"
            initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1, ease }}
          >
            {lang === 'ar' ? (
              <>محمود <span className="grad">مصلحي</span></>
            ) : (
              <>MAHMOUD<br /><span className="grad">MOSLHEY</span></>
            )}
          </motion.h1>

          <motion.div className="hero-role" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.25 }}>
            {t('hero.role')} · SYSTEMS / AI / IOT / WEB / MOBILE
          </motion.div>

          <motion.p className="hero-desc" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.35, ease }}>
            {t('hero.desc')}
          </motion.p>

          <motion.div className="hero-ctas" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.45, ease }}>
            <button className="btn btn-primary" onClick={() => go('projects')}>
              {t('hero.viewProjects')} <ArrowRight size={16} style={lang === 'ar' ? { transform: 'scaleX(-1)' } : undefined} />
            </button>
            <button className="btn btn-ghost" onClick={() => go('contact')}>{t('hero.contactMe')}</button>
            <button className="btn btn-ghost" type="button" onClick={downloadCV}><FileDown size={16} /> {t('hero.downloadCV')}</button>
          </motion.div>

          <motion.div className="hero-socials" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.55 }}>
            <a className="icon-btn" href={links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={17} /></a>
            <a className="icon-btn" href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
            <a className="icon-btn" href={`mailto:${links.email}`} aria-label="Email"><Mail size={17} /></a>
          </motion.div>

          <motion.div className="hero-location mono" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.65 }}>
            <MapPin size={13} /> {t('hero.location')} · WhatsApp {whatsappDisplay}
          </motion.div>
        </div>

        <motion.div
          className="portrait-wrap"
          initial={{ opacity: 0, scale: 0.92, rotateY: -8 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1.1, delay: 0.25, ease }}
        >
          <div className="portrait-orbit orbit-one" aria-hidden="true" />
          <div className="portrait-orbit orbit-two" aria-hidden="true" />
          <div className="portrait-frame">
            <img
              src="/images/portrait.jpg"
              alt="Mahmoud Mohammed Moslhey"
              loading="eager"
              fetchPriority="high"
            />
          </div>
          <motion.div className="portrait-chip chip-1" animate={{ y: [0, -10, 0], rotateZ: [-2, 0, -2] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}>
            <b>SELECTED PROJECTS</b>
            ERP · IoT · AI · MOBILE
          </motion.div>
          <motion.div className="portrait-chip chip-2" animate={{ y: [0, 9, 0], rotateZ: [1, 0, 1] }} transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut' }}>
            <b>FULL STACK</b>
            REACT · .NET · NODE · FLUTTER
          </motion.div>
          <div className="portrait-index mono">01 <span /> MOSLHEY</div>
        </motion.div>
      </div>
    </section>
  )
}
