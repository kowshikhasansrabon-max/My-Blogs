
import { FaFacebookF, FaInstagram, FaTelegramPlane, FaTwitter } from 'react-icons/fa';


const TopHeader = () => {
    return (
        <div className='bg-linear-to-r from-[#5785FE] to-[#E85370]'>
            <div className='flex items-center justify-center lg:justify-between container mx-auto text-white text-xl py-1 px-5'>
                <div className='flex gap-4'>
                    <FaFacebookF />
                    <FaInstagram />
                    <FaTelegramPlane />
                    <FaTwitter />
                </div>
                <div className='hidden lg:block'>
                    <div className='flex text-xs gap-6 items-center'>
                        <p>About Us</p>
                        <p>Success Story</p>
                        <p>Projects</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TopHeader;