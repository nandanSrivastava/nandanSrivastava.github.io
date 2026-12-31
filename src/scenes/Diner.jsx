import { useRef } from 'react'
import { useProgress } from '../lib/scroll'
import Service from './Service'

/** A restaurant whose shutter goes up as you arrive */
export default function Diner() {
  const shop = useRef(null)
  useProgress(shop)
  return (
    <div className="wrap">
      <div className="diner" ref={shop}>
        <p className="diner-sign"><span>Spice Garden</span></p>
        <div className="awning" aria-hidden="true" />
        <div className="diner-room">
          <Service />
          <div className="shutter" aria-hidden="true" />
        </div>
        <div className="diner-step" aria-hidden="true" />
      </div>
    </div>
  )
}
