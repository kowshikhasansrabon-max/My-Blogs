import { useState } from 'react';
import { BiLogoTelegram } from 'react-icons/bi';
import { CiDark, CiMenuBurger } from 'react-icons/ci';
import { FiSearch } from 'react-icons/fi';
import { IoIosArrowDown } from 'react-icons/io';
import { FiMenu, FiX } from 'react-icons/fi';


const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <div className="shadow-xl">
            <div className="container mx-auto py-2 px-4">
                <div className="flex items-center justify-between">

                    <img className="w-36" src="/Image/logo-W.svg" alt="Logo" />
                    <div className="md:hidden text-3xl cursor-pointer" onClick={() => setMenuOpen(!menuOpen)}>
                        {menuOpen ? <FiX /> : <FiMenu />}
                    </div>

                    <div
                        className={`flex-col md:flex-row md:flex items-center gap-5 absolute md:static bg-white md:bg-transparent w-full md:w-auto left-0 top-14 md:top-0 transition-all duration-500 ease-in-out ${menuOpen ? 'flex' : 'hidden'
                            } md:justify-end z-10 shadow-md md:shadow-none`}>

                        <div className="flex flex-col md:flex-row md:items-center gap-5 px-4 md:px-0">
                            <div className="flex items-center gap-1 cursor-pointer lg:text-white text-black hover:text-[#E85370]">
                                <p>Home</p>
                                <IoIosArrowDown />
                            </div>
                            <div className="flex items-center gap-1 cursor-pointer lg:text-white text-black hover:text-[#E85370]">
                                <p>Lifestyle</p>
                            </div>
                            <div className="flex items-center gap-1 cursor-pointer lg:text-white text-black hover:text-[#E85370]">
                                <p>Features</p>
                                <IoIosArrowDown />
                            </div>
                            <div className="flex items-center gap-1 cursor-pointer lg:text-white text-black hover:text-[#E85370]">
                                <p>Post Layout</p>
                                <IoIosArrowDown />
                            </div>
                            <div className="flex items-center gap-1 cursor-pointer lg:text-white text-black hover:text-[#E85370]">
                                <p>Contact</p>
                                <IoIosArrowDown />
                            </div>

                            <div className="flex items-center gap-5 text-2xl mt-3 md:mt-0">
                                <div className="flex items-center gap-1 bg-[#E85370] text-white rounded-md px-4 py-1 hover:scale-110 duration-1000 cursor-pointer">
                                    <BiLogoTelegram />
                                    <p>Join Us</p>
                                </div>
                                <FiSearch className="cursor-pointer hover:text-[#E85370]" />
                                <CiDark className="cursor-pointer hover:text-[#E85370]" />
                            </div>
                        </div>
                        <div className='text-2xl'>
                            <CiMenuBurger />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Header;
