/** ============================ start besmillah ================================*/
import foot from '../assets/img/foot1.jpg'
import {
    MapPin,
    Mail,
    Phone,
    Clock,
    ShieldCheck,
    ExternalLink,
} from "lucide-react";
import { TiSocialFacebook, TiSocialLinkedin } from "react-icons/ti";
import { RiWhatsappFill } from 'react-icons/ri'
import { SlSocialYoutube } from 'react-icons/sl'
function PageFooter() {
    return (
        <>
            <footer className="relative ">
                <img src={foot}alt=""className="absolute inset-0 -z-20 h-full w-full object-cover object-center"/>
                <div className="backdrop-blur-[3px] px-[8%] py-[4%] bg-[rgba(0,0,0,0.4)]">

                    <div className="grid grid-cols-3 gap-[70px] ">
                        <div className="">
                            <div className='flex border-b-4 border-[#cf063c] w-fit '>
                                <span className='text-[25px] font-[800] relative top-2 text-white'>ALHOCIEMA</span>
                                <span className='text-[#cf063c] relative top-4 right-0 font-[900] text-[18px]'>Tech.</span>
                            </div>

                            <p className=" text-[white] py-[20px]">
                                An initiative by MolenGeek Brussels empowering the next generation
                                of developers, designers, AI builders, and digital creators.
                            </p>

                            <div className="inline-flex items-center gap-2 pt-1 text-sm font-medium text-slate-200">
                                <ShieldCheck className="h-5 w-5 shrink-0 text-[red]" />
                                <span>Accessible tech & creator education open to all</span>
                            </div>
                        </div>
                        <div>
                            <h2 className="text-xs font-bold text-white">
                                CAMPUS & CONTACT
                            </h2>
                            <ul className="mt-5 space-y-4 text-sm">
                                <li className="flex items-start gap-3">
                                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[red]"/>
                                    <span className='text-[white]'>
                                        Place de la Minoterie 10,
                                        <br />
                                        1080 Molenbeek-Saint-Jean, Brussels
                                    </span>
                                </li>

                                <li className="flex items-center gap-3">
                                    <Mail className="h-4 w-4 shrink-0 text-[red]"/>
                                    <p className="transition hover:text-[red] text-white">techcamp@molengeek.com</p>
                                </li>

                                <li className="flex items-center gap-3">
                                    <Phone
                                        className="h-4 w-4 shrink-0 text-[red]"
                                        aria-hidden="true"
                                    />
                                    <p className="transition hover:text-[red] text-[white]"> +32 2 513 78 00</p>
                                </li>

                                <li className="flex items-center gap-3">
                                    <Clock className="h-4 w-4 shrink-0 text-[red]"/>
                                    <span className='text-[white]'>March 14-16, 2026 - 09:30 - 17:30</span>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h2 className="text-xs font-bold text-white mb-3">
                                FOLLOW MOLENGEEK
                            </h2>
                            <p className='flex items-center text-[white] cursor-pointer hover:text-[red]'><TiSocialFacebook className='text-red-500 text-[35px] p-[8px] bg-white rounded-[5px] cursor-pointer hover:bg-[red] hover:text-[white] mr-2 mt-2' /> facebook</p>
                            <p className='flex items-center text-[white] cursor-pointer hover:text-[red]'><TiSocialLinkedin className='text-red-500 text-[35px] p-[8px] bg-white rounded-[5px] cursor-pointer hover:bg-[red] hover:text-[white] mr-2 mt-2' /> linkedin</p>
                            <p className='flex items-center text-[white] cursor-pointer hover:text-[red]'><SlSocialYoutube className='text-red-500 text-[35px] p-[8px] bg-white rounded-[5px] cursor-pointer hover:bg-[red] hover:text-[white] mr-2 mt-2' /> youtube</p>
                            <p className='flex items-center text-[white] cursor-pointer hover:text-[red]'><RiWhatsappFill className='text-red-500 text-[35px] p-[8px] bg-white rounded-[5px] cursor-pointer hover:bg-[red] hover:text-[white] mr-2 mt-2' /> whatsapp</p>

                        </div>
                    </div>

                    <div className="mt-12 border-t border-[red] pt-6 flex items-center justify-between gap-4 text-xs text-[white] ">
                        <p>&copy; 2026 MolenGeek ASBL &middot; TechCamp Brussels. All rights reserved.</p>
                        <p>Built with React & Tailwind CSS &middot; WCAG AA/AAA High Contrast</p>
                    </div>
                </div>
            </footer>
        </>
    )
}
export default PageFooter;
