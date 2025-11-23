import { useLoaderData } from 'react-router';
import Hero from '../Components/Hero';
import StatsSection from '../Components/StatsSection';
import TrendingApps from '../Components/TrendingApps';

const Home = () => {
    const data = useLoaderData()
    return (
        <div>
            <Hero></Hero>
            <StatsSection></StatsSection>
            <TrendingApps data={data}></TrendingApps>
        </div>
    );
};

export default Home;