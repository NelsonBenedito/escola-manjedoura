import React, { useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import CourseGrid from './components/CourseGrid'
import EscolaLogo from './components/EscolaLogo'
import { motion } from 'framer-motion'
import { Instagram, Youtube, Facebook, BookOpen, CalendarDays, Users, FileText, Check } from 'lucide-react'
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { useNavigate, useLocation } from 'react-router-dom'
import { scrollToSection } from '@/lib/scrollToSection'
import { useAuth } from '@/contexts/AuthContext'

// Conteúdo do esboço, tirado da reunião de 14/12 com o Filipe.
// Planos, preços e preletores ainda estão em definição.
const comoFunciona = [
  {
    icon: <BookOpen className="w-5 h-5" />,
    title: 'Cursos anuais',
    text: 'Cada curso dura um ano e é dividido em módulos, conduzidos por um pastor ou preletor.',
  },
  {
    icon: <CalendarDays className="w-5 h-5" />,
    title: 'Encontros quinzenais',
    text: 'A cada quinze dias a turma se reúne para conversar sobre o conteúdo e tirar dúvidas.',
  },
  {
    icon: <Users className="w-5 h-5" />,
    title: 'Supervisão',
    text: 'Reuniões de supervisão acompanham o crescimento de cada aluno no ministério.',
  },
  {
    icon: <FileText className="w-5 h-5" />,
    title: 'E-books de apoio',
    text: 'Resumos de cerca de 20 páginas do material de cada preletor, para estudar e revisar.',
  },
]

const preletores = [
  { name: 'Pastor Evandro', role: 'Preletor' },
  { name: 'Pastor Robson', role: 'Preletor' },
  { name: 'Filipe Benedito', role: 'Preletor e coordenação' },
]

const planos = [
  {
    name: 'Básico',
    items: ['Aulas gravadas por módulos', 'E-books de apoio', 'Devocionais semanais'],
  },
  {
    name: 'Intermediário',
    highlight: true,
    items: ['Tudo do Básico', 'Encontros quinzenais ao vivo'],
  },
  {
    name: 'Avançado',
    items: ['Tudo do Intermediário', 'Reuniões de supervisão', '10% de desconto nas imersões'],
  },
]

function SectionTitle({ eyebrow, children, center = false }) {
  return (
    <div className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      <div className={`flex items-center gap-4 mb-6 ${center ? 'justify-center' : ''}`}>
        <span className="w-8 h-[1px] bg-spiritual-gold"></span>
        <span className="text-spiritual-gold uppercase tracking-[0.4em] text-[10px] font-bold">{eyebrow}</span>
      </div>
      <h2 className="text-5xl md:text-6xl font-serif leading-tight">{children}</h2>
    </div>
  )
}

function LandingPage() {
  const navigate = useNavigate();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && user) {
      navigate('/aulas');
    }
  }, [user, loading, navigate]);

  // Quem chega por um link com #seção (ex.: /#cursos) desliza até ela.
  const location = useLocation();
  useEffect(() => {
    if (location.hash) scrollToSection(location.hash.slice(1), { delay: 150 });
  }, [location.hash]);

  return (
    <div className="relative min-h-screen selection:bg-primary/30 selection:text-primary overflow-x-hidden">
      {/* Aesthetic Overlays */}
      <div className="noise-overlay"></div>
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(197,179,88,0.03)_0%,transparent_50%)] pointer-events-none"></div>

      <Header />

      <main>
        <Hero />

        {/* Como funciona */}
        <section id="como-funciona" className="py-32 px-8 scroll-mt-24">
          <div className="max-w-[1400px] mx-auto">
            <SectionTitle eyebrow="Como funciona">
              Uma escola para <br />
              <span className="italic opacity-80">servir melhor</span>
            </SectionTitle>
            <p className="text-muted-foreground text-lg leading-relaxed mt-8 max-w-2xl">
              A Escola Manjedoura dá voz a pastores e preletores e junta cursos, encontros e acompanhamento num só lugar.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-20">
              {comoFunciona.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.7 }}
                  viewport={{ once: true }}
                  className="p-8 bg-white/5 border border-white/5 rounded-3xl hover:border-spiritual-gold/30 transition-colors flex flex-col gap-6"
                >
                  <div className="w-11 h-11 rounded-full border border-spiritual-gold/30 flex items-center justify-center text-spiritual-gold">
                    {item.icon}
                  </div>
                  <h3 className="text-2xl font-serif">{item.title}</h3>
                  <p className="text-sm text-white/50 leading-relaxed">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Princípio */}
        <section className="py-32 px-8 relative overflow-hidden">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
            >
              <span className="text-spiritual-gold text-4xl block mb-12">❦</span>
              <h2 className="text-4xl md:text-5xl font-serif italic leading-relaxed mb-12">
                "Os reis não foram à manjedoura para ver um menino, mas para <span className="text-spiritual-gold">honrar um Rei</span> e testemunhar o propósito manifestado."
              </h2>
              <Separator className="w-24 bg-white/20 mx-auto mb-10" />
              <p className="text-white/40 uppercase tracking-[0.4em] text-[10px] font-bold">Princípio da Honra</p>
            </motion.div>
          </div>
        </section>

        <CourseGrid />

        {/* Preletores */}
        <section id="preletores" className="py-32 px-8 scroll-mt-24 bg-secondary/10">
          <div className="max-w-[1400px] mx-auto">
            <SectionTitle eyebrow="Preletores">
              Quem ensina <br />
              <span className="italic opacity-80">na escola</span>
            </SectionTitle>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-20">
              {preletores.map((p) => (
                <div key={p.name} className="p-8 rounded-3xl border border-white/5 bg-background/40 flex flex-col items-start gap-6">
                  <div className="w-16 h-16 rounded-full bg-spiritual-gold/10 border border-spiritual-gold/30 flex items-center justify-center font-serif text-2xl text-spiritual-gold">
                    {p.name.split(' ').slice(-1)[0].charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-2xl font-serif">{p.name}</h3>
                    <p className="text-[10px] uppercase tracking-[0.3em] text-white/40 mt-2">{p.role}</p>
                  </div>
                </div>
              ))}
              <div className="p-8 rounded-3xl border border-dashed border-white/10 flex flex-col justify-center gap-3">
                <h3 className="text-2xl font-serif text-white/70">E convidados</h3>
                <p className="text-sm text-white/40">Novos preletores entram a cada ano.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Planos */}
        <section id="planos" className="py-32 px-8 scroll-mt-24">
          <div className="max-w-[1400px] mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
              <SectionTitle eyebrow="Planos">
                Escolha como <br />
                <span className="italic opacity-80">quer estudar</span>
              </SectionTitle>
              <Badge variant="outline" className="self-start md:self-auto border-spiritual-gold/40 text-spiritual-gold uppercase tracking-[0.3em] text-[10px] px-4 py-2">
                Valores em definição
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20">
              {planos.map((plano) => (
                <div
                  key={plano.name}
                  className={`p-10 rounded-3xl border flex flex-col gap-8 ${plano.highlight ? 'border-spiritual-gold/50 bg-spiritual-gold/5' : 'border-white/5 bg-white/5'}`}
                >
                  <div>
                    <h3 className="text-3xl font-serif">{plano.name}</h3>
                    <p className="text-sm text-white/40 mt-2">Valor em breve</p>
                  </div>
                  <ul className="flex flex-col gap-4">
                    {plano.items.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-white/70">
                        <Check className="w-4 h-4 text-spiritual-gold mt-0.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Button
                    asChild
                    variant={plano.highlight ? 'default' : 'outline'}
                    className="mt-auto rounded-full py-6 uppercase tracking-[0.2em] text-[11px] font-bold"
                  >
                    <a href="#lista-de-espera">Entrar na lista</a>
                  </Button>
                </div>
              ))}
            </div>

            <p className="text-sm text-white/40 mt-10 max-w-2xl">
              Prefere um curso só? Cada curso também pode ser feito avulso, com 10% de desconto em cada curso a mais.
            </p>
          </div>
        </section>

        {/* Lista de espera */}
        <section id="lista-de-espera" className="py-32 px-8 relative overflow-hidden bg-secondary/10 scroll-mt-24">
          <div className="absolute right-0 top-0 w-1/2 h-full bg-linear-to-l from-primary/5 to-transparent"></div>

          <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row items-center gap-20">
            <div className="lg:w-1/2">
              <h2 className="text-5xl md:text-7xl font-serif mb-8 leading-tight">
                As matrículas <br />
                <span className="italic opacity-80 text-spiritual-gold">abrem em breve</span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-12 max-w-lg">
                Deixe seu e-mail para saber primeiro quando a primeira turma abrir.
              </p>

              <form className="flex flex-col sm:flex-row gap-4 p-2 bg-background/40 border border-white/5 rounded-full max-w-xl backdrop-blur-3xl" onSubmit={(e) => e.preventDefault()}>
                <Input
                  type="email"
                  placeholder="seu@email.com"
                  className="flex-1 bg-transparent border-none outline-none px-6 py-4 text-sm font-medium focus-visible:ring-0"
                />
                <Button className="px-10 py-6 bg-spiritual-gold text-spiritual-dark font-bold uppercase tracking-widest text-[11px] rounded-full hover:bg-spiritual-sand transition-colors">
                  Avise-me
                </Button>
              </form>
            </div>

            <div className="lg:w-1/2 flex justify-center">
              <EscolaLogo stacked iconClassName="h-28 w-auto" className="text-spiritual-white" />
            </div>
          </div>
        </section>
      </main>

      <footer className="py-20 px-8 border-t border-white/5 bg-background">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex flex-col items-center md:items-start gap-4">
            <EscolaLogo iconClassName="h-9 w-auto" className="text-spiritual-white" />
            <p className="text-muted-foreground text-xs max-w-xs text-center md:text-left">
              Uma escola do Movimento Manjedoura.
            </p>
          </div>

          <div className="flex items-center gap-8">
            <Button variant="ghost" size="icon" asChild className="hover:text-spiritual-gold transition-colors">
              <a href="#"><Instagram className="w-5 h-5" /></a>
            </Button>
            <Button variant="ghost" size="icon" asChild className="hover:text-spiritual-gold transition-colors">
              <a href="#"><Youtube className="w-5 h-5" /></a>
            </Button>
            <Button variant="ghost" size="icon" asChild className="hover:text-spiritual-gold transition-colors">
              <a href="#"><Facebook className="w-5 h-5" /></a>
            </Button>
          </div>

          <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground/40">
            © 2026 • Escola Manjedoura
          </span>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
