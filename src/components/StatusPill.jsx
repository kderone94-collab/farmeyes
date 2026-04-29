const STYLES = { urgent:'bg-fe-red-l text-fe-red-d', heat:'bg-fe-blue-l text-fe-blue-d', warn:'bg-fe-amber-l text-fe-amber-d', ok:'bg-fe-green-l text-fe-green-d', new:'bg-fe-green text-white' }
export default function StatusPill({ type, children, small }) {
  return (
    <span className={`inline-flex items-center rounded-full font-semibold ${small?'text-[10px] px-2 py-0.5':'text-[11px] px-2.5 py-1'} ${STYLES[type]||STYLES.ok}`}>
      {children}
    </span>
  )
}
