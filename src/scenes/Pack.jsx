/** A box of medicine as it stands on a shelf */
export default function Pack({ name, kind, colour }) {
  return (
    <span className="pack" style={{ '--c': colour }} aria-hidden="true">
      <span className="pack-face"><b>{name}</b><small>{kind}</small></span>
    </span>
  )
}
