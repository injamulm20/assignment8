const Loading = () => {
    return (
        <div className="fixed inset-0 bg-white/70 backdrop-blur-sm z-[9999] flex justify-center items-center">
            <span className="loading loading-infinity loading-lg scale-[2] text-blue-600"></span>
        </div>
    );
};

export default Loading;
