/** ============================ start besmillah ================================*/
import './Header.css'
import { FaArrowRight } from "react-icons/fa";
function PageHeader() {
    return (
        <>
        <header className='bg-[rgb(220,233,240)] p-[1.5%8%] flex justify-between border-b items-center text-[#17203d] font-[500] text-[20px]'>
            <div className='flex border-b-4 border-[#cf063c] '>
                <span className='text-[25px] font-[800] relative top-2'>ALHOCIEMA</span>
                <span className='text-[#cf063c] relative top-4 right-0 font-[900] text-[18px]'>Tech.</span>
            </div>
            <div className='flex gap-[40px] font-[700] text-[18px]'>
                <p className='hover:border-b-3 cursor-pointer  hover:border-[red]'>Tracks</p>
                <p className='hover:border-b-3 cursor-pointer  hover:border-[red]'>Coaches</p>
                <p className='hover:border-b-3 cursor-pointer  hover:border-[red]'>FAQ</p>
            </div>
            <div className='flex gap-[20px]'>
                <button type='button' className='border hover:bg-[rgba(23,32,61,0.92)] hover:text-[white] px-4 cursor-pointer rounded-[10px]'>LogIn</button>
                <button type='button'className='flex items-center hover:shadow-[1px_1px_10px_1px_rgba(207,0,59,0.85)] justify-center gap-2 bg-[#cf063c] text-[17px] text-[rgb(194,202,203)] font-[600] p-2.5 rounded-[10px] cursor-pointer'>Register Now <FaArrowRight className='text-[15px] font-[100]'/></button>
            </div>
        </header>
        </>
    )
}
export default PageHeader;
