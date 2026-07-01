import { ArrowDownCircle } from "lucide-react";
import { useEffect, useRef, useState, useId } from "react";

export default function DefaultDropdown({
  title,
  options = [],
  type = "default", // "default" (single) ou "multiple"
  value,
  onChange = () => {},
  handleOpenDropdown = () => {},
}) {
  const [open, setOpen] = useState(false);
  const [openUpwards, setOpenUpwards] = useState(false);
  const ref = useRef(null);
  const groupName = useId(); // nome único para o grupo de radios

  const isMultiple = type === "multiple";

  // ---------- NORMALIZAÇÃO DOS VALUES ----------
  const singleValue = !isMultiple ? (value != null ? String(value) : "") : "";

  const multiValue = isMultiple
    ? Array.isArray(value)
      ? value.map((v) => String(v))
      : []
    : [];

  const normalizedOptions = options.map((opt) => ({
    ...opt,
    value: String(opt.value),
  }));

  // ---------- LABEL DO BOTÃO ----------
  function getDisplayLabel() {
    if (!normalizedOptions || normalizedOptions.length === 0)
      return "Selecione...";

    if (!isMultiple) {
      const selected = normalizedOptions.find(
        (opt) => opt.value === singleValue
      );
      return selected ? selected.label : "Selecione...";
    }

    if (multiValue.length === 0) return "Selecione...";

    if (multiValue.length === 1) {
      const found = normalizedOptions.find(
        (opt) => opt.value === multiValue[0]
      );
      return found ? found.label : "1 selecionado";
    }

    return `${multiValue.length} selecionados`;
  }

  // ---------- CLIQUES ----------
  function selectSingle(optionValue) {
    onChange(optionValue);
    setOpen(false);
  }

  function selectMultiple(optionValue) {
    const v = String(optionValue);

    let newValue;
    if (multiValue.includes(v)) {
      newValue = multiValue.filter((x) => x !== v);
    } else {
      newValue = [...multiValue, v];
    }

    onChange(newValue);
  }

  // ---------- ABRIR/FECHAR ----------
  function toggleDropdown() {
    const newOpen = !open;
    setOpen(newOpen);

    if (newOpen && ref.current) {
      setTimeout(() => {
        const rect = ref.current.getBoundingClientRect();
        const spaceBelow = window.innerHeight - rect.bottom;
        setOpenUpwards(spaceBelow < 200);
      }, 10);
    }
  }

  // Carregamento preguiçoso (lazy load)
  useEffect(() => {
    if (open) handleOpenDropdown();
  }, [open, handleOpenDropdown]);

  // ---------- RENDER ----------
  return (
    <div className="flex flex-col relative" ref={ref}>
      {title && <p className="ml-1 text-[#3F3F37] font-bold">{title}</p>}

      <button
        type="button"
        onClick={toggleDropdown}
        className="rounded-md shadow-2xl bg-[#e3e3c7] w-[200px] h-10 
                   pl-3 pr-2 border-2 border-[#878472] text-left text-[#878472]
                   flex items-center justify-between"
      >
        {getDisplayLabel()}
        <ArrowDownCircle />
      </button>

      {open && normalizedOptions.length > 0 && (
        <div
          className={`absolute w-[200px] bg-[#e3e3c7] border border-[#878472] p-2 
                      max-h-48 overflow-y-auto z-50
                      ${openUpwards ? "bottom-full mb-2" : "top-full mt-1"}`}
        >
          <ul className="flex flex-col gap-2">
            {normalizedOptions.map((opt) => {
              const isChecked = isMultiple
                ? multiValue.includes(opt.value)
                : singleValue === opt.value;

              return (
                <li key={opt.value} className="flex items-center gap-2">
                  {isMultiple ? (
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => selectMultiple(opt.value)}
                      className="w-4 h-4 rounded-sm accent-[#DE541E] cursor-pointer"
                    />
                  ) : (
                    <input
                      type="radio"
                      name={groupName}
                      checked={isChecked}
                      onChange={() => selectSingle(opt.value)}
                      className="cursor-pointer"
                    />
                  )}

                  <label
                    className="hover:underline cursor-pointer"
                    onClick={() =>
                      isMultiple
                        ? selectMultiple(opt.value)
                        : selectSingle(opt.value)
                    }
                  >
                    {opt.label}
                  </label>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
