export default function Toast({ visible, msg }) {
  return (
    <div className={`fixed bottom-20 left-1/2 -translate-x-1/2 bg-fe-text text-white text-[13px] font-medium rounded-full px-5 py-2.5 z-[200] transition-all duration-250 pointer-events-none whitespace-nowrap max-w-[340px] text-center
      ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
      {msg}
    </div>
  )
}
