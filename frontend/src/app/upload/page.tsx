"use client";

import Link from "next/link";
import { useRef, useState, ChangeEvent } from "react";
import axios from 'axios';
import { useFiles } from "files-sdk/react";
import { FileUpload } from './components/FileUpload';

type UploadedFile = {
  id: string;
  file: File;
  progress: number;
  status: "uploading" | "complete" | "failed";
};

export default function Home() {
//Begin file upload code
const [file, setFile] = useState<File | null>(null);
const [status, setStatus] = useState<UploadStatus>('idle');
const [uploadProgress, setUploadProgress] = useState(0);

function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
console.log("in file change!");
 if (e.target.files) {
 setFile(e.target.files[0]);
 }
console.log("file change success! exiting...");
}

async function handleFileUpload(e) {
console.log("handling!");
  if (!file){
	console.log("no file!");
	return;
}

  setStatus('uploading');
  setUploadProgress(0);

  const formData = new FormData();
  formData.append('file', file);

  try {
    await axios.post('https://httpbin.org/post', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress: (progressEvent) => {
        const progress = progressEvent.total
          ? Math.round((progressEvent.loaded * 100) / progressEvent.total)
          : 0;
        setUploadProgress(progress);
      },
    });

    setStatus('success');
    setUploadProgress(100);
  } catch {
    setStatus('error');
    setUploadProgress(0);
  }
}

//Existing code below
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

  return (
<div className="h-full w-screen inline-flex flex-col justify-start items-start">
  <div className="self-stretch w-screen bg-[url('/landing_grid.webp')] bg-no-repeat bg-cover py-28 flex flex-col justify-start items-center gap-12">
    <div className="self-stretch w-screen flex flex-col justify-start items-center gap-8">
      <div className="self-stretch text-center justify-center text-black text-6xl font-bold font-['Inter'] leading-[70.40px]">2D Flake Image Upload</div>
      <div className="w-[729px] text-center justify-center text-black/60 text-2xl font-medium font-['Inter'] leading-9">The Center for Functional Nanomaterials</div>
    </div>
    <div className="size- flex content-center flex-col gap-6">
<FileUpload />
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

