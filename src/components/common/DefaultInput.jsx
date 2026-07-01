export default function DefaultInput({
  title,
  placeholder = "Digite...",
  type = "text",
  value, // <-- AQUI
  onChange, // <-- AQUI
  className,
  ...props
}) {
  return (
    <div className="flex flex-col">
      {title && <p className="ml-1 text-[#3F3F37] font-bold">{title}</p>}

      <input
        placeholder={placeholder}
        type={type}
        value={value}
        onChange={onChange}
        className={` rounded-md shadow-2xl bg-[#e3e3c7] w-[200px] h-10 pl-3 border-2 border-[#878472] focus:border-[#DE541E] ${className}`}
        {...props}
      />
    </div>
  );
}
