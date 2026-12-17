import BestSeller from "../components/BestSeller"
import Hero from "../components/Hero"
import LatestCollection from "../components/LatestCollection"
import OurPolicy from "../components/OurPolicy"
import NewsLetterBox from "../components/NewsLetterBox"
const Home = () => {
  return (
    <div>
      <Hero className="reveal" />
      <LatestCollection className="reveal" />
      <BestSeller className="reveal" />
      <OurPolicy className="reveal" />
      <NewsLetterBox className="reveal" />
    </div>
  )
}

export default Home