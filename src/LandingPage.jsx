import React, { useEffect } from 'react'
import { motion, MotionConfig } from 'framer-motion'
import { Instagram, Youtube, Facebook, Check } from 'lucide-react'
import { useNavigate, useLocation } from 'react-router-dom'
import SiteHeader from './components/landing/SiteHeader'
import Hero from './components/landing/Hero'
import Journey from './components/landing/Journey'
import CourseIndex from './components/landing/CourseIndex'
import SectionLabel from './components/landing/SectionLabel'
import Principle from './components/landing/Principle'
import SwipeRow from './components/landing/SwipeRow'
import MobileCta from './components/landing/MobileCta'
import EscolaLogo from './components/EscolaLogo'
import { EASE_OUT, inViewOnce, riseItem } from '@/lib/motion'
import { scrollToSection } from '@/lib/scrollToSection'
import { useAuth } from '@/contexts/AuthContext'

// Conteúdo do esboço, tirado da reunião de 14/12 com o Filipe.
// Planos, preços e preletores ainda estão em definição.
const sections = [
  { label: 'Como funciona', id: 'como-funciona' },
  { label: 'Cursos', id: 'cursos' },
  { label: 'Preletores', id: 'preletores' },
  { label: 'Planos', id: 'planos' },
]

const preletores = [
  { name: 'Pastor Evandro', role: 'Preletor' },
  { name: 'Pastor Robson', role: 'Preletor' },
  { name: 'Filipe Benedito', role: 'Preletor e coordenação' },
]

const planos = [
  { name: 'Básico', items: ['Aulas gravadas por módulos', 'E-books de apoio', 'Devocionais semanais'] },
  { name: 'Intermediário', highlight: true, items: ['Tudo do Básico', 'Encontros quinzenais ao vivo'] },
  { name: 'Avançado', items: ['Tudo do Intermediário', 'Reuniões de supervisão', '10% de desconto nas imersões'] },
]

const container = 'mx-auto max-w-[1200px] px-6 md:px-10'
const h2 = 'text-[clamp(2.5rem,5vw,4rem)] leading-[1.04]'

