import { Link } from "react-router";
import Card from "./Card";

const TrendingApps = ({data}) => {
    const trending =[...data]
        .sort((a, b) => b.downloads - a.downloads)
        .slice(0, 8);


console.log(data)
    return (
        <div className="max-w-[1240px] mx-auto">
            <div className="text-center my-8">
                <h1 className="text-4xl font-semibold">Trending Apps</h1>
                <p className="mt-4">Explore All Trending Apps on the Market developed by us</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {trending.map(item => (
                    <Card key={item.id} item={item} />
                ))}

            </div>

            <div className="flex items-center justify-center">
                <button className="bg-gradient-to-r from-blue-700 to-blue-500 items-center py-2 px-10 rounded-sm gap-1 cursor-pointer my-10 font-semibold text-white"> <Link to="/apps">Show All </Link></button>
            </div>
        </div>


    );
};

export default TrendingApps;