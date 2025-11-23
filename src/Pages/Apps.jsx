import { useState } from "react";
import { CiSearch } from "react-icons/ci";
import { useLoaderData } from "react-router";
import Card from "../Components/Card";
import NotFound from "../Components/NotFound";

const Apps = () => {
    const data = useLoaderData();
    const [search, setSearch] = useState("");


    const filteredData = data.filter(item =>
        item.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="max-w-[1240px] mx-auto p-4">
            <div className="space-y-4 mt-4">
                <h1 className="text-center text-4xl font-bold text-gray-700 mt-10">Our All Applications</h1>
                <p className="text-center text-gray-400 font-semibold">Explore All Apps on the Market developed by us. We code for Millions</p>

                <div className="flex justify-between mt-10">
                    <h3 className="text-xl font-semibold">({filteredData.length}) Apps Found</h3>

                    <div className="relative">
    <CiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-xl" />

    <input
        type="text"
        placeholder="Search Apps"
        className="px-10 pr-4 py-1 border border-blue-400 focus:outline-blue-600 rounded-sm"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
    />
</div>

                </div>
            </div>




            {filteredData.length === 0 ? (
                <div className="flex justify-center items-center py-20">
                    <NotFound />
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
                    {filteredData.map(item => (
                        <Card key={item.id} item={item} />
                    ))}
                </div>
            )}



        </div>
    );
};

export default Apps;
