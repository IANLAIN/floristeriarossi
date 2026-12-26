import { Clock } from 'lucide-react'

interface BusinessHoursProps {
  hours: string[]
  visible?: boolean
  className?: string
}

/**
 * Componente preparado para mostrar horarios una vez confirmados por el negocio.
 * Mientras `visible` sea false no renderiza nada en el DOM.
 */
function BusinessHours({ hours, visible = false, className = '' }: BusinessHoursProps) {
  if (!visible || hours.length === 0) return null

  return (
    <div className={`flex flex-col items-center gap-1 text-xs text-neutral-600 sm:text-sm ${className}`}>
      <span className="inline-flex items-center gap-1.5 font-medium text-primary-dark">
        <Clock className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
        Horario de atención
      </span>
      <ul className="space-y-0.5 text-center">
        {hours.map((entry) => (
          <li key={entry}>{entry}</li>
        ))}
      </ul>
    </div>
  )
}

export default BusinessHours
