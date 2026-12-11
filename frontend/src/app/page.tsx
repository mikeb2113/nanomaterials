import Image from "next/image";
import Link from 'next/link';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  return (

<div className="w-screen h-screen bg-white inline-flex flex-col justify-start items-center overflow-hidden">
  <div className="self-stretch flex flex-col justify-start items-start overflow-hidden">

    <div className="self-stretch flex flex-col justify-start items-start gap-2.5 overflow-hidden">
      <div className="self-stretch px-16 py-40 bg-[url('/landing_grid.webp')] outline outline-1 outline-offset-[-1px] outline-black flex flex-col justify-start items-center gap-12 bg-no-repeat bg-cover w-screen h-screen">
        <div className="w-[704px] h-64 relative rounded-[20px] overflow-hidden">
          <div className="w-48 h-12 left-[256px] top-[133px] absolute inline-flex justify-start items-start gap-4 flex-wrap content-start">
            <Link 
href="/login"
className="size- px-4 py-3 bg-black rounded-xl flex justify-center items-center gap-2 text-center justify-center text-white text-lg font-medium font-['Inter'] leading-7
">
		Login
            </Link>
            <div className="size- rounded-xl flex justify-center items-center gap-2">
              <Link 
href="/signup"
className="size- justify-center px-4 py-3 text-white rounded-xl outline outline-2 outline-offset-[-2px] outline-black/20 text-lg font-medium font-['Inter'] leading-7"
>Sign up</Link>

            </div>
          </div>
          <div className="w-[832px] h-28 left-[-64px] top-0 absolute inline-flex flex-col justify-start items-center gap-6">
            <div className="w-[960px] text-center justify-center text-black/60 text-2xl font-medium font-['Inter'] leading-8">The Center for Functional Nanomaterials</div>
            <div className="self-stretch text-center justify-center text-black text-5xl font-bold font-['Inter'] leading-[55px]">2D SAM-Flake Analysis</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
  );
}
