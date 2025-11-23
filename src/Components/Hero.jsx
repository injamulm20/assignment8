import { FaAppStore, FaGooglePlay } from "react-icons/fa6";
import heroImg from "../assets/hero.png";

const Hero = () => {

    const goToGoolePlay = ()=>{
        window.open("https://play.google.com/", "_blank")
    }

    const goToAppStore = ()=>{
        window.open("https://www.apple.com/app-store/", "_blank")
    }


    return (
        <div className='flex flex-col justify-center items-center text-center px-4'>
            <div className="md:w-1/2 mx-auto space-y-4">
                <h1 className="text-6xl font-bold pt-10 md:w-120 mx-auto">We Build <span className="text-blue-500">Productive</span> Apps</h1>
                <p>At HERO.IO we craft innovative apps designed to make everyday life simpler, smarter, and more exciting.Our goal is to turn your ideas into digital experiences that truly make an impact.</p>
                <div className="mb-4 flex gap-4 justify-center items-center">
                    <button onClick={goToGoolePlay} className="border border-gray-200 bg-white px-4 py-2 font-semibold rounded-sm flex items-center gap-2 cursor-pointer"><FaGooglePlay></FaGooglePlay>Google Play</button>
                    <button onClick={goToAppStore} className="border bg-white border-gray-200 px-4 font-semibold py-2 rounded-sm flex items-center gap-2 cursor-pointer"><FaAppStore></FaAppStore> App Stor</button>
                </div>
            </div>
            <img src={heroImg} alt="" />
        </div>
    );
};

export default Hero;