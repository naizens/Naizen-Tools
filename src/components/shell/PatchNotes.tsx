import { memo } from 'react'
import { ChevronRight } from 'lucide-react'
import Modal from '@/components/ui/Modal'
import { ENTRIES } from './patchNotes.data'

interface Props {
  onClose: () => void
}

export default memo(function PatchNotes({ onClose }: Props) {
  return (
    <Modal
      title="Patch Notes"
      onClose={onClose}
      footer={<span className="text-xs font-mono text-muted/20">ESC to close</span>}
    >
      <div className="px-5 py-4 space-y-6">
        {ENTRIES.map((entry) => (
          <div key={entry.version}>
            <div className="flex items-baseline gap-3 mb-4">
              <span className="text-sm font-mono font-bold text-muted/80">v{entry.version}</span>
              <span className="text-xs font-mono text-muted/30">{entry.date}</span>
            </div>

            {entry.sections.map((section) => (
              <div key={section.label} className="space-y-2">
                <p className={`text-xs font-mono font-semibold uppercase tracking-wider ${section.color} opacity-70`}>
                  {section.label}
                </p>
                <ul className="space-y-1.5">
                  {section.items.map((item) => {
                    const [title, ...rest] = item.split(' — ')
                    return (
                      <li key={item} className="flex items-start gap-1.5 text-xs font-mono">
                        <ChevronRight size={12} className="mt-px text-muted/20 shrink-0" />
                        <span className="text-muted/60 leading-relaxed">
                          {rest.length > 0 ? (
                            <>
                              <span className="text-muted/80">{title}</span>
                              {' — '}
                              {rest.join(' — ')}
                            </>
                          ) : (
                            title
                          )}
                        </span>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </div>
        ))}
      </div>
    </Modal>
  )
})
