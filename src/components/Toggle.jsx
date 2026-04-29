export default function Toggle({ on, onChange, label }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-black/[0.07] last:border-0">
      <span className="text-[14px] text-fe-text">{label}</span>
      <button
        onClick={onChange}
        className={`w-[46px] h-[28px] rounded-full relative transition-colors duration-200 flex-shrink-0 ${on ? 'bg-fe-green' : 'bg-gray-200'}`}
      >
        <span className={`absolute top-[3px] w-[22px] h-[22px] rounded-full bg-white shadow transition-all duration-200 ${on ? 'left-[21px]' : 'left-[3px]'}`} />
      </button>
    </div>
  )
}
