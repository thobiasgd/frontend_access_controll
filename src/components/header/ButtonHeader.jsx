export default function ButtonHeader({ text, ...props }) {
  return (
    <div>
      <button
        className="cursor-pointer text-[#3f3f37] p-5
          border border-transparent active:border active:text-[#DE541E]
          transition-all duration-300
          hover:-translate-y-0.5 hover:shadow-md active:translate-y-0"
        {...props}
      >
        {text}
      </button>
    </div>
  );
}
