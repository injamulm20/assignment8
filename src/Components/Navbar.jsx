import { FaGithub } from "react-icons/fa";
import { VscThreeBars } from "react-icons/vsc";
import { Link } from 'react-router';
import LogoImg from "../assets/logo.png";

const Navbar = () => {

    const listItem = [
        <Link to="/">Home</Link>,
        <Link to="/apps">Apps</Link>,
        <Link to="/installation">Installation</Link>
    ]

    const goToGithub = () => {
    window.open("https://github.com/injamulm20", "_blank");
};

    return (
        <div className='flex justify-between items-center md:px-40  p-4 shadow-md bg-white'>
            <Link to="/">
                <div className='text-center flex items-center gap-2'>
                
                <img src={LogoImg} className="w-10" alt="" />
                <h1 className="text-xl font-bold text-blue-700">HERO.IO</h1>
                
            </div>
            </Link>
            <ul className='md:flex gap-4 hidden'>
                {
                    listItem.map((item, index)=><li key={index}>{item}</li>)
                }
            </ul>
            <div className="">
               <button onClick={goToGithub} className="hidden md:flex bg-gradient-to-r from-blue-700 to-blue-500 items-center py-2 px-4 rounded-sm gap-1 cursor-pointer text-white font-semibold"> <FaGithub></FaGithub> Contribute</button>
               <VscThreeBars className="md:hidden"></VscThreeBars>
            </div>
        </div>
    );
};

export default Navbar;