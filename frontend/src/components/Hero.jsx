import { assets } from '../assets/assets'
import { Link } from 'react-router-dom'

const Hero = () => {
  return (
    <section className="hero-section relative overflow-hidden bg-[#f5f5f7]">
      <div className="mx-auto flex max-w-7xl flex-col-reverse items-center sm:flex-row">
        <div className="flex w-full items-center p-6 sm:w-1/2 sm:p-10 lg:p-16">
          <div className="max-w-[560px]">
            <p className="hero-eyebrow apple-fade-up text-[#1d1d1f]">
              Our Bestsellers
            </p>
            <h1 className="hero-title apple-fade-up mt-3" style={{ color: "var(--color-text)" }}>
              Latest
              <span className="block italic" style={{ color: "var(--color-primary)" }}>Arrivals</span>
            </h1>
            <p className="hero-subtitle apple-fade-up mt-4 text-[#5c534b]">
              Discover the season's most coveted pieces — thoughtfully curated,
              impeccably crafted, and designed to elevate your everyday style.
            </p>
            <div className="apple-fade-up mt-8 flex flex-wrap gap-4">
              <Link to="/collection" className="apple-btn">
                Shop Now
              </Link>
              <Link to="/about" className="apple-btn-outline">
                Learn More
              </Link>
            </div>
          </div>
        </div>
        <div className="apple-scale-in w-full sm:w-1/2">
          <img
            src={assets.hero_img}
            alt="Latest fashion arrivals"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;