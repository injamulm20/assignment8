
const StatsSection = () => {
    return (
        <div className="bg-blue-600 p-10 text-white">
            <h1 className="text-4xl text-center font-bold">Trusted by Millions, Built for You</h1>
            <div className="flex flex-col md:flex-row justify-around items-center mt-4 gap-4">
                <div className="text-center space-y-4">
                    <h6>Total Downloads</h6>
                    <h1 className="text-5xl font-bold">29.6M</h1>
                    <p className="text-sm">21% more than last month</p>
                </div>
                <div className="text-center space-y-4">
                    <h6>Total Downloads</h6>
                    <h1 className="text-5xl font-bold">906K</h1>
                    <p className="text-sm">21% more than last month</p>
                </div>
                <div className="text-center space-y-4">
                    <h6>Total Downloads</h6>
                    <h1 className="text-5xl font-bold">132+</h1>
                    <p className="text-sm">21% more than last month</p>
                </div>
                
            </div>
        </div>
    );
};

export default StatsSection;