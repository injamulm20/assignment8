import { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import InstalledAppsCard from "../Components/InstalledAppsCard";
import { getAppFromLocalStorage } from "../Utils/Db";

const Installation = () => {

    const [installApp, setInstallApp] = useState([]);
    const [sortOrder, setSortOrder] = useState("");

    const appdata = useLoaderData();

    useEffect(()=>{
        const localdataId= getAppFromLocalStorage();
        const installData  = appdata.filter(app=> localdataId.includes(app.id))
        setInstallApp(installData)
    },[]);

    
 
    let finalData = [...installApp];
    
    if (sortOrder === "small") {
        finalData.sort((a, b) => a.size - b.size);  
    }
    if (sortOrder === "large") {
        finalData.sort((a, b) => b.size - a.size); 
    }


    return (
        <div className="max-w-[1240px] h-[100vh] mx-auto p-4">
            <div className="space-y-4 mt-4">
                <h1 className="text-center text-4xl font-semibold">Your Installed Apps</h1>
                <p className="text-center">Explore All Trending Apps on the Market developed by us</p>
                
                <div className="flex justify-between mt-10">
                    <h3 className="text-xl font-semibold">{finalData.length} Apps Found</h3>

                    <select
                        className="px-4 py-1 outline-none border rounded-sm"
                        value={sortOrder}
                        onChange={(e) => setSortOrder(e.target.value)}
                    >
                        <option value="">Sort By Size</option>
                        <option value="small">Small → Large</option>
                        <option value="large">Large → Small</option>
                    </select>
                </div>
            </div>

            <div>
                {finalData.map(app => (
                    <InstalledAppsCard
                        installApp={installApp}
                        setInstallApp={setInstallApp}
                        key={app.id}
                        app={app}
                    />
                ))}
            </div>
        </div>
    );
};

export default Installation;
