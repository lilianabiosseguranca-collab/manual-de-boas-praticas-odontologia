import { Reveal } from '@/components/Reveal'

// Trechos de uma fala: `hl` marca o que a arte de referência grifava.
interface Segment {
  text: string
  hl?: boolean
}

const quotes: Segment[][] = [
  [
    { text: 'Estava já a ' },
    { text: 'mais de 2 anos tentando regularizar o consultório', hl: true },
    { text: ' junto à prefeitura,' },
  ],
  [
    { text: 'então resolvi comprar os cursos,', hl: true },
    { text: ' fiz e em uma semana já havia terminado todos os meus POPs.' },
  ],
  [
    { text: 'Agendei a vigilância sanitária', hl: true },
    { text: ' para uma semana depois e para a minha felicidade ' },
    { text: 'foi aprovado de primeira, sem alterações ou ajustes.', hl: true },
  ],
  [
    { text: 'Como estávamos já em 2025 e se discutia a nova determinação, ' },
    { text: 'já fiz tudo conforme a nova lei', hl: true },
    { text: ' e minha fiscal já colocou na licença os novos ajustes.' },
  ],
]

function renderSegments(segments: Segment[]) {
  return segments.map((segment, index) =>
    segment.hl ? (
      <mark
        key={index}
        className="rounded bg-emerald-200/70 px-1 font-bold text-slate-900 box-decoration-clone"
      >
        {segment.text}
      </mark>
    ) : (
      <span key={index}>{segment.text}</span>
    ),
  )
}

export function FeaturedReview() {
  return (
    <Reveal className="mb-12 md:mb-16">
      <article className="rounded-3xl border border-emerald-600/20 bg-slate-50 p-5 sm:p-8 md:p-10 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.08)]">
        <header>
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 leading-tight tracking-tight">
            <span className="block">2 anos tentando.</span>
            <span className="block">1 semana para resolver.</span>
            <span className="block text-emerald-600">Aprovado de primeira.</span>
          </h3>
        </header>

        <div className="mt-6 md:mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
          {quotes.map((segments, index) => (
            <blockquote
              key={index}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 text-base sm:text-lg leading-relaxed text-slate-800 shadow-sm"
            >
              <p>{renderSegments(segments)}</p>
            </blockquote>
          ))}
        </div>

        <p className="mt-6 text-sm sm:text-base text-slate-500">
          Depoimento real de quem fez os cursos
        </p>
      </article>
    </Reveal>
  )
}
