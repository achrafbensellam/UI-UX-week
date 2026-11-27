/** ============================ start besmillah ================================*/

import { FaArrowRight } from "react-icons/fa";
import heropic from '../../assets/img/hero.jpg'
import devpic from '../../assets/img/dev.jpg'
import uiuxpic from '../../assets/img/uiux.jpg'
import aipic from '../../assets/img/ai.jpg'
import coach1 from '../../assets/img/c2.png'
import coach2 from '../../assets/img/c1.png'
import coach3 from '../../assets/img/c3.png'
import coach4 from '../../assets/img/c4.png'
import { IoIosArrowDown } from "react-icons/io";
import { useState } from 'react';
import { FaArrowLeft } from "react-icons/fa";
import { MdOutlineCheckCircle } from "react-icons/md";
function HomePage() {
    const [showFAQ, setShowFAQ] = useState(false);
    const [showFAQ2, setShowFAQ2] = useState(false);
    const [showFAQ3, setShowFAQ3] = useState(false);
    const [showFAQ4, setShowFAQ4] = useState(false);
    const [showFAQ5, setShowFAQ5] = useState(false);
    const handlShowFAQ1 = () => {
        showFAQ ? setShowFAQ(false) : setShowFAQ(true)
    }
    const handlShowFAQ2 = () => {
        showFAQ2 ? setShowFAQ2(false) : setShowFAQ2(true)
    }
    const handlShowFAQ3 = () => {
        showFAQ3 ? setShowFAQ3(false) : setShowFAQ3(true)
    }
    const handlShowFAQ4 = () => {
        showFAQ4 ? setShowFAQ4(false) : setShowFAQ4(true)
    }
    const handlShowFAQ5 = () => {
        showFAQ5 ? setShowFAQ5(false) : setShowFAQ5(true)
    }
    const [step2, setStep2] = useState(false);
    const handlStep2 = () => {
        step2 ? setStep2(false) : setStep2(true)
    }
    const [step3, setStep3] = useState(false);
    const handlStep3 = () => {
        step3 ? setStep3(false) : setStep3(true)
    }
    const [laststep, setlastStep] = useState(false);
    const handllastStep = () => {
        laststep ? setlastStep(false) : setlastStep(true)
    }
    return (
        <>
            {/* //? hero section */}
            <section className='relative w-full h-[88vh] '>
                <div className='absolute top-0 left-0 z-[-1] h-full w-full'>
                    <img className='w-full h-full object-cover' src={heropic} alt="" />
                </div>
                <div className='flex flex-col justify-center absolute h-full inset-0 bg-[linear-gradient(to_right,#b9d8ea_15%,rgba(0,0,0,0))] px-[8%] '>
                    <p><span className='text-[red] font-[700]'>New :</span> focus on programming</p>
                    <p className='text-[70px] font-[800] text-[#17203d]'>TechCamp 2026 <span className='relative bottom-4 left-0'>.</span> Brussels</p>
                    <p className='text-[40px] font-[600]  text-[#17203d]'>March 14-16, 2026</p>
                    <p className=' mt-5 text-[20px] w-[30%] text-[#17203d]'>Coding and content creation bootcamp by
                        Presented by MolenGeek</p>
                    <button className='mt-5 w-[15%] flex items-center hover:shadow-[1px_1px_10px_1px_rgba(207,0,59,0.85)]
                     justify-center gap-2 bg-[#cf063c] text-[17px] text-[rgb(194,202,203)]
                      font-[600] p-2.5 rounded-[10px] cursor-pointer' type='button'>Register now <FaArrowRight /></button>
                    <div className='flex justify-between w-[40%] mt-10'>
                        <div className='border text-center p-2 w-[30%] rounded-[10px] text-[20px] border-[rgba(12,100,155,0.347)] bg-[rgba(48,146,191,0.129)]'>
                            <p className='font-[900] text-[red]'>3</p>
                            <p>Traks</p>
                        </div>
                        <div className='border text-center p-2 w-[30%] rounded-[10px] text-[20px] border-[rgba(12,100,155,0.347)] bg-[rgba(48,146,191,0.129)]'>
                            <p className='font-[900] text-[red]'>4</p>
                            <p>Coaches</p>
                        </div>
                        <div className='border text-center p-2 w-[30%] rounded-[10px] text-[20px] border-[rgba(12,100,155,0.347)] bg-[rgba(48,146,191,0.129)]'>
                            <p className='font-[900] text-[red]'>3</p>
                            <p>Days</p>
                        </div>
                    </div>
                </div>
            </section>
            {/* //? traks section */}
            <section className='bg-[rgba(48,131,169,0.534)] px-[8%] py-[4%] flex flex-col justify-center'>
                <div className='flex flex-col justify-center items-center text-center'>
                    <p className='border-2 bg-[rgba(23,32,61,0.584)] text-[#17203d] w-fit rounded-[7px] px-2 font-[700]'>TRACKS</p>
                    <p className='font-[700] text-[40px] text-[#17203d]'>Choose Your Track</p>
                    <p className='text-[#17203d] text-center w-[30%]'>Coding and content creation bootcamp by htlgn the
                        MolenGeek insitlentes.</p>
                </div>
                <div className='grid grid-cols-3 gap-15 mt-15'>
                    <div className='group hover:border-2 transition-all duration-150  hover:border-[red] p-2 shadow-[1px_1px_10px_1px_rgb(23,32,61,0.7)] rounded-[10px] bg-[rgba(249,249,249,0.18)]'>
                        <div className=''>
                            <img className='w-full h-[250px] object-cover rounded-[10px]' src={devpic} alt="" />
                        </div>
                        <div className='pb-3 px-4'>
                            <p className='text-[27px] font-[700] mb-2 mt-3  text-[#17203d]'>Web Development</p>
                            <p className='w-[70%]'>Visual of deelopment, roperating
                                caplar perecesions arbnarsenes, and
                                coirta:tiopenahs.</p>
                            <button className='group-hover:bg-[#cf063c] transition-all duration-500  bg-[#17203d] text-white font-[700] px-6 cursor-pointer py-2 rounded-[10px] mt-5 '>Choose this track</button>
                        </div>
                    </div>
                    <div className='group hover:border-2 transition-all duration-150  hover:border-[red] p-2 shadow-[1px_1px_10px_1px_rgb(23,32,61,0.7)] rounded-[10px] bg-[rgba(249,249,249,0.18)]'>
                        <div className=''>
                            <img className='w-full h-[250px] object-cover rounded-[10px]' src={uiuxpic} alt="" />
                        </div>
                        <div className='pb-3 px-4'>
                            <p className='text-[27px] font-[700] mb-2 mt-3  text-[#17203d]'>UI/UX Design</p>
                            <p className='w-[70%]'>wireframes & visual assets with
                                design inerbet erspreseritans and prcivisipos.
                            </p>
                            <button className='group-hover:bg-[#cf063c] transition-all duration-500   bg-[#17203d] text-white font-[700] px-6 cursor-pointer py-2 rounded-[10px] mt-5 '>Choose this track</button>
                        </div>
                    </div>
                    <div className='group hover:border-2 transition-all duration-150  hover:border-[red] p-2 shadow-[1px_1px_10px_1px_rgb(23,32,61,0.7)] rounded-[10px] bg-[rgba(249,249,249,0.18)]'>
                        <div className=''>
                            <img className='w-full h-[250px] object-cover  rounded-[10px]' src={aipic} alt="" />
                        </div>
                        <div className='pb-3 px-4'>
                            <p className='text-[27px] font-[700] mb-2 mt-3  text-[#17203d]'>Data & Al</p>
                            <p className='w-[70%]'>Data grida/visualizations stiar9,
                                , texto prtimemtertreuss insafe
                                and vorctenfaiticires..</p>
                            <button className='group-hover:bg-[#cf063c] transition-all duration-500  bg-[#17203d] text-white font-[700] px-6 cursor-pointer py-2 rounded-[10px] mt-5 '>Choose this track</button>
                        </div>
                    </div>
                </div>
            </section>
            {/* //? COACHES section */}
            <section className='bg-[#b9d8ea] py-[4%] px-[8%]'>
                <div className='flex flex-col justify-center items-center text-center'>
                    <p className='border-2 bg-[rgba(23,32,61,0.584)] text-[#17203d] w-fit rounded-[7px] px-2 font-[700]'>COACHES</p>
                    <p className='font-[700] text-[40px] text-[#17203d]'>Meet Your Coaches</p>
                    <p className='text-[#17203d] text-center w-[30%]'>Maternai desate dawcatiung; praivaau oresnadcoer uisicul deusa
                        inui cortorhs soogwdnd cenylusieliyh-perewy utnto
                        professionwel conmumcationg..</p>
                </div>
                <div className='grid grid-cols-4 gap-5 mt-10'>
                    <div className='border-2 dorder-[#17203d] rounded-[10px] p-2 bg-[rgba(223,237,239,0.584)] hover:border-[red] hover:-translate-y-[10px] transition-transform duration-[1000ms] ease-in-out'>
                        <div className='h-[280px]'>
                            <img className='rounded-[10px] object-cover h-full' src={coach1} alt="" />
                        </div>
                        <div className='py-2'>
                            <p className='text-center font-[700] text-[#17203d] text-[25px]'>Zakariya El Dahar</p>
                            <p className='text-[#cf063c] text-center font-[700] py-1'>LEAD FULL-STACK COACH</p>
                            <p className='text-[#17203d] text-center'>ormer fintech engineer turne
                                Former fintech engineer turned

                                Tech storyteller and video producer

                                Brussels tech educator. Passiona

                                Applied machine learning practitioner

                                about teaching clean React
                                architecture and helping juniors ship
                                their first live product</p>
                        </div>
                    </div>
                    <div className='border-2 dorder-[#17203d] rounded-[10px] p-2 bg-[rgba(223,237,239,0.584)] hover:border-[red] hover:-translate-y-[10px] transition-transform duration-[1000ms] ease-in-out'>
                        <div className=' h-[280px]'>
                            <img className='rounded-[10px] object-cover h-full' src={coach3} alt="" />
                        </div>
                        <div className='py-2'>
                            <p className='text-center font-[700] text-[#17203d] text-[25px]'>Hamza Oufkir</p>
                            <p className='text-[#cf063c] text-center font-[700] py-1'>DRINCIDAI PRODUCT DESIGN</p>
                            <p className='text-[#17203d] text-center'>ormer fintech engineer turne
                                Former fintech engineer turned

                                Tech storyteller and video producer

                                Brussels tech educator. Passiona

                                Applied machine learning practitioner

                                about teaching clean React
                                architecture and helping juniors ship
                                their first live product</p>
                        </div>
                    </div>
                    <div className='border-2 dorder-[#17203d] rounded-[10px] p-2 bg-[rgba(223,237,239,0.584)] hover:border-[red] hover:-translate-y-[10px] transition-transform duration-[1000ms] ease-in-out'>
                        <div className='h-[280px]'>
                            <img className='rounded-[10px] object-cover h-full' src={coach4} alt="" />
                        </div>
                        <div className='py-2'>
                            <p className='text-center font-[700] text-[#17203d] text-[25px]'>Ossam Jebrane</p>
                            <p className='text-[#cf063c] text-center font-[700] py-1'>AL& DATA ENGINEER</p>
                            <p className='text-[#17203d] text-center'>ormer fintech engineer turne
                                Former fintech engineer turned

                                Tech storyteller and video producer

                                Brussels tech educator. Passiona

                                Applied machine learning practitioner

                                about teaching clean React
                                architecture and helping juniors ship
                                their first live product</p>
                        </div>
                    </div>
                    <div className='border-2 dorder-[#17203d] rounded-[10px] p-2 bg-[rgba(223,237,239,0.584)] hover:border-[red] hover:-translate-y-[10px] transition-transform duration-[1000ms] ease-in-out'>
                        <div className='h-[280px]'>
                            <img className='rounded-[10px] object-cover h-full' src={coach2} alt="" />
                        </div>
                        <div className='py-2'>
                            <p className='text-center font-[700] text-[#17203d] text-[25px]'>Bassam Rafik</p>
                            <p className='text-[#cf063c] text-center font-[700] py-1'>TECK CREATOR & VIDEO PRODUCER</p>
                            <p className='text-[#17203d] text-center'>ormer fintech engineer turne
                                Former fintech engineer turned

                                Tech storyteller and video producer

                                Brussels tech educator. Passiona

                                Applied machine learning practitioner

                                about teaching clean React
                                architecture and helping juniors ship
                                their first live product</p>
                        </div>
                    </div>
                </div>
            </section>
            {/* //? register section  */}
            <section class="bg-[rgba(68,114,148,0.584)] flex flex-col items-center justify-center p-4 py-[4%]">
                <div className='flex flex-col justify-center items-center text-center mb-8'>
                    <p className='border-2 bg-[rgba(23,32,61,0.584)] text-[#17203d] w-fit rounded-[7px] px-2 font-[700]'>REGISTER</p>
                    <p className='font-[700] text-[40px] text-[#17203d]'>Registration Form</p>

                </div>

                <div class="w-[50%] bg-[#111521] border border-[#1e2436] rounded-2xl p-8 shadow-2xl relative">
                    <div>
                        <h1 class="text-[25px]  font-bold text-white">
                            Step 1 of 3: Your Personal Information
                        </h1>
                        <p class="text-sm text-[#9ca3af] mt-2">
                            We will send your Brussels campus entry pass and pre-camp checklist here.
                        </p>
                    </div>
                    <hr class="border-[gray] my-6" />


                    <form class="space-y-6" onSubmit={(e) => { e.preventDefault() }}>
                        <div>
                            <label for="fullName" class="flex text-sm font-semibold text-white mb-2">
                                Full Name <span class="text-[red]">*</span>
                            </label>
                            <div class="relative flex items-center">
                                <span class="absolute left-4 text-[#6b7280] pointer-events-none">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                </span>
                                <input type="text" placeholder="e.g. Sarah Peeters" required class="w-full bg-[#0c0f18] border border-[#1f2638] rounded-xl py-3.5 pl-11 pr-4 text-sm text-white placeholder-[#5b6478] focus:outline-none focus:border-[#b9d8ea] transition-colors"
                                />
                            </div>
                        </div>
                        <div>
                            <label for="email" class="flex text-sm font-semibold text-white mb-2">
                                Email Address <span class="text-[red]">*</span>
                            </label>
                            <div class="relative flex items-center">
                                <span class="absolute left-4 text-[#6b7280]">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </span>
                                <input type="email" placeholder="e.g. sarah.peeters@email.be" required class="w-full bg-[#0c0f18] border border-[#1f2638] rounded-xl py-3.5 pl-11 pr-4 text-sm text-white placeholder-[#5b6478] focus:outline-none focus:border-[#b9d8ea] transition-colors" />
                            </div>
                        </div>

                        <div>
                            <label for="phone" class="text-sm font-semibold text-white mb-2 flex">
                                Phone Number <span class="text-[red]">*</span>
                            </label>
                            <div class="relative flex items-center">
                                <span class="absolute left-4 text-[#6b7280]">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                </span>
                                <input type="tel" placeholder="e.g. +32 470 12 34 56" required className="w-full bg-[#0c0f18] border border-[#1f2638] rounded-xl py-3.5 pl-11 pr-4 text-sm text-white placeholder-[#5b6478] focus:outline-none focus:border-[#b9d8ea] transition-colors"
                                />
                            </div>
                        </div>
                        <div class="pt-4 flex justify-end">
                            <button onClick={handlStep2} type="submit" class="flex items-center gap-2 bg-[#cf063c]  text-[white] font-bold px-6 py-3.5 rounded-xl transition-all cursor-pointer"
                            >
                                <span>Continue to Track Selection</span>
                                <FaArrowRight />
                            </button>
                        </div>
                    </form>
                    {/* //!! */}
                    {step2 &&
                        <div class="w-[100%] bg-[#111521] border border-[#1e2436] rounded-2xl p-8 shadow-2xl absolute inset-0">
                            <div>
                                <h1 class="text-[25px]  font-bold text-white">
                                    Step 2 of 3: Choose Your Learning Track
                                </h1>
                                <p class="text-sm text-[#9ca3af] mt-2">
                                    Select the primary specialization you want to focus on during March 14–16, 2026.
                                </p>
                            </div>
                            <hr class="border-[gray] my-6" />


                            <form class="space-y-6 flex flex-col justify-justify-between h-full" onSubmit={(e) => { e.preventDefault() }}>
                                <div>
                                    <label for="fullName" class="flex text-sm font-semibold text-white mb-2">
                                        Choose Track <span class="text-[red]">*</span>
                                    </label>
                                    <div class="relative flex items-center">
                                        <select className="w-full bg-[#0c0f18] border border-[#1f2638] rounded-xl py-3.5 pl-11 pr-4 text-sm text-white placeholder-[#5b6478] focus:outline-none focus:border-[#b9d8ea] transition-colors" name="" id="">
                                            <option>Choose Your Track</option>
                                            <option>Web Development</option>
                                            <option>UI/UX Design</option>
                                            <option>Data & AI</option>
                                        </select>
                                    </div>
                                </div>

                                <div class="mt-8 flex items-center justify-between gap-4">
                                    <button onClick={() => setStep2(false)} type="button" class="flex items-center gap-2 bg-[#1a2030] hover:bg-[#232b40] border border-[#2a334a] text-white font-semibold text-sm px-5 py-3.5 rounded-xl transition-colors cursor-pointer"
                                    >
                                        <FaArrowLeft />
                                        <span>Back</span>
                                    </button>

                                    <button onClick={handlStep3} type="button" class="inline-flex items-center gap-2 bg-[#cf063c] text-[white] font-bold text-sm px-6 py-3.5 rounded-xl transition-all cursor-pointer"
                                    >
                                        <MdOutlineCheckCircle />
                                        <span>Confirm Registration</span>
                                    </button>
                                </div>
                            </form>

                        </div>}
                    {step3 &&
                        <div class="w-[100%] bg-[#111521] border border-[#1e2436] rounded-2xl p-8 shadow-2xl absolute inset-0">
                            <div>
                                <h1 class="text-[25px]  font-bold text-white">
                                    Step 3 of 3: Review & Confirm Registration
                                </h1>
                                <p class="text-sm text-[#9ca3af] mt-2">
                                    Double-check your details before locking in your spot for TechCamp 2026.
                                </p>
                            </div>
                            <hr class="border-[gray] my-6" />

                            <div class="bg-[#0c0f18] border border-[#1f2638] rounded-2xl p-6">
                                <div class="flex items-center justify-between mb-5">
                                    <h2 class="text-xs font-bold uppercase tracking-wider text-[#9ca3af]">
                                        PARTICIPANT DETAILS
                                    </h2>
                                    <button
                                        type="button"
                                        class="flex items-center gap-1.5 text-xs font-semibold text-[#cf063c] hover:text-[white] transition-colors cursor-pointer"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                                        </svg>
                                        <span>Edit</span>
                                    </button>
                                </div>

                                <div class="grid grid-cols-1 sm:grid-cols-3 gap-5">
                                    <div>
                                        <p class="text-xs text-[#9ca3af] mb-1">Full Name</p>
                                        <p class="text-sm font-bold text-white">asdasdas</p>
                                    </div>
                                    <div>
                                        <p class="text-xs text-[#9ca3af] mb-1">Email</p>
                                        <p class="text-sm font-bold text-white">asdasd@gmail.com</p>
                                    </div>
                                    <div>
                                        <p class="text-xs text-[#9ca3af] mb-1">Phone</p>
                                        <p class="text-sm font-bold text-white">087878787</p>
                                    </div>
                                </div>
                            </div>
                            <div class="bg-[#0c0f18] border border-[#1f2638] rounded-2xl p-6">
                                <div class="flex items-center justify-between mb-5">
                                    <h2 class="text-xs font-bold uppercase tracking-wider text-[#9ca3af]">
                                        SELECTED BOOTCAMP TRACK
                                    </h2>
                                    <button
                                        type="button"
                                        class="flex items-center gap-1.5 text-xs font-semibold text-[#cf063c] hover:text-[white] transition-colors cursor-pointer"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                                        </svg>
                                        <span>Change</span>
                                    </button>
                                </div>

                                <div class="flex flex-col flex-row items-center justify-between gap-4">
                                    <div class="flex items-center gap-4">
                                        <div>
                                            <h3 class="text-base font-bold text-[#cf063c]">Data & AI</h3>
                                        </div>
                                    </div>

                                    {/* <!-- Date & Location Badge --> */}
                                    <div class="self-start sm:self-center">
                                        <span class="block bg-[#191c36] border border-[#2d325a] text-[#a5b4fc] text-xs font-medium px-3.5 py-1.5 rounded-[10px]">
                                            March 14–16, 2026 &middot; Brussels
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div class="mt-8 flex items-center justify-between gap-4">
                                <button onClick={() => setStep3(false)} type="button" class="flex items-center gap-2 bg-[#1a2030] hover:bg-[#232b40] border border-[#2a334a] text-white font-semibold text-sm px-5 py-3.5 rounded-xl transition-colors cursor-pointer"
                                >
                                    <FaArrowLeft />
                                    <span>Back</span>
                                </button>

                                <button onClick={handllastStep}
                                    type="button"
                                    class="inline-flex items-center gap-2 bg-[#cf063c] text-[white] font-bold text-sm px-6 py-3.5 rounded-xl transition-all cursor-pointer"
                                >
                                    <MdOutlineCheckCircle />
                                    <span>Confirm Registration</span>
                                </button>
                            </div>
                        </div>}
                    {/* //!!!!!!!! */}
                    {laststep &&
                        <div class="bg-[#111521] p-8 flex flex-col items-center justify-center text-center absolute inset-0">
                            <div class="w-16 h-16 rounded-2xl bg-[#273822] flex items-center justify-center mb-6 shadow-lg">
                                <div class="w-8 h-8 rounded-full border-2 border-[#a3e635] flex items-center justify-center text-[#a3e635]">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                            </div>

                            <h1 class="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                                You’re Registered for TechCamp 2026!
                            </h1>
                            <p class="text-sm text-[#cbd5e1] mt-3 leading-relaxed">
                                Welcome aboard, <span class="font-bold text-white">adasda</span>. A confirmation pass has been sent to<br />
                                <a href="mailto:abensellam@hackanda.com" class="text-[#a3e635] hover:underline font-medium">
                                    abensellam@hackanda.com
                                </a>.
                            </p>

                            <div class="w-full mt-8 bg-[#121722] border border-[#546e31] rounded-2xl overflow-hidden shadow-2xl text-left">

                                <div class="px-6 pb-6 pt-2">
                                    <div class="space-y-3.5 text-sm">
                                        <div class="flex items-center justify-between">
                                            <span class="text-[#94a3b8]">Attendee</span>
                                            <span class="font-bold text-white">adasda</span>
                                        </div>
                                        <div class="flex items-center justify-between">
                                            <span class="text-[#94a3b8]">Track</span>
                                            <span class="font-bold text-[#a3e635]">Web Development</span>
                                        </div>
                                        <div class="flex items-center justify-between">
                                            <span class="text-[#94a3b8]">Dates</span>
                                            <span class="font-bold text-white">March 14–16, 2026</span>
                                        </div>
                                        <div class="flex items-center justify-between">
                                            <span class="text-[#94a3b8]">Location</span>
                                            <span class="font-bold text-white">MolenGeek, Brussels</span>
                                        </div>
                                    </div>

                                </div>
                            </div>
                            <div class="mt-8 flex items-center justify-between gap-4">

                                <button onClick={()=>{setStep2(false),setStep3(false),setlastStep(false)}}
                                    type="button"
                                    class="inline-flex items-center gap-2 bg-[#cf063c] text-[white] font-bold text-sm px-6 py-3.5 rounded-xl transition-all cursor-pointer"
                                >
                                    <FaArrowLeft />
                                    <span>Go back</span>
                                </button>
                            </div>
                        </div>}
                </div>


            </section>
            {/* //? FAQ section */}
            <section className='bg-[#b9d8ea] py-[4%] px-[8%] border-1 border-[]'>
                <div className='flex flex-col justify-center items-center text-center'>
                    <p className='border-2 bg-[rgba(23,32,61,0.584)] text-[#17203d] w-fit rounded-[7px] px-2 font-[700]'>FAQ</p>
                    <p className='font-[700] text-[40px] text-[#17203d]'>Frequently Asked Questions</p>
                </div>
                <div className='mt-15'>
                    <div>
                        <div onClick={handlShowFAQ1} className='mt-3 hover:bg-[rgba(223,237,239,0.584)] cursor-pointer flex items-center justify-between border-1 px-5 py-3 rounded-[5px]'>
                            <p className='font-[700]'>Is TechCamp 2026 really free to attend?</p>
                            <IoIosArrowDown />
                        </div>
                        <p className={showFAQ ? 'block px-5 py-3 bg-[]' : 'hidden'}>Yes! TechCamp 2026 is 100% free and sponsored by MolenGeek Brussels for all registered participants. Spots are capped at 60 builders to guarantee personal coaching, so early registration is strongly recommended.</p>
                    </div>
                    <div>
                        <div onClick={handlShowFAQ2} className='mt-3 hover:bg-[rgba(223,237,239,0.584)] cursor-pointer flex items-center justify-between border-1 px-5 py-3 rounded-[5px]'>
                            <p className='font-[700]'>What skill level is required to join?</p>
                            <IoIosArrowDown />
                        </div>
                        <p className={showFAQ2 ? 'block px-5 py-3 bg-[]' : 'hidden'}>Open to all levels! Whether you are writing your very first line of code, opening Figma for the first time, or already creating digital content, our coaches pair you with teammates and tailor exercises to your experience.</p>
                    </div>
                    <div>
                        <div onClick={handlShowFAQ3} className='mt-3 hover:bg-[rgba(223,237,239,0.584)] cursor-pointer flex items-center justify-between border-1 px-5 py-3 rounded-[5px]'>
                            <p className='font-[700]'>What is the daily schedule for March 14–16, 2026?</p>
                            <IoIosArrowDown />
                        </div>
                        <p className={showFAQ3 ? 'block px-5 py-3 bg-[]' : 'hidden'}>The bootcamp runs across three full days (March 14–16, 2026) from 09:30 to 17:30 daily, plus an optional Saturday evening Creator Showcase & Networking session in the MolenGeek studio.</p>
                    </div>
                    <div>
                        <div onClick={handlShowFAQ4} className='mt-3 hover:bg-[rgba(223,237,239,0.584)] cursor-pointer flex items-center justify-between border-1 px-5 py-3 rounded-[5px]'>
                            <p className='font-[700]'>Where in Brussels does TechCamp 2026 take place?</p>
                            <IoIosArrowDown />
                        </div>
                        <p className={showFAQ4 ? 'block px-5 py-3 bg-[]' : 'hidden'}>At the main MolenGeek Campus: Place de la Minoterie 10, 1080 Molenbeek-Saint-Jean, Brussels—just a 2-minute walk from Comte de Flandre and Ribaucourt metro stations.</p>
                    </div>
                    <div>
                        <div onClick={handlShowFAQ5} className='mt-3 hover:bg-[rgba(223,237,239,0.584)] cursor-pointer flex items-center justify-between border-1 px-5 py-3 rounded-[5px]'>
                            <p className='font-[700]'>What do I need to bring with me?</p>
                            <IoIosArrowDown />
                        </div>
                        <p className={showFAQ5 ? 'block px-5 py-3 bg-[]' : 'hidden'}>Bring your laptop and charger! All cameras, studio microphones, lighting rigs, and content production gear are provided on-site in our Brussels creator studio. Need a loaner laptop? Let us know at check-in.</p>
                    </div>
                </div>
            </section>
        </>
    )
}
export default HomePage;