function LandingPage() {
  const navigate = useNavigate()
  const { user, loading } = useAuth()

  useEffect(() => {
    if (!loading && user) navigate('/aulas')
  }, [user, loading, navigate])

  // Quem chega por um link com #seção (ex.: /#cursos) desliza até ela.
  const location = useLocation()
  useEffect(() => {
    if (location.hash) scrollToSection(location.hash.slice(1), { delay: 150 })
  }, [location.hash])

  // A página é clara; o fundo da janela acompanha, para não aparecer preto ao puxar a rolagem.
  useEffect(() => {
    const prev = document.body.style.backgroundColor
    document.body.style.backgroundColor = '#F4F0E8'
    return () => { document.body.style.backgroundColor = prev }
  }, [])

  return (
    // reducedMotion="user": quem pede menos movimento no sistema vê só transições de opacidade.
    <MotionConfig reducedMotion="user">
      <div className="site relative min-h-screen overflow-x-clip">
        <SiteHeader sections={sections} />
        <MobileCta />

        <main>
          <Hero />
          <Journey />

          {/* Princípio: a frase acende palavra por palavra com a rolagem. */}
          <Principle />

          <CourseIndex />

          {/* Preletores: entram como um grupo, com uma entrada só. Não são clicáveis, então não têm hover. */}
          <section id="preletores" className="scroll-mt-20 border-t border-spiritual-dark/10 py-28 md:py-36">
            <div className={container}>
              <SectionLabel n="03">Preletores</SectionLabel>
              <h2 className={`mt-6 ${h2}`}>Quem ensina <em className="text-spiritual-gold-deep">na escola</em></h2>

              <div className="mt-16">
                <SwipeRow
                  label="Preletores"
                  items={[...preletores, null]}
                  initial="hidden"
                  whileInView="show"
                  viewport={inViewOnce}
                  gridClassName="md:grid md:grid-cols-2 md:gap-5 lg:grid-cols-4"
                  renderItem={(p, i, { className, inner }) => (
                    <motion.li key={p ? p.name : 'convidados'} custom={i} variants={riseItem} className={className}>
                      {p ? (
                        <motion.div {...inner} className="h-full rounded-3xl border border-spiritual-dark/10 bg-white/60 p-7">
                          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-spiritual-gold/20 font-display text-2xl text-spiritual-gold-deep">
                            {p.name.split(' ').slice(-1)[0].charAt(0)}
                          </span>
                          <h3 className="mt-8 text-2xl">{p.name}</h3>
                          <p className="mt-1 text-sm text-spiritual-dark/55">{p.role}</p>
                        </motion.div>
                      ) : (
                        <motion.div {...inner} className="flex h-full min-h-[208px] flex-col justify-end rounded-3xl border border-dashed border-spiritual-dark/20 p-7">
                          <h3 className="text-2xl text-spiritual-dark/70">E convidados</h3>
                          <p className="mt-1 text-sm text-spiritual-dark/55">Novos preletores entram a cada ano.</p>
                        </motion.div>
                      )}
                    </motion.li>
                  )}
                />
              </div>
            </div>
          </section>

          {/* Planos: entram juntos. O Intermediário é o único cartão escuro, para guiar o olhar sem precisar de selo. */}
          <section id="planos" className="scroll-mt-20 py-28 md:py-36">
            <div className={container}>
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <div>
                  <SectionLabel n="04">Planos</SectionLabel>
                  <h2 className={`mt-6 ${h2}`}>Escolha como <em className="text-spiritual-gold-deep">quer estudar</em></h2>
                </div>
                <p className="text-sm font-medium text-spiritual-dark/55">Valores em definição</p>
              </div>

              <div className="mt-16">
                <SwipeRow
                  label="Planos"
                  items={planos}
                  startAt={1}
                  initial="hidden"
                  whileInView="show"
                  viewport={inViewOnce}
                  gridClassName="md:grid md:grid-cols-3 md:gap-5"
                  renderItem={(plano, i, { className, inner: innerMotion }) => {
                  const dark = plano.highlight
                  return (
                    <motion.li key={plano.name} custom={i} variants={riseItem} className={className}>
                    <motion.div
                      {...innerMotion}
                      className={`flex h-full flex-col rounded-3xl p-8 md:p-10 ${dark ? 'bg-spiritual-dark text-spiritual-paper' : 'border border-spiritual-dark/10 bg-white/60'}`}
                    >
                      <h3 className="text-3xl">{plano.name}</h3>
                      <p className={`mt-1 text-sm ${dark ? 'text-spiritual-paper/55' : 'text-spiritual-dark/55'}`}>Valor em breve</p>
                      <ul className="mt-8 flex flex-col gap-3.5">
                        {plano.items.map((item) => (
                          <li key={item} className={`flex items-start gap-3 text-[15px] ${dark ? 'text-spiritual-paper/85' : 'text-spiritual-dark/75'}`}>
                            <Check className={`mt-0.5 h-4 w-4 shrink-0 ${dark ? 'text-spiritual-gold' : 'text-spiritual-gold-deep'}`} />
                            {item}
                          </li>
                        ))}
                      </ul>
                      <a
                        href="#lista-de-espera"
                        onClick={(e) => { e.preventDefault(); scrollToSection('lista-de-espera') }}
                        className={`pressable mt-10 inline-flex h-12 items-center justify-center rounded-full text-[15px] font-semibold ${dark
                          ? 'bg-spiritual-gold text-spiritual-dark hover:bg-spiritual-sand'
                          : 'border border-spiritual-dark/15 hover:border-spiritual-dark/40'}`}
                      >
                        Entrar na lista
                      </a>
                    </motion.div>
                    </motion.li>
                  )
                }}
                />
              </div>

              <p className="mt-8 max-w-2xl text-spiritual-dark/60">
                Prefere um curso só? Cada curso também pode ser feito avulso, com 10% de desconto em cada curso a mais.
              </p>
            </div>
          </section>

          {/* Lista de espera: um bloco escuro que fecha a página, com a marca assentando como uma assinatura. */}
          <section id="lista-de-espera" className="scroll-mt-20 px-3 pb-3 md:px-4 md:pb-4">
            <div className="overflow-hidden rounded-[32px] bg-spiritual-dark text-spiritual-paper">
              <div className={`${container} grid items-center gap-16 py-24 md:py-32 lg:grid-cols-12`}>
                <div className="lg:col-span-7">
                  <h2 className={h2}>
                    As matrículas <em className="text-spiritual-gold">abrem em breve</em>
                  </h2>
                  <p className="mt-6 max-w-md text-lg leading-relaxed text-spiritual-paper/65">
                    Deixe seu e-mail para saber primeiro quando a primeira turma abrir.
                  </p>
                  <form
                    className="mt-10 flex max-w-lg flex-col gap-2 rounded-[22px] border border-white/10 bg-white/5 p-2 transition-colors duration-200 focus-within:border-spiritual-gold/60 sm:flex-row sm:rounded-full"
                    onSubmit={(e) => e.preventDefault()}
                  >
                    <label htmlFor="email-espera" className="sr-only">Seu e-mail</label>
                    <input
                      id="email-espera"
                      type="email"
                      placeholder="seu@email.com"
                      className="h-12 flex-1 bg-transparent px-5 text-[15px] text-spiritual-paper placeholder:text-spiritual-paper/35 focus:outline-none"
                    />
                    <button type="submit" className="pressable h-12 rounded-full bg-spiritual-gold px-7 text-[15px] font-semibold text-spiritual-dark hover:bg-spiritual-sand">
                      Avise-me
                    </button>
                  </form>
                </div>
                <motion.div
                  className="flex justify-center lg:col-span-5"
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={inViewOnce}
                  transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.15 }}
                >
                  <EscolaLogo stacked iconClassName="h-28 w-auto" className="text-spiritual-paper" />
                </motion.div>
              </div>
            </div>
          </section>
        </main>

        <footer className={`${container} flex flex-col items-center justify-between gap-8 py-12 md:flex-row`}>
          <div className="flex flex-col items-center gap-3 md:items-start">
            <EscolaLogo iconClassName="h-8 w-auto" className="text-spiritual-dark" />
            <p className="text-sm text-spiritual-dark/55">Uma escola do Movimento Manjedoura.</p>
          </div>
          <div className="flex items-center gap-2">
            {[{ Icon: Instagram, label: 'Instagram' }, { Icon: Youtube, label: 'YouTube' }, { Icon: Facebook, label: 'Facebook' }].map(({ Icon, label }) => (
              <a key={label} href="#" aria-label={label} className="pressable flex h-10 w-10 items-center justify-center rounded-full text-spiritual-dark/60 hover:bg-spiritual-dark/5 hover:text-spiritual-dark">
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
          <span className="text-sm text-spiritual-dark/45">© 2026 Escola Manjedoura</span>
        </footer>
      </div>
    </MotionConfig>
  )
}

export default LandingPage
