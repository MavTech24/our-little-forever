
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'

function PageNavigation({ previous, next }) {
  return (
    <div className="fixed bottom-[calc(12px+env(safe-area-inset-bottom))] left-3 right-3 z-50">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 rounded-2xl border border-rose/40 bg-[#FFF9F5]/95 p-2.5 shadow-[0_8px_30px_rgba(184,107,122,0.22)] backdrop-blur-xl">

        {previous ? (
          <Link
            to={previous.path}
            className="group flex min-w-0 flex-1 items-center gap-2 rounded-xl px-2 py-2.5 text-charcoal transition-all duration-300 hover:bg-blush"
          >
            <ArrowLeft
              size={21}
              strokeWidth={2.2}
              className="shrink-0 text-deep-rose transition-transform group-hover:-translate-x-1"
            />

            <div className="min-w-0 text-left">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-deep-rose">
                Previous
              </p>

              <p className="truncate font-display text-base font-semibold">
                {previous.label}
              </p>
            </div>
          </Link>
        ) : (
          <div className="flex-1" />
        )}

        {next && (
          <Link
            to={next.path}
            className="group flex min-w-0 flex-1 items-center justify-end gap-2 rounded-xl bg-deep-rose px-3 py-2.5 text-white shadow-md shadow-deep-rose/20 transition-all duration-300 hover:bg-[#A95768] active:scale-[0.97]"
          >
            <div className="min-w-0 text-right">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/85">
                Continue to
              </p>

              <p className="truncate font-display text-base ">
                {next.label}
              </p>
            </div>

            <ArrowRight
              size={21}
              strokeWidth={2.2}
              className="shrink-0 transition-transform group-hover:translate-x-1"
            />
          </Link>
        )}

      </div>
    </div>
  )
}

export default PageNavigation
