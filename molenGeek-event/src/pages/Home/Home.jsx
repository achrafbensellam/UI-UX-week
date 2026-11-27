/** ============================ start besmillah ================================*/
import './Home.css';
import { FaArrowRight } from "react-icons/fa";
import heropic from '../../assets/img/hero.jpg'
function HomePage() {
    return (
        <>
            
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
        </>
    )
}
export default HomePage;
