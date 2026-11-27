/** ============================ start besmillah ================================*/
import './Home.css';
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
function HomePage() {
    const [showFAQ,setShowFAQ] = useState(false);
    const [showFAQ2,setShowFAQ2] = useState(false);
    const [showFAQ3,setShowFAQ3] = useState(false);
    const [showFAQ4,setShowFAQ4] = useState(false);
    const [showFAQ5,setShowFAQ5] = useState(false);
    const handlShowFAQ1 = ()=>{
        showFAQ? setShowFAQ(false):setShowFAQ(true)
    }
    const handlShowFAQ2 = ()=>{
        showFAQ2? setShowFAQ2(false):setShowFAQ2(true)
    }
    const handlShowFAQ3 = ()=>{
        showFAQ3? setShowFAQ3(false):setShowFAQ3(true)
    }
    const handlShowFAQ4 = ()=>{
        showFAQ4? setShowFAQ4(false):setShowFAQ4(true)
    }
    const handlShowFAQ5 = ()=>{
        showFAQ5? setShowFAQ5(false):setShowFAQ5(true)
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
            {/* //? FAQ section */}
            <section  className='bg-[#b9d8ea] py-[4%] px-[8%] border-1 border-[]'>
                <div className='flex flex-col justify-center items-center text-center'>
                    <p className='border-2 bg-[rgba(23,32,61,0.584)] text-[#17203d] w-fit rounded-[7px] px-2 font-[700]'>FAQ</p>
                    <p className='font-[700] text-[40px] text-[#17203d]'>Frequently Asked Questions</p>
                </div>
                <div className='mt-15'>
                    <div>
                        <div onClick={handlShowFAQ1} className='mt-3 hover:bg-[rgba(223,237,239,0.584)] cursor-pointer flex items-center justify-between border-1 px-5 py-3 rounded-[5px]'>
                            <p className='font-[700]'>Is TechCamp 2026 really free to attend?</p>
                            <IoIosArrowDown/>
                        </div>
                        <p className= {showFAQ?'block px-5 py-3 bg-[]':'hidden'}>Yes! TechCamp 2026 is 100% free and sponsored by MolenGeek Brussels for all registered participants. Spots are capped at 60 builders to guarantee personal coaching, so early registration is strongly recommended.</p>
                    </div>
                    <div>
                        <div onClick={handlShowFAQ2} className='mt-3 hover:bg-[rgba(223,237,239,0.584)] cursor-pointer flex items-center justify-between border-1 px-5 py-3 rounded-[5px]'>
                            <p className='font-[700]'>What skill level is required to join?</p>
                            <IoIosArrowDown/>
                        </div>
                        <p className= {showFAQ2?'block px-5 py-3 bg-[]':'hidden'}>Open to all levels! Whether you are writing your very first line of code, opening Figma for the first time, or already creating digital content, our coaches pair you with teammates and tailor exercises to your experience.</p>
                    </div>
                    <div>
                        <div onClick={handlShowFAQ3} className='mt-3 hover:bg-[rgba(223,237,239,0.584)] cursor-pointer flex items-center justify-between border-1 px-5 py-3 rounded-[5px]'>
                            <p className='font-[700]'>What is the daily schedule for March 14–16, 2026?</p>
                            <IoIosArrowDown/>
                        </div>
                        <p className= {showFAQ3?'block px-5 py-3 bg-[]':'hidden'}>The bootcamp runs across three full days (March 14–16, 2026) from 09:30 to 17:30 daily, plus an optional Saturday evening Creator Showcase & Networking session in the MolenGeek studio.</p>
                    </div>
                    <div>
                        <div onClick={handlShowFAQ4} className='mt-3 hover:bg-[rgba(223,237,239,0.584)] cursor-pointer flex items-center justify-between border-1 px-5 py-3 rounded-[5px]'>
                            <p className='font-[700]'>Where in Brussels does TechCamp 2026 take place?</p>
                            <IoIosArrowDown/>
                        </div>
                        <p className= {showFAQ4?'block px-5 py-3 bg-[]':'hidden'}>At the main MolenGeek Campus: Place de la Minoterie 10, 1080 Molenbeek-Saint-Jean, Brussels—just a 2-minute walk from Comte de Flandre and Ribaucourt metro stations.</p>
                    </div>
                    <div>
                        <div onClick={handlShowFAQ5} className='mt-3 hover:bg-[rgba(223,237,239,0.584)] cursor-pointer flex items-center justify-between border-1 px-5 py-3 rounded-[5px]'>
                            <p className='font-[700]'>What do I need to bring with me?</p>
                            <IoIosArrowDown/>
                        </div>
                        <p className= {showFAQ5?'block px-5 py-3 bg-[]':'hidden'}>Bring your laptop and charger! All cameras, studio microphones, lighting rigs, and content production gear are provided on-site in our Brussels creator studio. Need a loaner laptop? Let us know at check-in.</p>
                    </div>
                </div>
            </section>
        </>
    )
}
export default HomePage;
