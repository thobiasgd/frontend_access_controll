import { useId } from "react";

export default function DefaultHourSelector({
  title,
  value,
  onChange = () => {},
  className = "",
}) {
  const id = useId();

  // Normaliza valor vazio para não quebrar o input time
  const safeValue = value && /^\d{2}:\d{2}$/.test(value) ? value : "";

  function handleChange(e) {
    const v = e.target.value;
    // garante formato HH:MM
    if (/^\d{2}:\d{2}$/.test(v)) {
      onChange(v);
    } else {
      onChange(""); // reset preventivo
    }
  }

  return (
    <div className="flex flex-col w-[200px]">
      {title && (
        <label htmlFor={id} className="ml-1 mb-1 text-[#3F3F37] font-bold">
          {title}
        </label>
      )}

      <input
        id={id}
        type="time"
        value={safeValue}
        onChange={handleChange}
        className={`
          rounded-lg
          bg-[#ECECD9]
          border border-[#878472]
          shadow-md
          px-3
          h-10
          text-[#3F3F37]
          outline-none
          focus:border-[#DE541E]
          focus:ring-2
          focus:ring-[#DE541E]/30
          hover:bg-[#e3e3c7]
          transition-all
          ${className}
        `}
      />
    </div>
  );
}
