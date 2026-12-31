import { useId } from 'react'

/** A brass key fob with its key. The colours are given here, so it can hang anywhere */
export default function Key({ no }) {
  const id = useId().replaceAll(':', '')
  return (
    <svg className="key" viewBox="0 0 106 168" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f7dea3" /><stop offset=".5" stopColor="#dcae52" /><stop offset="1" stopColor="#b5822c" /></linearGradient>
      </defs>
      <circle cx="53" cy="17" r="13" fill="none" stroke="#c9a04a" strokeWidth="4" />
      <g transform="rotate(16 53 30)">
        <circle cx="53" cy="44" r="13" fill="none" stroke="#a9adb8" strokeWidth="7" />
        <path d="M49 56h8v92l-4 6-4-6zM57 122h13v8H57zM57 136h10v8H57z" fill="#a9adb8" />
        <path d="M49 56h3v90h-3z" fill="#d9dce3" />
      </g>
      <path d="M53 26c22 0 38 14 38 34 0 25-18 47-38 47S15 85 15 60c0-20 16-34 38-34z" fill={`url(#${id})`} stroke="#8a611b" strokeWidth="1.5" />
      <path d="M53 32c18 0 32 11 32 28 0 21-15 40-32 40S21 81 21 60c0-17 14-28 32-28z" fill="none" stroke="#8a611b" strokeOpacity=".45" />
      <circle cx="53" cy="38" r="4" fill="#2b1021" />
      <text x="53" y="75" textAnchor="middle" fontSize="26" fontWeight="700" fill="#3a2604">{no}</text>
    </svg>
  )
}
