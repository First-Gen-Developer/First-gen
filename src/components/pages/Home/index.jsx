import React from 'react'
import Header from '../../header'
import Banner from './Banner'
import Success from './Success';
import About from './About';
import Services from './Services';
import OurProcess from './OurProcess';
import { ArrowRight } from 'lucide-react';
import Footer from '../../footer';
import BookingForm from '../Forms/BookingForm';
import BookingFormSuccess from '../SuccessPages/BookingFormSuccess';
import FAQ from './Faq';

export default function Home({ country, loading }) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [websiteType, setWebType] = React.useState("");
  const [success, setSuccess] = React.useState(false);
  const containerRef = React.useRef(null);
  const [formOpen, setFormOpen] = React.useState(false)

  const sectionRefs = {
    home: React.useRef(null),
    services: React.useRef(null),
    work: React.useRef(null),
    about: React.useRef(null),
    process: React.useRef(null),
  };

  React.useEffect(() => {
    if (success) {
      const timer = setTimeout(() => {
        setSuccess(false);
      }, 3000);

      return () => clearTimeout(timer); // cleanup
    }
  }, [success]);

  return (
    <div className='relative overflow-y-scroll scroll-smooth bg-gradient-to-br from-[#0A0E27] via-[#000000] to-[#0D1B3A] h-screen [&::-webkit-scrollbar]:w-[3px] [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-track]:bg-[#000000] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#0D1B3A]' ref={containerRef}>
      <Header isOpen={isOpen} setIsOpen={setIsOpen} containerRef={containerRef} sectionRefs={sectionRefs} setFormOpen={setFormOpen} />
      {isOpen && (<div className='fixed z-40 bg-[#000000ba] inset-0'></div>)}
      <section ref={sectionRefs.home} id='home'>
        <Banner setFormOpen={setFormOpen} />
      </section>
      <section ref={sectionRefs.work} id='work'>
        <Success />
      </section>
      <section ref={sectionRefs.about} id='about'>
        <About />
      </section>
      <section ref={sectionRefs.services} id='services'>
        <Services setWebType={setWebType} setFormOpen={setFormOpen}/>
      </section>
      <section ref={sectionRefs.process} id='process'>
        <OurProcess />
      </section>
      <section>
        <FAQ />
      </section>
      <section>
        <div className="relative mx-auto mb-5 md:mb-10 lg:mb-16 p-5 md:p-7 lg:p-12 text-center w-11/12 md:w-10/12 lg:w-9/12 xl:w-7/12 bg-gradient-to-r from-[#0066FF33] to-[#00D98C33] border border-[#FFFFFF33] rounded-[12px] md:rounded-[24px]">
          <h3 className='font-asap text-[20px] md:text-[50px] font-bold'>Ready to build your website?</h3>
          <p className="text-[#FFFFFFB2] font-normal text-[12px] md:text-[20px] mt-2 md:mt-6">Let's collaborate to bring your vision to life with expert design and <br className="hidden md:block" /> development.</p>
          <button type='button' className='mx-auto mt-4 md:mt-8 w-[170px] h-[38px] md:h-[48px] rounded-[8px] flex gap-2 items-center justify-center bg-gradient-to-r from-[#0371E4] to-[#05AFFF] text-[14px] font-normal' style={{ boxShadow: "0px 0px 40px 0px #0066FF1A, 0px 0px 20px 0px #0066FF4D" }} onClick={() => { setFormOpen(true) }}>
            Contact Us
            <ArrowRight className="size-[14px] md:size-[14px]" />
          </button>
        </div>
      </section>
      <Footer sectionRefs={sectionRefs} />
      {formOpen && (
        <BookingForm setFormOpen={setFormOpen} country={country} websiteType={websiteType} setWebType={setWebType} setSuccess={setSuccess} />
      )}
      {success && (
        <BookingFormSuccess />
      )}
    </div>
  )
}
