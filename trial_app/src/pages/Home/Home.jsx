import PopularDishes from '../../components/PopularDishes/Populardishes'
import BrowseByCategory from '../../components/BrowseByCategory/BrowseByCategory';
import HeroSection from '../../components/HeroSection/HeroSection'
import FeatureSelection from '../../components/FeatureSection/Features'

function Home() {
    return(
        <div>
            <HeroSection/>
            <FeatureSelection/>
            <PopularDishes/>
            <BrowseByCategory/>
        </div>
    )
}
export default Home;