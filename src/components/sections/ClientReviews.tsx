import { useId, useState } from 'react'
import { Crown, Quote, Star } from 'lucide-react'
import { Reveal } from '@/components/Reveal'
import { cn } from '@/lib/utils'

interface Review {
  author: string
  initial: string
  avatarClass: string
  text: string
  topBadge?: boolean
}

const reviews: Review[] = [
  {
    author: '@erysonthiago',
    initial: 'E',
    avatarClass: 'bg-emerald-600',
    text: 'ja comprei o Manual. Vale a pena demais.',
  },
  {
    author: '@geizasobral2849',
    initial: 'G',
    avatarClass: 'bg-slate-700',
    text: 'O Manual é ótimo e fácil.',
    topBadge: true,
  },
  {
    author: '~Denis',
    initial: 'D',
    avatarClass: 'bg-emerald-800',
    text: 'Olá a todo mundo! Eu queria agradecer muito por vocês terem criado esse aplicativo "Manual 3.0", foi a melhor criação dos últimos tempos desde a invenção da roda!!!! Adorei!!! Antes eu estava prevendo que gastaria de 15 dias a 1 mês para preencher todo o SDBPF (Série de Documentos de Boas Práticas de Funcionamento), que é um documento extenso. Mas com o "Manual 3.0" consegui fazer tudo em apenas 3 dias!!! Foi realmente uma "mão-na-roda" e tornou a minha vida muito mais fácil!!! O que pareceria ser um "bicho-de-sete-cabeças" tornou-se uma tarefa muito célere e leve. Bem que a professora Liliana houvera sugerido em aulas "tira-dúvidas" que esperássemos o lançamento do "Manual 3.0" para preenchermos o SDBPF. Por isso, recomendo a todos os colegas de profissão que usem esse aplicativo e quero agradecer muito a vocês, Luiza e Prof. Liliana: muito obrigado pela iniciativa de criar esse aplicativo "Manual 3.0"!!!!! Ajudou demais!!!',
  },
]

const COLLAPSE_THRESHOLD = 220

function ReviewCard({ review }: { review: Review }) {
  const [expanded, setExpanded] = useState(false)
  const contentId = useId()
  const isLong = review.text.length > COLLAPSE_THRESHOLD

  return (
    <article className="relative h-full flex flex-col bg-slate-50/70 border border-slate-200/80 rounded-3xl p-6 sm:p-7 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.08)]">
      <Quote className="w-8 h-8 text-emerald-500/40 mb-4 shrink-0" aria-hidden="true" />

      <div
        className="flex items-center gap-0.5 mb-4"
        role="img"
        aria-label="Avaliação de 5 estrelas"
      >
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" aria-hidden="true" />
        ))}
      </div>

      <div className="flex-1">
        <p
          id={contentId}
          className={cn(
            'text-slate-700 text-base leading-relaxed',
            isLong && !expanded && 'line-clamp-6',
          )}
        >
          {review.text}
        </p>
        {isLong && (
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={contentId}
            onClick={() => setExpanded((v) => !v)}
            className="mt-3 text-sm font-bold text-emerald-700 hover:text-emerald-800 underline-offset-4 hover:underline rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
          >
            {expanded ? 'Ler menos' : 'Ler depoimento completo'}
          </button>
        )}
      </div>

      <div className="mt-6 pt-5 border-t border-slate-200/80 flex items-center gap-3">
        <div
          className={cn(
            'w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-base shrink-0 shadow-sm',
            review.avatarClass,
          )}
          aria-hidden="true"
        >
          {review.initial}
        </div>
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <span className="font-semibold text-slate-900 text-sm sm:text-base break-all">
            {review.author}
          </span>
          {review.topBadge && (
            <span className="inline-flex items-center gap-1 text-[11px] font-bold bg-red-600 text-white px-2 py-0.5 rounded-full shadow-sm">
              <Crown className="w-3 h-3" aria-hidden="true" />
              #1
            </span>
          )}
        </div>
      </div>
    </article>
  )
}

export function ClientReviews() {
  return (
    <section className="py-20 md:py-28 bg-white relative overflow-hidden" id="depoimentos">
      <div className="absolute -top-24 right-0 w-[500px] h-[300px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10 max-w-6xl">
        <Reveal className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-emerald-600/10 text-emerald-700 font-bold text-xs sm:text-sm mb-4 uppercase tracking-wider border border-emerald-600/15 shadow-sm">
            <Star className="w-4 h-4 text-emerald-600" aria-hidden="true" />
            <span>Depoimentos</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight">
            Quem já usou, recomenda
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            O que dizem os profissionais que já preencheram os documentos com o Manual.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-stretch">
          {reviews.map((review, index) => (
            <Reveal key={review.author} delay={index * 150} className="h-full">
              <ReviewCard review={review} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
