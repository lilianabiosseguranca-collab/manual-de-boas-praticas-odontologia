import { useEffect, useRef, useState } from 'react'
import { Smartphone, Monitor, RefreshCw, VolumeX } from 'lucide-react'
import { Reveal } from '@/components/Reveal'

const VERTICAL_VIDEO_ID = '-GaQLjrJlxM'
const HORIZONTAL_VIDEO_ID = 'xsVLtPCmacA'

function buildEmbedUrl(videoId: string) {
  const params = new URLSearchParams({
    autoplay: '1',
    mute: '1',
    loop: '1',
    playlist: videoId,
    controls: '0',
    modestbranding: '1',
    playsinline: '1',
    rel: '0',
  })
  return `https://www.youtube-nocookie.com/embed/${videoId}?${params.toString()}`
}

function useNearViewport(rootMargin = '300px') {
  const ref = useRef<HTMLDivElement>(null)
  const [isNear, setIsNear] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsNear(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0, rootMargin: `0px 0px ${rootMargin} 0px` },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [rootMargin])

  return { ref, isNear }
}

export function AppShowcase() {
  const { ref, isNear } = useNearViewport()

  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-slate-50 via-white to-slate-50 relative overflow-hidden">
      {/* Soft decorative accents, como nas demais seções */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-32 right-10 w-[500px] h-[300px] bg-[#2b6cb0]/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10 max-w-6xl">
        <Reveal className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-emerald-600/10 text-emerald-700 font-bold text-xs sm:text-sm mb-4 uppercase tracking-wider border border-emerald-600/15 shadow-sm">
            <Smartphone className="w-4 h-4 text-emerald-600" />
            <span>Feito para o dia a dia da clínica</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight">
            Conheça o aplicativo
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            O Manual de Boas Práticas também acompanha um aplicativo, criado pela nossa equipe para
            facilitar a rotina de quem cuida da clínica.
          </p>
        </Reveal>

        <Reveal delay={150}>
          <div ref={ref} className="max-w-4xl mx-auto">
            {/* Mobile: vídeo vertical (9:16) */}
            <div className="sm:hidden flex justify-center">
              <div className="relative w-full max-w-[300px]">
                <div className="absolute -inset-4 bg-gradient-to-tr from-emerald-500/15 to-sky-400/10 rounded-[2.5rem] blur-xl opacity-60" />
                <div className="relative rounded-[1.75rem] bg-slate-900 p-2.5 shadow-2xl border border-slate-700/60">
                  <div className="relative rounded-[1.1rem] overflow-hidden aspect-[9/16] bg-black">
                    {isNear ? (
                      <iframe
                        src={buildEmbedUrl(VERTICAL_VIDEO_ID)}
                        title="Vídeo de apresentação do aplicativo — versão vertical"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        loading="lazy"
                        className="absolute inset-0 w-full h-full"
                      />
                    ) : (
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-slate-900 text-slate-400">
                        <Smartphone className="w-8 h-8" />
                        <span className="text-xs font-medium">Vídeo do aplicativo</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Desktop: vídeo horizontal (16:9) */}
            <div className="hidden sm:block">
              <div className="relative rounded-3xl bg-white border border-slate-200/80 shadow-[0_12px_40px_rgb(0,0,0,0.06)] overflow-hidden p-4 sm:p-6">
                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-emerald-500 via-sky-500 to-emerald-500" />
                <div className="relative rounded-2xl overflow-hidden aspect-video bg-black shadow-inner">
                  {isNear ? (
                    <iframe
                      src={buildEmbedUrl(HORIZONTAL_VIDEO_ID)}
                      title="Vídeo de apresentação do aplicativo — versão horizontal"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      loading="lazy"
                      className="absolute inset-0 w-full h-full"
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-slate-900 text-slate-400">
                      <Monitor className="w-8 h-8" />
                      <span className="text-xs font-medium">Vídeo do aplicativo</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={250} className="mt-10 md:mt-12">
          <div className="max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-center">
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <VolumeX className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>O vídeo roda automaticamente e sem som</span>
            </div>
            <div className="hidden sm:block w-1 h-1 rounded-full bg-slate-300" aria-hidden="true" />
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <RefreshCw className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="text-left sm:text-center">
                Assista no seu ritmo — a imagem se repete em loop
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
