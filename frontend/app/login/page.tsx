import Image from "next/image";
import Link from 'next/link';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  return (
<div className="w-screen h-full inline-flex flex-col justify-center items-center gap-2.5 overflow-hidden">
  <div className="w-screen h-full bg-white flex flex-colal justify-start items-center overflow-hidden">

    <div className="self-stretch w-screen h-full px-16 py-28 bg-[url('/login_grid.webp')] bg-no-repeat bg-cover outline outline-1 outline-offset-[-1px] outline-black flex flex-col justify-start items-center gap-12">
      <div className="w-[697px] h-80 relative bg-neutral-100/80 rounded-[20px] outline outline-1 outline-offset-[-1px] outline-black/20 overflow-hidden">
        <div className="w-[697px] h-80 py-6 justify-center top-0 absolute inline-flex flex-col justify-start items-center gap-6">
          <div className="w-24 text-center justify-center text-black text-2xl font-medium font-['Inter'] leading-8">Login</div>
          <div className="w-[507px] h-36 relative">
            <div className="w-516 h-14 left-0 top-[-4px] absolute overflow-hidden">
              <label htmlFor="email" className="left-[48px] top-[16px] absolute text-center justify-center text-black text-2xl font-medium font-['Inter'] leading-8">email:</label>
              <input type="text" id="email" className="w-96 h-12 left-[127px] top-[4px] absolute bg-neutral-100/50 rounded-lg shadow-[1px_4px_4px_0px_rgba(0,0,0,0.25)] border border-black pl-3" placeholder="example@email.com"/>
              </div>
            <div className="w-[516px] h-14 left-0 top-[63px] absolute overflow-hidden">
              <input type="text" className="w-96 h-12 left-[127px] top-[5px] absolute bg-neutral-100/50 rounded-lg shadow-[1px_4px_4px_0px_rgba(0,0,0,0.25)] border border-black pl-3" placeholder="password"/>
              <label htmlFor="password" className="left-[4px] top-[10px] absolute text-center justify-center text-black text-2xl font-medium font-['Inter'] leading-8">password:</label>
            </div>
          </div>
        </div>
        <div className="w-48 h-12 left-[252.50px] top-[217px] absolute inline-flex justify-start items-start gap-4 flex-wrap content-start">
          <Link className="size- px-4 py-3 bg-black rounded-xl flex justify-center items-center gap-2 text-center justify-center text-white text-lg font-medium font-['Inter'] leading-7" href="/login">
            Login
          </Link>
          <Link className="size- px-4 py-3 rounded-xl outline outline-2 outline-offset-[-2px] outline-black/20 flex justify-center items-center gap-2 justify-center text-black text-lg font-medium font-['Inter'] leading-7" href="/signup">
            Sign up
          </Link>
        </div>
        <Link className="left-[282.50px] top-[276px] absolute justify-start text-blue-700 text-base font-normal font-['Inter']" href="forgot_password">forgot password?</Link>
      </div>
    </div>
  </div>
</div>
  );
}
