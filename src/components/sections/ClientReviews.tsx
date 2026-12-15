import { Star } from 'lucide-react'
import { Reveal } from '@/components/Reveal'
import geizaReviewImg from '@/assets/captura-de-tela-2026-11-04-as-21.03.41-72403.png'

interface Review {
  src: string
  alt: string
}

// Prints originais dos depoimentos (capturas reais), exibidos inteiros, sem corte.
const reviews: Review[] = [
  {
    src: 'https://dagtlwojkqyivnjgveda.supabase.co/storage/v1/object/public/message-attachments/75d80f4e-1ecd-46a4-be18-c1106166646a/captura-de-tela-2026-11-09-as-20.13.47-fa3ad.png',
    alt: 'Print original do depoimento de @erysonthiago: "ja comprei o Manual. Vale a pena demais."',
  },
  {
    src: geizaReviewImg,
    alt: 'Print original do depoimento de @geizasobral2849: "Esse curso do Manual é maravilhoso. Conseguindo fazer a papelada."',
  },
  {
    src: 'https://dagtlwojkqyivnjgveda.supabase.co/storage/v1/object/public/message-attachments/75d80f4e-1ecd-46a4-be18-c1106166646a/depoimento-manual-whatsapp-grifado-24b42.png',
    alt: 'Print original do depoimento de Denis enviado pelo WhatsApp, elogiando o Manual 3.0',
  },
]

function ReviewImage({ review }: { review: Review }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_10px_30px_-12px_rgba(0,0,0,0.08)]">
      <img
        src={review.src}
        alt={review.alt}
        loading="lazy"
        decoding="async"
        className="block w-full h-auto object-contain"
      />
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-start">
          {/* Coluna esquerda: os dois prints menores, um abaixo do outro */}
          <div className="flex flex-col gap-6 md:gap-8">
            {reviews.slice(0, 2).map((review, index) => (
              <Reveal key={review.src} delay={index * 150}>
                <ReviewImage review={review} />
              </Reveal>
            ))}
          </div>

          {/* Coluna direita (desktop): o print maior (Denis). No mobile ele vem primeiro na pilha. */}
          <div className="flex flex-col gap-6 md:gap-8 order-first md:order-last">
            {reviews.slice(2).map((review) => (
              <Reveal key={review.src} delay={300}>
                <ReviewImage review={review} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
