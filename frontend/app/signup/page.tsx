import Image from "next/image";
import Link from 'next/link';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  return (
<div className="w-full bg-[url('/login_grid.webp')] bg-no-repeat bg-cover inline-flex flex-col justify-start items-center overflow-hidden">

  <div className="self-stretch px-16 py-28 outline outline-1 outline-offset-[-1px] outline-black flex flex-col justify-center items-center gap-12">
    <div className="px-20 pb-5 bg-neutral-100/80 gap-5 rounded-[20px] outline outline-1 outline-offset-[-1px] outline-black/20 inline-flex flex-col justify-start items-center overflow-hidden">
      <div className="size- px-7 pt-7 flex flex-col justify-start place-items-center">
        <div className="w-24 text-center justify-center text-black text-2xl font-medium font-['Inter'] leading-8">Sign up</div>
        <div className="w-[781px] h-full flex flex-col justify-start items-start overflow-hidden">
          <div className="size-lf-stretch py-[3px] w-full inline-flex justify-start items-center gap-[5px] overflow-hidden">
            <label htmlFor="email" className="text-center justify-center text-black text-2xl font-medium font-['Inter'] leading-8">email:</label>
            <input type="text" id="email" className="flex-1 self-stretch bg-neutral-100/50 rounded-lg shadow-[1px_4px_4px_0px_rgba(0,0,0,0.25)] border border-black pl-3" placeholder="example@email.com" />
          </div>
          <div className="size-lf-stretch py-[3px] w-full inline-flex justify-start items-center gap-[5px] overflow-hidden">
            <label htmlFor="institution" className="text-center justify-center text-black text-2xl font-medium font-['Inter'] leading-8">institution:</label>
            <input type="text" id="institution" className="flex-1 self-stretch bg-neutral-100/50 rounded-lg shadow-[1px_4px_4px_0px_rgba(0,0,0,0.25)] border border-black pl-3" placeholder="Example Laboratory/College" />
          </div>
          <div className="size-lf-stretch py-[3px] w-full inline-flex justify-start items-center gap-5 overflow-hidden">
            <div className="flex-1 self-stretch flex justify-start items-center gap-[5px] overflow-hidden">
              <label htmlFor="first_name" className="text-center justify-center text-black text-2xl font-medium font-['Inter'] leading-8">first name:</label>
              <input type="text" id="first_name" className="flex-1 self-stretch bg-neutral-100/50 rounded-lg shadow-[1px_4px_4px_0px_rgba(0,0,0,0.25)] border border-black pl-3" placeholder="John"/>
            </div>
            <div className="flex-1 self-stretch flex justify-start items-center gap-[5px] overflow-hidden">
              <label htmlFor="last_name" className="text-center justify-center text-black text-2xl font-medium font-['Inter'] leading-8">last name:</label>
              <input type="text" id="last_name" className="flex-1 self-stretch bg-neutral-100/50 rounded-lg shadow-[1px_4px_4px_0px_rgba(0,0,0,0.25)] border border-black pl-3" placeholder="Doe"/>
            </div>
          </div>
          <div className="size-lf-stretch py-px w-full inline-flex justify-start items-center gap-[5px] overflow-hidden">
            <label htmlFor="password" className="text-center justify-center text-black text-2xl font-medium font-['Inter'] leading-8">password:</label>
            <input type="text" id="password" className="flex-1 self-stretch bg-neutral-100/50 rounded-lg shadow-[1px_4px_4px_0px_rgba(0,0,0,0.25)] border border-black pl-3" placeholder="password558!"/>
          </div>
          <div className="size-lf-stretch py-px w-full inline-flex justify-center items-center gap-[5px] overflow-hidden">
            <label htmlFor="confirm_password" className="text-center justify-center text-black text-2xl font-medium font-['Inter'] leading-8">confirm password:</label>
            <input type="text" id="confirm_password" className="flex-1 self-stretch bg-neutral-100/50 rounded-lg shadow-[1px_4px_4px_0px_rgba(0,0,0,0.25)] border border-black pl-3" placeholder="password558!"/>
          </div>
        </div>
      </div>
      <div className="w-48 h-12 inline-flex justify-center items-start gap-4 flex-wrap content-start">
        <Link className="size- px-4 py-3 bg-black rounded-xl flex justify-center items-center gap-2 text-center justify-center text-white text-lg font-medium 		font-['Inter'] leading-7" href="/upload">
          Login
        </Link>
              <Link 
href="/signup"
className="size- justify-center px-4 py-3 text-black rounded-xl outline outline-2 outline-offset-[-2px] outline-black/50 text-lg font-medium font-['Inter'] leading-7"
>Sign up</Link>
      </div>
    </div>
  </div>
</div>
  );
}
