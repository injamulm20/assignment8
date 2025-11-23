import { BiX } from "react-icons/bi";
import { BsYoutube } from "react-icons/bs";
import { ImInstagram } from "react-icons/im";
import { TiSocialFacebookCircular } from "react-icons/ti";
import { Link } from "react-router";
import LogoImg from "../assets/logo.png";
const Footer = () => {
    return (
        <div className='bg-gray-800 grid grid-cols-1 md:grid-cols-6 gap-4 text-white p-4 md:px-20'>
            <div className='col-span-2'>
                <div className="flex items-center gap-1 mb-10">
                    <img src={LogoImg} className="w-10" alt="" />
                    <h1 className="text-2xl font-semibold">Hero Apps</h1>
                </div>
                <p className="text-gray-400">Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt esse autem at, laudantium dolores eaque expedita quidem eveniet, mollitia officiis aut porro harum minus distinctio ab ducimus labore laborum repellendus!</p>
            </div>
            <div>
                <h4 className="text-lg font-semibold">About Hero Apps</h4>
                <ul className="flex-col gap-2 text-gray-400 mt-4">
                    <li><Link to='/'>Newsroom</Link></li>
                    <li><Link to='/'>Leadership</Link></li>
                    <li><Link to='/'>Lorem, ipsum.</Link></li>
                    <li><Link to='/'>Lorem ipsum dolor sit.</Link></li>
                    <li><Link to='/'>Newsroom</Link></li>
                    
                </ul>
            </div>
            <div>
                <h4 className="text-lg font-semibold">About Hero Apps</h4>
                <ul className="flex-col gap-2 text-gray-400 mt-4">
                    <li><Link to='/'>Newsroom</Link></li>
                    <li><Link to='/'>Leadership</Link></li>
                    <li><Link to='/'>Lorem, ipsum.</Link></li>
                    <li><Link to='/'>Lorem ipsum dolor sit.</Link></li>
                    <li><Link to='/'>Newsroom</Link></li>
                    
                </ul>
            </div>
            <div>
                <h4 className="text-lg font-semibold">Social Icons</h4>
                <div className="text-2xl flex gap-4 items-center mt-4">
                    <TiSocialFacebookCircular></TiSocialFacebookCircular>
                    <BsYoutube></BsYoutube>
                    <BiX></BiX>
                    <ImInstagram></ImInstagram>
                </div>
            </div>
            
        </div>
    );
};

export default Footer;