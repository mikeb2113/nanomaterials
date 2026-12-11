"use client";

import Link from "next/link";
import { useRef, useState } from "react";

type UploadedFile = {
  id: string;
  file: File;
};
export default function Home() {
  const ImageFileRegex = /^ix(\d{3})_iy(\d{3})\.\w+$/;
  let showExternalUrlInput=(false);
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const linkInputRef = useRef<HTMLInputElement>(null);
  const addFiles = (selectedFiles: FileList | null) => {
    if (!selectedFiles) return;
    const newFiles = Array.from(selectedFiles)
      .filter(file => ImageFileRegex.test(file.name))
      .map(file => ({
        id: crypto.randomUUID(),
        file: file
      }));
    setFiles(prev => [...prev, ...newFiles]);
  };
  const removeFile = (id: string) => {
    setFiles(prev => prev.filter(item => item.id !== id));
  };

  const toggleVisible = (id: string) => {
if(id.classList.contains('visible')){
console.log("visible!");
id.classList.remove('visible');
id.classList.add('invisible');
} else if(id.classList.contains('invisible')){
console.log("invisible!");
id.classList.remove('invisible');
id.classList.add('visible');
}
};

const acceptExternalFileFunction = async (id: string) => {
  const urlInput = document.getElementById(id);
  const fileUrl = urlInput.value.trim();

  if (!fileUrl) return;

  try {
    // 1. Fetch the external file
    const response = await fetch(fileUrl);
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    // 2. Convert the response into a Blob (binary data)
    const blob = await response.blob();

    // Optional: Turn the Blob into a standard JS File object
    const fileName = fileUrl.split('/').pop() || 'downloaded-file';
    const file = new File([blob], fileName, { type: blob.type });

    console.log('File ready:', file);
    
    // Example: Create a local preview URL (great for images/PDFs)
    // const previewUrl = URL.createObjectURL(file);

  } catch (error) {
    console.error('Failed to load external file:', error);
  }
}

  const formatSize = (bytes: number) => {
    if (bytes >= 1048576)
      return `${(bytes / 1048576).toFixed(2)} MB`;

    if (bytes >= 1024)
      return `${(bytes / 1024).toFixed(2)} KB`;

    return `${bytes} B`;
  };

  return (
<div className="h-full w-screen inline-flex flex-col justify-start items-start">
  <div className="self-stretch w-screen bg-[url('/landing_grid.webp')] bg-no-repeat bg-cover py-28 flex flex-col justify-start items-center gap-12">
    <div className="self-stretch w-screen flex flex-col justify-start items-center gap-8">
      <div className="self-stretch text-center justify-center text-black text-6xl font-bold font-['Inter'] leading-[70.40px]">2D Flake Image Upload</div>
      <div className="w-[729px] text-center justify-center text-black/60 text-2xl font-medium font-['Inter'] leading-9">The Center for Functional Nanomaterials</div>
    </div>
    <div className="size- flex content-center flex-col gap-6">
<div className="inline-flex justify-start items-center gap-4 flex-wrap">
<input
  ref={fileInputRef}
  type="file"
  multiple
  className="hidden"
  onChange={(e) => {
    addFiles(e.target.files);
    e.target.value = "";
  }}
/>

<button
  type="button"
  onClick={() => fileInputRef.current?.click()}
  className="px-4 py-3 bg-black rounded-xl
             flex justify-center flex-col items-center gap-2
             text-white text-lg font-medium"
>
Upload Local Images/Metadata
</button>
<input
ref={linkInputRef}
  type="url"
  multiple
  className="hidden"
  onChange={(e) => {
    addFiles(e.target.files);
    e.target.value = "";
  }}
/>
              <button 
onClick={() => toggleVisible(linkInputField)}
className="size- justify-center px-4 py-3 text-white rounded-xl outline outline-2 outline-offset-[-2px] outline-black/20 text-lg font-medium font-['Inter'] leading-7"
>
Upload External Images/Metadata
</button>

</div>
<div className="flex items-center flex-row gap-3 invisible" id="linkInputField">
            <label htmlFor="fileInputURL" className="text-center justify-center text-black text-2xl font-medium font-['Inter'] leading-8 pr-5 text-white">Input File Url</label>
            <input type="url" id="fileInputURL" className="flex-1 self-stretch bg-neutral-100/50 rounded-lg shadow-[1px_4px_4px_0px_rgba(0,0,0,0.25)] border border-black pl-3 py-2" placeholder="fileInputURL" />
              <button 
onClick={() => acceptExternalFileFunction('fileInputURL')}
className="size- justify-center px-4 py-3 text-white rounded-xl outline outline-2 outline-offset-[-2px] outline-black/20 text-lg font-medium font-['Inter'] leading-7 bg-black"
id="acceptExternalURL"
>
Enter
</button>
</div>
    </div>
  </div>
  <div className="self-stretch py-5 flex flex-col justify-start items-center overflow-hidden">
    <div className="w-[1066px] h-96 rounded-[20px] inline-flex justify-start items-start">
      <div className="w-9 self-stretch bg-cyan-800 rounded-tl-[20px] rounded-bl-[20px]" />
      <div className="flex-1 self-stretch pb-5 bg-cyan-500/20 rounded-tr-[20px] inline-flex flex-col justify-center items-center gap-5 overflow-hidden">
        <div className="self-stretch h-3 bg-lime-400 rounded-tr-[20px]" />
        <div className="self-stretch flex-1 px-5 inline-flex justify-start items-start gap-5 overflow-hidden">
          <div className="flex-1 self-stretch inline-flex flex-col justify-start items-start gap-6">
            <div className="self-stretch justify-center text-black text-4xl font-bold font-['Inter'] leading-10">Uploaded Images</div>
<div className="self-stretch flex-1 min-h-0 p-5
                bg-black/20 outline outline-1
                outline-offset-[-1px] outline-black
                overflow-y-auto">

  {files.length === 0 && (
    <div className="text-black/50 text-center py-5">
      No files selected
    </div>
  )}

  {files.map(({ id, file }) => (
    <div
      key={id}
      className="w-full min-h-8 flex items-center
                 justify-between gap-4 py-2
                 border-b border-black/20"
    >
      <span className="text-black font-medium truncate">
        {file.name}
      </span>

      <div className="flex items-center gap-4 shrink-0">

        <span className="text-black/60 text-sm">
          {formatSize(file.size)}
        </span>

        <button
          type="button"
          onClick={() => removeFile(id)}
          aria-label={`Remove ${file.name}`}
          className="size-6 bg-cyan-800 rounded-full
                     text-white flex items-center
                     justify-center hover:bg-red-700"
        >
          ×
        </button>

      </div>
    </div>
  ))}

              <div className="self-stretch h-fill overflow-hidden" id="gallery">
              </div>
            </div>

          </div>
        </div>
        <div className="w-40 px-4 py-3 bg-black rounded-xl flex flex-col justify-start items-end">
          <div className="self-stretch text-center justify-center text-white text-lg font-medium font-['Inter'] leading-7">Analyze Images</div>
        </div>
      </div>
    </div>
  </div>
  <div className="self-stretch px-16 py-5 inline-flex justify-between border-1 border-black items-center">
    <div className="size- flex justify-center items-center gap-8">
<a href="https://www.bnl.gov/world/" className="flex items-center">
 <img src="/bnl_logo_vertical_grayscale.svg"
      alt="Brookhaven National Lab Logo"
      className="h-12 w-auto object-contain hover:opacity-80 transition-opacity duration-300" />
</a>
      <div className="size- flex justify-start items-start gap-8">
        <Link className="justify-center text-black/60 text-xl font-medium font-['Inter'] underline leading-7" href="https://www.bnl.gov/cfn/">Center for Functional Nanomaterials</Link>
        <Link className="justify-center text-black/60 text-xl font-medium font-['Inter'] underline leading-7" href="https://www.bnl.gov/cfn/">Further Reading</Link>
      </div>
    </div>
  </div>
</div>
  );
}

