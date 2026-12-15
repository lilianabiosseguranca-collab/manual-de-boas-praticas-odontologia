import { Star } from 'lucide-react'
import { Reveal } from '@/components/Reveal'
import { FeaturedReview } from '@/components/sections/FeaturedReview'
import geizaReviewImg from '@/assets/captura-de-tela-2026-11-04-as-21.03.41-72403.png'

interface Review {
  src: string
  alt: string
  // Frase de destaque exibida acima do print; a parte `accent` recebe grifo verde-esmeralda.
  highlight: { before: string; accent: string; after: string }
}

// Prints originais dos depoimentos (capturas reais), exibidos inteiros, sem corte.
const reviews: Review[] = [
  {
    src: 'https://dagtlwojkqyivnjgveda.supabase.co/storage/v1/object/public/message-attachments/75d80f4e-1ecd-46a4-be18-c1106166646a/captura-de-tela-2026-11-09-as-20.13.47-fa3ad.png',
    alt: 'Print original do depoimento de @erysonthiago: "ja comprei o Manual. Vale a pena demais."',
    highlight: { before: '', accent: 'Excelente custo-benefício', after: '' },
  },
  {
    src: geizaReviewImg,
    alt: 'Print original do depoimento de @geizasobral2849: "Esse curso do Manual é maravilhoso. Conseguindo fazer a papelada."',
    highlight: { before: '', accent: 'Facilidade na implementação', after: '' },
  },
  {
    src: 'https://dagtlwojkqyivnjgveda.supabase.co/storage/v1/object/public/message-attachments/75d80f4e-1ecd-46a4-be18-c1106166646a/depoimento-manual-whatsapp-grifado-24b42.png',
    alt: 'Print original do depoimento de Denis enviado pelo WhatsApp, elogiando o Manual 3.0',
    highlight: {
      before: 'Ele fez em apenas ',
      accent: '3 dias',
      after: ' toda a documentação exigida pela RDC — o segredo é o nosso app do Manual 3.0',
    },
  },
]

function ReviewImage({ review }: { review: Review }) {
  return (
    <div className="flex flex-1 flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_10px_30px_-12px_rgba(0,0,0,0.08)]">
      <p className="px-5 pt-5 pb-4 sm:px-6 sm:pt-6 font-serif text-lg sm:text-xl md:text-2xl font-bold text-slate-900 leading-snug">
        {review.highlight.before}
        {review.highlight.accent && (
          <mark className="rounded bg-emerald-200/70 px-1 box-decoration-clone text-slate-900">
            {review.highlight.accent}
          </mark>
        )}
        {review.highlight.after}
      </p>
      {/* Área do print ocupa o espaço restante do card, sem cortar a imagem. */}
      <div className="flex flex-1 items-center bg-slate-50">
        <img
          src={review.src}
          alt={review.alt}
          loading="lazy"
          decoding="async"
          className="block w-full h-auto object-contain"
        />
      </div>
    </div>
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

        <FeaturedReview />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-stretch">
          {/* Coluna dos dois prints menores (Eryson e Geiza), um abaixo do outro */}
          <div className="flex flex-col gap-6 md:gap-8">
            {reviews.slice(0, 2).map((review, index) => (
              <Reveal key={review.src} delay={index * 150} className="flex flex-1 flex-col">
                <ReviewImage review={review} />
              </Reveal>
            ))}
          </div>

          {/* Coluna do Denis (print maior): primeira no mobile e no desktop (esquerda). */}
          <div className="flex flex-col gap-6 md:gap-8 order-first">
            {reviews.slice(2).map((review) => (
              <Reveal key={review.src} delay={300} className="flex flex-1 flex-col">
                <ReviewImage review={review} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
