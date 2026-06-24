import { useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

const STAR_TYPES = [
    { type: "white", fill: "radial-gradient(circle, #FFFFFF 0%, #DDEEFF 40%, transparent 100%)" },
    { type: "orange", fill: "radial-gradient(circle, #FFE0A0 0%, #FF9A3C 50%, transparent 100%)" },
    { type: "blue", fill: "radial-gradient(circle, #C0E8FF 0%, #5BB8FF 50%, transparent 100%)" },
];

function rand(min, max) { return Math.random() * (max - min) + min; }


export default function Banner({ setFormOpen }) {
    const stars = useMemo(() => {
        return Array.from({ length: 120 }, (_, i) => {
            const st = STAR_TYPES[Math.floor(Math.random() * STAR_TYPES.length)];
            return {
                id: i,
                x: rand(0, 100),
                y: rand(0, 100),
                size: rand(1, 3.5),
                duration: rand(2, 6),
                delay: rand(0, 5),
                opacity: rand(0.4, 1),
                type: st.type,
                parallaxFactor: rand(0.01, 0.04),
            };
        });
    }, []);

    return (
        <motion.div initial={{ opacity: 0, y: -10 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }} viewport={{ once: false }}  className="relative w-full overflow-hidden md:h-screen bg-[#0A0A0E] px-5 pt-5 mb-5 md:mb-10 lg:mb-16">
            <div className="absolute inset-0 overflow-hidden z-0">
                {stars.map((s) => {
                    return (
                        <motion.div key={s.id} className="absolute rounded-full" style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.size, height: s.size, background: s.type === "white" ? "#FFFFFF" : s.type === "orange" ? "#FFB347" : "#7EC8E3", boxShadow: s.type === "white" ? `0 0 ${s.size * 3}px ${s.size}px rgba(255,255,255,0.6)` : s.type === "orange" ? `0 0 ${s.size * 4}px ${s.size * 1.5}px rgba(255,160,50,0.55)` : `0 0 ${s.size * 4}px ${s.size * 1.5}px rgba(80,180,255,0.55)` }} animate={{ opacity: [s.opacity * 0.3, s.opacity, s.opacity * 0.3] }} transition={{ duration: s.duration, delay: s.delay, repeat: Infinity, ease: "easeInOut" }} />
                    );
                })}
            </div>
            <motion.div className="absolute top-[18%] left-[10%] md:top-[24%] md:left-[8%] z-[6]">
                <motion.div className="absolute rounded-full size-[100px] md:size-[180px] top-1/2 left-1/2 blur-[18px]" style={{ translate: "-50% -50%", background: "radial-gradient(circle, rgba(255,200,80,0.12) 0%, rgba(255,140,30,0.07) 50%, transparent 75%)" }} animate={{ scale: [1, 1.18, 1], opacity: [0.6, 1, 0.6] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }} />
                <motion.div className="absolute rounded-full size-[60px] md:size-[80px] top-1/2 left-1/2 blur-[10px]" style={{ translate: "-50% -50%", background: "radial-gradient(circle, rgba(255,220,130,0.35) 0%, rgba(255,160,40,0.18) 50%, transparent 100%)" }} animate={{ scale: [1, 1.12, 1] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }} />
                <motion.div className="relative rounded-full size-[32px] md:size-[42px]" style={{ background: "radial-gradient(circle at 38% 36%, #FFFFF5 0%, #FFF9E0 35%, #FFE8A0 70%, #FFC850 100%)", boxShadow: "0 0 24px 10px rgba(255,210,80,0.55), 0 0 60px 25px rgba(255,160,30,0.25), 0 0 100px 50px rgba(255,120,20,0.10)" }} animate={{ scale: [1, 1.04, 1] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }} />
            </motion.div>
            <div className="relative z-[10] pt-[130px] text-center">
                <div className="bg-[#FFFFFF0D] py-1 px-2 md:py-2.5 md:px-3.5 rounded-full flex gap-2 items-center text-[#FFFFFFE5] font-normal text-[10px] md:text-[14px] w-max mx-auto border border-[#FFFFFF1A]" style={{ boxShadow: "4px 6px 25px 0px #00000024" }}>
                    <Sparkles className="size-[10px] md:size-[14px] text-[#00D98C]" />
                    <p>Premium Digital Design Agency</p>
                </div>
                <div className="font-bold text-[30px] md:text-[60px] lg:text-[80px] xl:text-[104px] font-asap mt-5">
                    <h1>Building Websites</h1>
                    <h2 className="md:-mt-[30px]">That Open Opportunities</h2>
                </div>
                <p className="text-[#FFFFFFB2] font-normal text-[15px] md:text-[24px] mt-3 md:mt-6">Professional portfolio and business websites designed to <br className="hidden md:block" /> help students, professionals, and businesses establish a <br className="hidden md:block" /> strong online presence.</p>
                <button className="mt-3 md:mt-6 w-[200px] md:w-[270px] h-[45px] md:h-[64px] rounded-[10px] bg-[#0066FF] flex gap-1 items-center justify-center text-[#FFFFFF] font-bold text-[14px] md:text-[18px] mx-auto mb-[60px] md:mb-0" style={{ boxShadow: "0px 0px 52.81px 0px #0066FF1A, 0px 0px 26.4px 0px #0066FF4D" }} onClick={() => setFormOpen(true)}>
                    Get Free Consultation
                    <ArrowRight className="size-[14px] md:size-[18px]" />
                </button>
            </div>
        </motion.div>
    );
}
