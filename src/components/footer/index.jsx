import React from 'react'
import logo from "../images/logo.svg"
import { LuFacebook, LuInstagram, LuLinkedin } from "react-icons/lu";

export default function Footer({ sectionRefs }) {

    const handlePath = (path) => {

        const section = sectionRefs[path]?.current;

        if (section) {
            section.scrollIntoView({
                behavior: "smooth",
                block: "start",
                top: 100
            });
        }
    };

    return (
        <div className='bg-transparent px-4 md:px-8 py-6 md:py-12 mt-5 md:mt-20 border-t border-[#FFFFFF1A] snap-none'>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-8'>
                <div>
                    <img src={logo} alt='logo' loading='lazy'/>
                    <p className='text-[#FFFFFF99] text-[14px] font-normal mt-4'>Building modern, responsive, and pixel-perfect websites that help brands stand out online.</p>
                </div>
                <div>
                    <p className='text-[#FFFFFF] text-[16px] font-normal'>Services</p>
                    <div className='mt-4 text-[#FFFFFF99] text-[14px] font-normal flex flex-col gap-2.5'>
                        <p>UI/UX Design</p>
                        <p>Website Design</p>
                        <p>Mobile App Design</p>
                        <p>Branding & Identity</p>
                    </div>
                </div>
                <div>
                    <p className='text-[#FFFFFF] text-[16px] font-normal'>Company</p>
                    <div className='mt-4 text-[#FFFFFF99] text-[14px] font-normal flex flex-col gap-2.5'>
                        <p className='cursor-pointer' onClick={() => handlePath("about")}>About Us</p>
                        <p className='cursor-pointer' onClick={() => handlePath("process")}>Our Process</p>
                        <p className='cursor-pointer' onClick={() => handlePath("services")}>Services</p>
                        <p className='cursor-pointer' onClick={() => handlePath("work")}>Work</p>
                    </div>
                </div>
                <div>
                    <p className='text-[#FFFFFF] text-[16px] font-normal'>Connect</p>
                    <div className='flex gap-4 items-center mt-4'>
                        <div className='bg-[#FFFFFF0D] border border-[#FFFFFF1A] size-[40px] rounded-[10px] flex justify-center items-center cursor-pointer text-[20px] text-[#FFF] hover:scale-105 duration-300 ease-in transition-all' style={{ boxShadow: "4px 6px 25px 0px #00000024" }} onClick={() => window.open("https://www.instagram.com/firstgendigital/", "_blank")}>
                            <LuInstagram />
                        </div>
                        <div className='bg-[#FFFFFF0D] border border-[#FFFFFF1A] size-[40px] rounded-[10px] flex justify-center items-center cursor-pointer text-[20px] text-[#FFF] hover:scale-105 duration-300 ease-in transition-all' style={{ boxShadow: "4px 6px 25px 0px #00000024" }} onClick={() => window.open("https://www.linkedin.com/in/first-gen-digital-4941a0419/", "_blank")}>
                            <LuLinkedin />
                        </div>
                        <div className='bg-[#FFFFFF0D] border border-[#FFFFFF1A] size-[40px] rounded-[10px] flex justify-center items-center cursor-pointer text-[20px] text-[#FFF] hover:scale-105 duration-300 ease-in transition-all' style={{ boxShadow: "4px 6px 25px 0px #00000024" }} onClick={() => window.open("https://www.facebook.com/profile.php?id=61591249651408", "_blank")}>
                            <LuFacebook />
                        </div>
                    </div>
                    <p className='mt-3 text-[#FFFFFF99] text-[14px] font-normal'>Get in Touch →</p>
                </div>
            </div>
            <div className='py-4 border-t border-[#FFFFFF1A] flex justify-between text-[#FFFFFF99] text-[14px] font-normal'>
                <p>© 2026 FirstGen. All rights reserved.</p>
            </div>
        </div>
    )
}
