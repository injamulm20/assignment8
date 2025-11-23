import { BiDownload } from "react-icons/bi";
import { BsStarFill } from "react-icons/bs";
import { toast } from 'react-toastify';
import { getAppFromLocalStorage, removeAppFromLocalStorage } from "../Utils/Db";

const InstalledAppsCard = ({ app, setInstallApp, installApp }) => {
    const {image, title, size, ratingAvg, downloads, id } = app

    const handelUnstall = () => {

        toast.warn(`🗑️ ${title} un-installed from your Devicce`, {
            position: "top-center",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",

        });
        removeAppFromLocalStorage(id)
        const localdataIds = getAppFromLocalStorage()
        const updatedId = installApp.filter(item => localdataIds.includes(item.id))
        setInstallApp(updatedId)

    }

const formatDownloads = (num) => {
        // 1 Billion = 1,000,000,000 → B
        if (num >= 1000000000) {
            return Math.round(num / 1000000000) + "B";
        }

        // 1 Million = 1,000,000 → M
        if (num >= 1000000) {
            return Math.round(num / 1000000) + "M";
        }

        // 1 Thousand = 1,000 → K
        if (num >= 1000) {
            return Math.round(num / 1000) + "K";
        }

        // ছোট সংখ্যা হলে 그대로 দেখাবে
        return num;
    };


    return (
        <div className="flex justify-between bg-white p-4 mt-4 rounded-sm">
            <div className="flex gap-4">
                <img src={image} alt="" className="w-20 rounded-sm" />
                <div className="flex flex-col justify-center gap-4">
                    <h1>{title}</h1>
                    <div className='flex gap-10 items-center'>
                        <span className="bg-gray-100 text-green-300 px-1 rounded-sm font-semibold flex items-center gap-2"> <BiDownload></BiDownload> {formatDownloads(downloads)}</span>
                        <span className="text-amber-300 flex gap-2 items-center"> <BsStarFill></BsStarFill> {ratingAvg}</span>
                        <span>{size} MB</span>
                    </div>
                </div>
            </div>
            <div className="flex items-center">
                <button onClick={handelUnstall} className="bg-green-400 px-4 py-1 text-white rounded-sm cursor-pointer">Unstall</button>
            </div>
        </div>
    );
};

export default InstalledAppsCard;