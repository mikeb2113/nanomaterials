import { useState,useRef,ChangeEvent } from 'react';
import { FileImage,X,Upload,Trash2, FileIcon  } from 'lucide-react';
import axios from 'axios';

type FileWithProgress = {
id: string;
file: File;
progress: number;
uploaded: boolean;
};

export function FileUpload(){
const [files, setFiles] = useState<FileWithProgress[]>([]);
const [uploading, setUploading] = useState(false);

const inputRef = useRef<HTMLInputElement>(null);


type OverallProgressProps = {
  files: FileWithProgress[];
};

function OverallProgress({ files }: OverallProgressProps) {
  if (files.length === 0) return null;

  const totalBytes = files.reduce(
    (total, file) => total + file.file.size,
    0
  );

  const uploadedBytes = files.reduce(
    (total, file) =>
      total + (file.file.size * file.progress) / 100,
    0
  );

  const progress =
    totalBytes > 0
      ? Math.round((uploadedBytes / totalBytes) * 100)
      : 0;

  const completed = files.filter(
    (file) => file.uploaded
  ).length;

  return (
    <div className="space-y-3 rounded-xl bg-grayscale-700 p-4">
      <div className="flex justify-between items-center">
        <span className="font-semibold">
          Overall Upload Progress
        </span>
        <span className="font-semibold">
          {progress}%
        </span>
      </div>

      <ProgressBar progress={progress} />

      <div className="flex justify-between text-sm text-grayscale-400">
        <span>
          {completed} / {files.length} files completed
        </span>
        <span>
          {formatFileSize(uploadedBytes)} / {formatFileSize(totalBytes)}
        </span>
      </div>
    </div>
  );
}


function handleFileSelect(e: ChangeEvent<HTMLInputElement>){
console.log("selected: ");
console.log(e);
console.log("target files:");
console.log(e.target.files);
if (!e.target.files?.length){
console.log("ERROR: No files input!");
return;
}

const newFiles = Array.from(e.target.files).map((file) => ({
file,
progress: 0,
uploaded: false,
id:file.name,
}));

newFiles.forEach((value,key) => {
console.log(`${key}: ${value.file}`);
});

setFiles([...files,...newFiles]);

if(inputRef.current){
inputRef.current.value = '';
}

}

const API_URL = process.env.NEXT_PUBLIC_API_URL;


async function handleUpload() {
  if (files.length === 0 || uploading) return;

  setUploading(true);

const CONCURRENT_UPLOADS = Math.max(
  5,
  Number(process.env.NEXT_PUBLIC_CONCURRENT_UPLOADERS) || 10
);
  let nextIndex = 0;

  async function uploadWorker() {
    while (nextIndex < files.length) {
      const currentIndex = nextIndex++;
      const fileWithProgress = files[currentIndex];

      const formData = new FormData();
      formData.append("files", fileWithProgress.file);

      try {
        await axios.post(
          "http://localhost:8000/upload-multiple/simple",
          formData,
          {
            onUploadProgress: (progressEvent) => {
              const progress = Math.round(
                (progressEvent.loaded * 100) /
                (progressEvent.total || 1)
              );

              setFiles((prevFiles) =>
                prevFiles.map((file) =>
                  file.id === fileWithProgress.id
                    ? { ...file, progress }
                    : file
                )
              );
            },
          }
        );

        setFiles((prevFiles) =>
          prevFiles.map((file) =>
            file.id === fileWithProgress.id
              ? { ...file, uploaded: true, progress: 100 }
              : file
          )
        );

      } catch (error) {
        console.error(
          `Failed to upload ${fileWithProgress.file.name}:`,
          error
        );
      }
    }
  }

  try {
    const workers = Array.from(
      { length: Math.min(CONCURRENT_UPLOADS, files.length) },
      () => uploadWorker()
    );

    await Promise.all(workers);
  } finally {
    setUploading(false);
  }
}


function removeFile(id:string) {
setFiles((prevFiles) => prevFiles.filter((file)=>file.id!==id));
}

function handleClear(){
setFiles([]);
}

return(
<div className="flex flex-col gap-4">
		<div className="flex gap-2">
			<FileInput 
			inputRef={inputRef}
			disabled={uploading}
			onFileSelect={handleFileSelect}
			/>
		</div>
    <OverallProgress files={files} />
<ActionButtons disabled={uploading} onUpload={handleUpload} onClear={handleClear}/>
<FileList files={files} onRemove={removeFile} uploading={uploading}/>
</div>
);
}

