import React, { useState } from 'react'
import { motion } from 'framer-motion';
import { LuArrowLeft, LuArrowRight, LuGlobe, LuIndianRupee, LuMail, LuMessageSquare, LuPhone, LuTriangleAlert, LuUser, LuX } from 'react-icons/lu';
import { PhoneInput } from 'react-international-phone';
import 'react-international-phone/style.css';
import { PhoneNumberUtil } from 'google-libphonenumber';

export default function BookingForm({ setFormOpen, country, websiteType, setWebType, setSuccess }) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [number, setNumber] = useState("");
    const [budget, setBudget] = useState("");
    const [details, setDetails] = useState("");
    const [errors, setErrors] = useState({});

    const [step, setStep] = useState(1);
    const [isClicked, setIsClicked] = useState(false);

    const phoneUtil = PhoneNumberUtil.getInstance();

    const websiteTypes = ["Student Portfolio", "Personal Website", "Business Website", "Website Redesign"];
    const budgetRange = ["Under ₹5,000", "₹5,000 - ₹10,000", "₹10,000 - ₹20,000", "₹20,000+"];


    const validateStep1 = () => {
        const newErrors = {};

        if (!name.trim()) {
            newErrors.name = "Name is required";
        }

        if (!email.trim()) {
            newErrors.email = "Email is required";
        } else if (
            !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email)
        ) {
            newErrors.email = "Invalid email address";
        }

        if (!number.trim()) {
            newErrors.number = "Phone number is required";
        } else {
            try {
                const parsedNumber = phoneUtil.parseAndKeepRawInput(number);

                if (!phoneUtil.isValidNumber(parsedNumber)) {
                    newErrors.number = "Enter a valid phone number";
                }
            } catch (error) {
                newErrors.number = "Enter a valid phone number";
            }
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const validateStep2 = () => {
        const newErrors = {};

        if (!websiteType.trim()) {
            newErrors.websiteType = "Please select a website type.";
        }

        if (!budget.trim()) {
            newErrors.budget = "Please select your budget range.";
        }

        if (!details.trim()) {
            newErrors.details = "Please provide your project requirements.";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsClicked(true);
        try {
            const data = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    access_key: "c9125c98-95d0-415d-bbbe-52301226cfff",
                    name,
                    email,
                    phone: number,
                    websiteType,
                    budget,
                    details,
                }),
            });
            if (data?.status === 200) {
                setStep(1);
                setFormOpen(false);
                setSuccess(true);
                setName('');
                setEmail('');
                setNumber('');
                setWebType('');
                setBudget("");
                setDetails('');
            }
        } catch (error) {
            console.log(error)
        } finally {
            setIsClicked(false)
        }
    }

    return (
        <div className="bg-[#000]/[70%] fixed inset-0 z-[100] h-screen w-full flex justify-center items-center">
            <div className='fixed inset-0 z-[54]' onClick={() => { setFormOpen(false); }}></div>
            <motion.div
                className='relative w-11/12 md:w-[548px] bg-[#0D1B3A] rounded-[10px] md:rounded-[20px] p-[15px] md:p-[30px] z-[55] text-[#FFFFFF] max-h-[90vh] overflow-y-scroll pr-2.5'
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
            >
                <div className='text-center'>
                    <p className='font-bold text-[18px] md:text-[20px]'>Let's Build Your Website</p>
                    <p className='mt-1 font-normal text-[15px]'>Tell us about your project and we'll get back to you within 24 hours.</p>
                </div>
                <div className='flex justify-center items-center mt-5'>
                    <div className={`size-[20px] rounded-full transition-all duration-500 ease-in-out ${step === 1 ? "bg-white border-[5px] border-[#27AE60]" : step === 2 ? "bg-[#27AE60]" : "bg-[#A1A0A0]"}`}></div>
                    <div className='w-[200px] h-[4px] bg-[#A1A0A0]'>
                        <div className={`${step === 1 ? "w-[0%]" : "w-full"} h-full bg-[#27AE60] transition-all duration-500 ease-in-out`}></div>
                    </div>
                    <div className={`size-[20px] rounded-full transition-all duration-500 ease-in-out ${step === 2 ? "bg-white border-[5px] border-[#27AE60]" : (step === 2 && isClicked) ? "bg-[#27AE60]" : "bg-[#A1A0A0]"}`}></div>
                </div>
                <div className='mt-5'>
                    <div className='flex justify-between items-center font-semibold text-[18px] md:text-[20px]'>
                        <p>{step === 1 ? "Personal Details" : "Requirement Details"}</p>
                        <LuX className='cursor-pointer' onClick={() => { if (step === 1) { setFormOpen(false); setName(""); setEmail(""); setNumber(""); } else { setStep(1); setWebType(""); setBudget(""); setDetails(""); }}} />
                    </div>
                    {step === 1 ? (
                        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }} className='mt-5'>
                            <div>
                                <div className='flex gap-2 items-center'>
                                    <div className='bg-gradient-to-r from-[#AD46FFDD] to-[#F6339ADD] size-[30px] rounded-[6px] flex justify-center items-center text-white text-[15px]'>
                                        <LuUser />
                                    </div>
                                    <p className='font-medium text-[15px]'>Full Name <span className='text-[#27AE60]'>*</span></p>
                                </div>
                                <div className='w-full h-[45px] border border-[#66666659] rounded-[8px] px-[12px] mt-2 flex items-center'>
                                    <form className='w-full'
                                        onSubmit={(e) => {
                                            e.preventDefault();
                                        }}
                                    >
                                        <input type='text' placeholder='Enter your name' className='w-full focus:outline-none text-[12px] font-normal bg-transparent' value={name} onChange={(e) => { setName(e.target.value); setErrors({ ...errors, name: "" }) }} />
                                    </form>
                                </div>
                                {errors.name && (
                                    <div className='flex gap-2 items-center mt-1.5 ml-2.5 text-[#ef4444] text-xs font-medium'>
                                        <LuTriangleAlert />
                                        <p>{errors.name}</p>
                                    </div>
                                )}
                            </div>
                            <div className='mt-4'>
                                <div className='flex gap-2 items-center'>
                                    <div className='bg-gradient-to-r from-[#4671ffdd] to-[#8b33f6dd] size-[30px] rounded-[6px] flex justify-center items-center text-white text-[15px]'>
                                        <LuMail />
                                    </div>
                                    <p className='font-medium text-[15px]'>Email address <span className='text-[#27AE60]'>*</span></p>
                                </div>
                                <div className='w-full h-[45px] border border-[#66666659] rounded-[8px] px-[12px] mt-2 flex items-center'>
                                    <form className='w-full'
                                        onSubmit={(e) => {
                                            e.preventDefault();
                                        }}
                                    >
                                        <input type='email' placeholder='Enter your email' className='w-full focus:outline-none text-[12px] font-normal bg-transparent' value={email} onChange={(e) => { setEmail(e.target.value); setErrors({ ...errors, email: "" }) }} />
                                    </form>
                                </div>
                                {errors.email && (
                                    <div className='flex gap-2 items-center mt-1.5 ml-2.5 text-[#ef4444] text-xs font-medium'>
                                        <LuTriangleAlert />
                                        <p>{errors.email}</p>
                                    </div>
                                )}
                            </div>
                            <div className='mt-4'>
                                <div className='flex gap-2 items-center'>
                                    <div className='bg-gradient-to-r from-[#62ff46dd] to-[#33f6b8dd] size-[30px] rounded-[6px] flex justify-center items-center text-white text-[15px]'>
                                        <LuPhone />
                                    </div>
                                    <p className='font-medium text-[15px]'>WhatsApp Number <span className='text-[#27AE60]'>*</span></p>
                                </div>
                                <div className='w-full h-[45px] border border-[#66666659] rounded-[8px] px-[12px] mt-2 flex items-center'>
                                    <form
                                        className='w-full'
                                        onSubmit={(e) => {
                                            e.preventDefault();
                                        }}
                                    >
                                        <PhoneInput defaultCountry={country?.toLowerCase()} value={number} onChange={(phone) => { setNumber(phone); setErrors({ ...errors, number: "" }) }} className="max-h-[40px] h-full w-full focus:outline-none cursor-pointer items-center" />
                                    </form>
                                </div>
                                {errors.number && (
                                    <div className='flex gap-2 items-center mt-1.5 ml-2.5 text-[#ef4444] text-xs font-medium'>
                                        <LuTriangleAlert />
                                        <p>{errors.number}</p>
                                    </div>
                                )}
                            </div>
                            <button className='mt-5 w-full h-[40px] md:h-[45px] rounded-[6px] bg-[#0066FF] flex gap-[6px] items-center justify-center text-[#FFFFFF] font-medium text-[15px]'
                                onClick={() => {
                                    if (!validateStep1()) return;
                                    setStep(2);
                                }}>
                                <p>Next Step</p>
                                <LuArrowRight />
                            </button>
                        </motion.div>
                    ) : (
                        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }} className='mt-5'>
                            <div>
                                <div className='flex gap-2 items-center'>
                                    <div className='bg-gradient-to-l from-[#464fffdd] to-[#33ecf6dd] size-[30px] rounded-[6px] flex justify-center items-center text-white text-[15px]'>
                                        <LuGlobe />
                                    </div>
                                    <p className='font-medium text-[15px]'>Website Type <span className='text-[#27AE60]'>*</span></p>
                                </div>
                                <div className='w-full mt-2 grid md:grid-cols-2 gap-2'>
                                    {websiteTypes.map((type, index) => (
                                        <div key={index} className='flex gap-2 items-center'
                                            onClick={() => {
                                                if (websiteType === type) {
                                                    setWebType("")
                                                } else {
                                                    setWebType(type)
                                                }
                                            }}>
                                            <div className={`size-[12px] rounded-full transition-all duration-200 ease-out ${websiteType === type ? "bg-white border-[3px] border-[#0066FF]" : "bg-[#A1A0A0]"}`}></div>
                                            <p className='text-[14px] font-normal'>{type}</p>
                                        </div>
                                    ))}
                                </div>
                                {errors.websiteType && (
                                    <div className='flex gap-2 items-center mt-1.5 ml-2.5 text-[#ef4444] text-xs font-medium'>
                                        <LuTriangleAlert />
                                        <p>{errors.websiteType}</p>
                                    </div>
                                )}
                            </div>
                            <div className='mt-4'>
                                <div className='flex gap-2 items-center'>
                                    <div className='bg-gradient-to-l from-[#46ffd7dd] to-[#f67733dd] size-[30px] rounded-[6px] flex justify-center items-center text-white text-[15px]'>
                                        <LuIndianRupee />
                                    </div>
                                    <p className='font-medium text-[15px]'>Budget Range <span className='text-[#27AE60]'>*</span></p>
                                </div>
                                <div className='w-full mt-2 grid md:grid-cols-2 gap-2'>
                                    {budgetRange.map((type, index) => (
                                        <div key={index} className='flex gap-2 items-center'
                                            onClick={() => {
                                                if (budget === type) {
                                                    setBudget("")
                                                } else {
                                                    setBudget(type)
                                                }
                                            }}>
                                            <div className={`size-[12px] rounded-full transition-all duration-200 ease-out ${budget === type ? "bg-white border-[3px] border-[#0066FF]" : "bg-[#A1A0A0]"}`}></div>
                                            <p className='text-[14px] font-normal'>{type}</p>
                                        </div>
                                    ))}
                                </div>
                                {errors.budget && (
                                    <div className='flex gap-2 items-center mt-1.5 ml-2.5 text-[#ef4444] text-xs font-medium'>
                                        <LuTriangleAlert />
                                        <p>{errors.budget}</p>
                                    </div>
                                )}
                            </div>
                            <div className='mt-4'>
                                <div className='flex gap-2 items-center'>
                                    <div className='bg-gradient-to-r from-[#ff46f3dd] to-[#f63333dd] size-[30px] rounded-[6px] flex justify-center items-center text-white text-[15px]'>
                                        <LuMessageSquare />
                                    </div>
                                    <p className='font-medium text-[15px]'>Project Details <span className='text-[#27AE60]'>*</span></p>
                                </div>
                                <div className='w-full border border-[#66666659] rounded-[8px] p-2 mt-2 flex items-center'>
                                    <form
                                        className='w-full'
                                        onSubmit={(e) => {
                                            e.preventDefault();
                                        }}
                                    >
                                        <textarea rows={3} placeholder='Tell us about your website requirements, pages needed, design preferences, and any specific features.' className='resize-none w-full bg-transparent focus:outline-none text-[12px] font-normal' value={details} onChange={(e) => setDetails(e.target.value)} />
                                    </form>
                                </div>
                                {errors.details && (
                                    <div className='flex gap-2 items-center mt-1.5 ml-2.5 text-[#ef4444] text-xs font-medium'>
                                        <LuTriangleAlert />
                                        <p>{errors.details}</p>
                                    </div>
                                )}
                            </div>
                            <div className='grid md:grid-cols-2 gap-3 items-center mt-5 text-[#FFFFFF] font-medium text-[15px]'>
                                <button className='w-full h-[40px] md:h-[45px] rounded-[6px] bg-[#ff0000] flex gap-[6px] items-center justify-center'
                                    onClick={() => {
                                        setStep(1);
                                    }}>
                                    <LuArrowLeft />
                                    <p>Step 1</p>
                                </button>
                                <button className='w-full h-[40px] md:h-[45px] rounded-[6px] bg-[#0066FF] flex gap-[6px] items-center justify-center'
                                    onClick={(e) => {
                                        if (!validateStep2()) return;
                                        handleSubmit(e);
                                    }}>
                                    <p>Submit</p>
                                    <LuArrowRight />
                                </button>
                            </div>
                        </motion.div>
                    )}
                </div>
            </motion.div>
        </div>
    )
}
