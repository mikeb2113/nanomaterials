// Filename - Header.js

import * as React from "react";

// importing material UI components
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Link from 'next/link';
import Image from "next/image";
import { useNavigate } from 'react-router-dom';

export default function Header() {
    return (
    <div className="w-screen h-10 py-6 relative bg-white inline-flex justify-start items-center">
      <div className="w-10 h-20 bg-lime-400" />
      <div className="w-screen h-14 left-10 bg-white top-[8px] absolute overflow-hidden">
<a href="https://www.bnl.gov/world/" className="flex items-center">
 <img src="/bnl_logo_horizontal_rgb.svg"
      alt="Brookhaven National Lab Logo"
      className="h-12 w-auto object-contain hover:opacity-80 transition-opacity duration-300 pl-3" />
</a>

        <Link className="left-[1077px] top-3 absolute text-center justify-center text-zinc-500 text-lg font-medium font-['Inter'] underline leading-7" href="https://www.bnl.gov/cfn/">Further Reading</Link>
      </div>
    </div>
    );
}