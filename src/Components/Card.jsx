import { BsStarFill } from "react-icons/bs";
import { Link } from "react-router";


const Card = ({ item }) => {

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

    console.log(item)

    const { image, title, downloads, ratingAvg, id} = item
    return (
        <Link to={`/apps/${id}`}>
            <div className="bg-white p-4 rounded-sm">
            <img src={image} className="w-full h-52 rounded-xl object-cover" alt="" />
                <h4>{title}</h4>
                <div className='flex justify-between items-center'>
                    <span className="bg-gray-100 text-green-300 px-1 rounded-sm font-semibold">{formatDownloads(downloads)}</span>
                    <span className="flex gap-2 items-center"> <BsStarFill></BsStarFill>{ratingAvg}</span>
                </div>
            </div>
        </Link>
    );
};

export default Card;