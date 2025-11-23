import { useState } from "react";
import { BiDownload, BiStar, } from "react-icons/bi";
import { MdOutlineReviews } from "react-icons/md";
import { useLoaderData, useParams } from "react-router";
import { toast } from "react-toastify";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { saveAppToLocalStorage } from "../Utils/Db";

// const data = [
//     { name: "5 star", value: 12000 },
//     { name: "4 star", value: 8000 },
//     { name: "3 star", value: 3000 },
//     { name: "2 star", value: 2000 },
//     { name: "1 star", value: 1000 },
// ];

const Appdetails = () => {

    const { appid } = useParams();
    const appsData = useLoaderData();
    const bookIdConverted = Number(appid);

    const apps = appsData.find(app => app.id === bookIdConverted);

    const { image, companyName, downloads, ratingAvg, reviews, title, description, id, size, ratings} = apps;

    const [togol, setTogol] = useState(false)

    const handelinstall = () => {
        toast.success(`${title} installed Successfully`, {
            position: "top-center",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
        });
        saveAppToLocalStorage(id)
        setTogol(true)
    }

    //  sudhu matro ei ekta jinish Ai ke jigasa korechhi

    const formatDownloads = (num) => {
        // 1 Billion = 1,000,000,000  B
        if (num >= 1000000000) {
            return Math.round(num / 1000000000) + "B";
        }

        // 1 Million = 1,000,000  M
        if (num >= 1000000) {
            return Math.round(num / 1000000) + "M";
        }

        // 1 Thousand = 1,000 K
        if (num >= 1000) {
            return Math.round(num / 1000) + "K";
        }
        return num;
    };

    return (
        <div className="max-w-[1240px] mx-auto p-4 space-y-14">

            <div className="flex flex-col md:flex-row gap-10 items-start mt-6">

                <img
                    src={image}
                    alt={title}
                    className="w-52 h-52 rounded-xl object-cover"
                />

                <div className="space-y-3">

                    <h1 className="text-3xl font-bold">{title}</h1>
                    <p className="text-sm text-gray-500 font-semibold">
                        Developed by <span className="text-purple-700">{companyName}</span>
                    </p>

                    <hr className="border-purple-400 border w-full" />

                    <div className="flex gap-16 mt-4 text-sm font-medium">

                        <div className="flex flex-col items-center">
                            <BiDownload className="text-purple-600 text-4xl"></BiDownload>
                            <span className="text-gray-500">Downloads</span>
                            <span className="text-black text-2xl font-bold">{formatDownloads(downloads)}</span>
                        </div>

                        <div className="flex flex-col items-center">
                            <BiStar className="text-purple-600 text-4xl"></BiStar>
                            <span className="text-gray-500">Average Ratings</span>
                            <span className="text-black text-2xl font-bold">{ratingAvg}</span>
                        </div>

                        <div className="flex flex-col items-center">
                            <MdOutlineReviews className="text-purple-600 text-4xl"></MdOutlineReviews>
                            <span className="text-gray-500">Total Reviews</span>
                            <span className="text-black text-2xl font-bold">{formatDownloads(reviews)}</span>
                        </div>

                    </div>


                    <button onClick={handelinstall} disabled={togol} className={`mt-4 px-7 py-3 rounded-lg font-semibold cursor-pointer ${togol ? "bg-gray-400 cursor-not-allowed" : "bg-emerald-400 text-white"}`}>
                    {togol ? "Installed" : `Install Now ( ${size} MB )`}
                    </button>
                </div>
            </div>

            <hr className="border-gray-300 border w-full" />


            <div>
                <h2 className="text-3xl font-semibold mb-6">Ratings</h2>
                <div className="w-full h-72">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={ratings} layout="vertical">
                            <XAxis type="number" />
                            <YAxis
                                dataKey="name"
                                type="category"
                                tick={{ fill: "#10b981", fontSize: 14 }}
                                width={80}
                            />
                            <Tooltip />
                            <Bar dataKey="count" fill="#10b981" barSize={22} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <hr className="border-gray-300 border w-full" />


            <div className="space-y-4 pb-10">
                <h2 className="text-3xl font-semibold">Description</h2>
                <p className="text-gray-600 text-lg">
                    {description}
                </p>
            </div>

        </div>
    );
};

export default Appdetails;