type FileInputProps = {
inputRef: React.RefObject<HTMLInputElement>;
disabled: boolean;
onFileSelect: (e: ChangeEvent<HTMLInputElement>) => void;
};

function FileInput({inputRef,disabled,onFileSelect}: FileInputProps){
return(
<>
<input
type="file"
ref={inputRef}
onChange={onFileSelect}
multiple
className="hidden"
id="file-upload"
disabled={disabled}
/>
<label
htmlFor="file-upload"
className="size- px-4 py-3 bg-black rounded-xl flex justify-center items-center gap-2 text-center justify-center text-white text-lg font-medium font-['Inter'] leading-7"
>
Select Files
</label>
</>
);
}

type ActionButtonsProps = {
disabled: boolean;
onUpload: () => void;
onClear: () => void;
};

function ActionButtons({onUpload,onClear,disabled}:ActionButtonsProps){
return(
<>
<button 
onClick={onUpload}
disabled={disabled}
className="flex items-center gap-2"
>
<Upload size={18}/>
Upload
</button>
<button
onClick={onClear}
className="flex items-center gap-2"
disabled={disabled}
>
<Trash2 size={18}/>
Clear All
</button>
</>
);
}

type FileListProps = {
files: FileWithProgress[];
onRemove: (id:string) => void;
uploading: boolean;
};

function FileList({files,onRemove,uploading}: FileListProps){
if(files.length===0){
console.log("ERROR: No files found!");
return null;
}

return(
<div className="space-y-2">
<h3 className="font-semibold">Files:</h3>
	<div className="space-y-2">
{
files.map((file) => (
<FileItem
key={file.id}
file={file}
onRemove={onRemove}
uploading={uploading}
/>
))}
	</div>
</div>
);
}

type FileItemProps = {
	file:FileWithProgress;
	onRemove: (id: string) => void;
	uploading: boolean;
};

function FileItem({file,onRemove,uploading}: FileItemProps){
const Icon = getFileIcon(file.file.type);

return (
<div className="space-y-2 rounded-md bg-grayscale-700 p-4">
	<div className="flex items-start justify-between">
		<div className="flex items-center gap-3">
			<Icon size={40} className="text-primary-500"/>
				<div className="flex flex-col">
					<span className="font-medium">{file.file.name}</span>
						<div className="flex items-center gap-2 text-xs text-grayscale-400">
							<span>{formatFileSize(file.file.size)}</span>
							<span>*</span>
							<span>{file.file.type || 'Unknown type'}</span>
						</div>
				</div>
		</div>
{!uploading && (
<button onClick={() => onRemove(file.id)} className="bg-none p-0">
<X size={16} className="text-white"/>
</button>
)}
	</div>
<div className="text-right text-xs">
{file.uploaded ? 'Completed' : `${Math.round(file.progress)}%`}
</div>
<ProgressBar progress={file.progress}/>
</div>
);
}

type ProgressBarProps = {
progress: number;
};

function ProgressBar({progress}:ProgressBarProps){
return(
<div className="h-2 w-full overflow-hidden rounded-full bg-grayscale-800">
<div className="h-full bg-primary-500 transition-all duration-300"
style={{width: `${progress}%`}}
/>
</div>
);
}

const getFileIcon = (mimeType: string) => {
if(mimeType.startsWith('image/')) return FileImage;
return FileIcon;
};

const formatFileSize = (bytes: number) => {
if(bytes==0) return '0 B';
const k = 1024;
const sizes = ['B','KB','MB','GB'];
const i = Math.floor(Math.log(bytes) / Math.log(k));
return `${parseFloat((bytes/Math.pow(k,i)).toFixed(1))} ${sizes[i]}`;
};