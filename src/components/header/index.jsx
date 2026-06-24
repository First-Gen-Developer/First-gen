import React from 'react'
import logo from "../images/logo.svg"
import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollToPlugin);

export default function Header({ isOpen, setIsOpen, containerRef, sectionRefs, setFormOpen }) {
    const [selectedPath, setSelectedPath] = React.useState("home");

    const paths = [
        { id: "home", title: "Home" },
        { id: "services", title: "Services" },
        { id: "work", title: "Work" },
        { id: "about", title: "About Us" },
        { id: "process", title: "Our Process" },
    ]

    const handlePath = (path) => {
        setIsOpen(false);
        setSelectedPath(path);

        const section = sectionRefs[path]?.current;

        if (section) {
            gsap.to(containerRef.current, {
                duration: 1,
                scrollTo: section,
                ease: "power2.inOut",
            });
        }
    };

    React.useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setSelectedPath(entry.target.id);
                    }
                });
            },
            {
                threshold: 0.5,
            }
        );

        Object.values(sectionRefs).forEach((ref) => {
            if (ref.current) observer.observe(ref.current);
        });

        return () => observer.disconnect();
    }, [sectionRefs]);

    return (
        <div className='fixed top-0 left-0 w-full z-50 bg-[#00000080] px-4 py-2 md:px-8 md:py-4 border-y border-[#FFFFFF1A] flex justify-between items-center' style={{ boxShadow: "4px 6px 25px 0px #00000024" }}>
            <div className='p-2 rounded-[8px]'>
                <img src={logo} alt='First Gen' className='w-[150px] sm:w-[200px]' loading='lazy' />
            </div>
            <div className='hidden lg:flex justify-center gap-8 items-center font-normal text-[16px]'>
                {paths.map((path, index) => (
                    <div key={index} className={` cursor-pointer transition-colors duration-500 ${selectedPath === path.id ? "text-[#0066FF]" : "text-[#FFFFFFE5]"}`} onClick={() => handlePath(path.id)}>{path.title}</div>
                ))}
                <button type='button' className='w-[100px] h-9 rounded-[8px] bg-[#0066FF] text-[#FFFFFF] font-normal text-[14px] hover:scale-105 transition-all duration-500 hover:animate-pulse' style={{ boxShadow: "0px 0px 20px 0px #0066FF4D" }} onClick={() => setFormOpen(true)}>Contact Us</button>
            </div>
            <div className='flex gap-4 lg:hidden'>
                <button type='button' className='w-[100px] h-9 rounded-[8px] bg-[#0066FF] text-[#FFFFFF] font-normal text-[14px] hover:scale-105 transition-all duration-500 hover:animate-pulse' style={{ boxShadow: "0px 0px 20px 0px #0066FF4D" }} onClick={() => setFormOpen(true)}>Contact Us</button>
                <button type='button' className='size-9 rounded-[8px] border border-[#FFFFFF] text-[#FFFFFF] font-normal text-[14px] hover:scale-105 transition-all duration-500 flex justify-center items-center' style={{ boxShadow: "0px 0px 20px 0px #0066FF4D" }} onClick={() => setIsOpen(!isOpen)}>
                    <div className='flex relative flex-col gap-1 cursor-pointer w-5 h-[17px] justify-center items-center'>
                        <div className={`w-full h-[2px] rounded-full bg-white transition-all duration-500 ${isOpen ? "absolute -rotate-[40deg] top-[7px]" : ""}`}></div>
                        <div className={`w-full h-[2px] rounded-full bg-white transition-all duration-200 ${isOpen ? "opacity-0" : ""}`}></div>
                        <div className={`w-full h-[2px] rounded-full bg-white transition-all duration-500 ${isOpen ? "absolute rotate-[40deg] top-[7px]" : ""}`}></div>
                    </div>
                </button>
            </div>
            <div className={`lg:hidden overflow-hidden transition-all duration-300 absolute top-16 left-0 bg-[#00000080] w-full flex flex-col gap-2 ${isOpen ? "max-h-96 py-4" : "max-h-0"}`}
            >
                {paths.map((path, index) => (
                    <div key={index} className={` cursor-pointer transition-colors duration-500 px-4 py-2 ${selectedPath === path.id ? "text-[#0066FF]" : "text-[#FFFFFFE5]"}`} onClick={() => handlePath(path.id)}>{path.title}</div>
                ))}
            </div>
        </div>
    )
}