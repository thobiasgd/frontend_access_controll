export default function DefaultButton({ title, handleOnClick }) {
  return (
    <div className="flex flex-col">
      <p className="opacity-0 select-none">.</p>

      <button
        onClick={handleOnClick}
        className="
          flex cursor-pointer rounded-md
          bg-[#3f3f37] text-slate-200 
          p-3 w-[200px] h-10 items-center justify-center
          /* EFEITO NEU */
          shadow-[3px_3px_0px_#DE541E]
          transition-all
          hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px]
          active:translate-x-[3px] active:translate-y-[3px]
        "
      >
        {title}
      </button>
    </div>
  );
}
