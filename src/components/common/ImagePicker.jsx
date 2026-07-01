import { useRef, useState } from "react";
import { Image as IconImage } from "lucide-react";

export default function ImagePicker({ title = "Foto do Usuário", onChange }) {
  const fileInputRef = useRef(null);
  //const [preview, setPreview] = useState(null);
  const [fileName, setFileName] = useState("");

  function openPicker() {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  }

  function handleFile(e) {
    const file = e.target.files[0];
    if (!file) return;

    setFileName(file.name);

    // PREVIEW
    /* const url = URL.createObjectURL(file);
    setPreview(url); */

    // LEITURA + REDIMENSIONAMENTO PARA BASE64
    const reader = new FileReader();
    reader.onload = () => {
      const img = new window.Image();

      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = 400;
        canvas.height = 800;

        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, 400, 800);

        const resizedBase64 = canvas.toDataURL("image/jpeg", 0.7);

        onChange &&
          onChange({
            base64: resizedBase64,
          });
      };

      img.src = reader.result;
    };

    reader.readAsDataURL(file);
  }

  return (
    <div className="flex flex-col">
      <p className="ml-1 text-[#3F3F37] font-bold">{title}</p>

      <div
        onClick={openPicker}
        className="rounded-md shadow-2xl bg-[#e3e3c7] w-[200px] h-10 
                 pl-3 pr-2 border-2 border-[#878472] text-[#878472]
                 cursor-pointer flex justify-between items-center"
      >
        {fileName || "Selecione…"} <IconImage />
      </div>

      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        onChange={handleFile}
        className="hidden"
      />

      {/* {preview && (
        <img
          src={preview}
          alt="Preview"
          className="w-24 h-24 mt-3 rounded-md object-cover border"
        />
      )} */}
    </div>
  );
}
