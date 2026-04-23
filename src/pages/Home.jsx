import Ultimate from "../components/ultimate"
import Deals from "../components/deals"
import Logos from "../components/logos"
import Arrivals from "../components/arrivals";
import FlatCap from "../components/flatcap";
import Follow from "../components/follow";
import Reviews from "../components/reviews";
import Subscribe from "../components/subscribe";
import Footer from "../components/footer";
import "../App.css";

const Home = () => {
  return (
    <div>
        <Ultimate/>
        <Logos/>
        <Deals/>
        <Arrivals/>
        <FlatCap/>
        <Follow/>
        <Reviews/>
        <Subscribe/>
        <Footer/>
    </div>
  )
}

export default Home