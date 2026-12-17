import { assets } from "../assets/assets";
import Title from "../components/Title";
import useReveal from "../hooks/useReveal";

const About = () => {
  const mainRef = useReveal();
  return (
    <section className="py-12 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="pt-10 text-center">
          <Title text1={"About"} text2={"Us"} />
          <p className="apple-subtitle">
            Crafting exceptional fashion experiences since day one.
          </p>
        </div>

        <div ref={mainRef} className="my-16 flex flex-col gap-12 md:flex-row md:gap-16">
          <div className="w-full overflow-hidden rounded-3xl md:max-w-[480px]">
            <img
              className="h-full w-full object-cover"
              src={assets.about_img}
              alt="About Kince"
            />
          </div>
          <div className="flex flex-col justify-center gap-6 md:w-2/4">
            <p className="text-base leading-relaxed text-[#86868b]">
              Kince was founded with a simple mission: to provide high-quality fashion
              at accessible prices. We believe that great style should be available to
              everyone, without compromise.
            </p>
            <p className="text-base leading-relaxed text-[#86868b]">
              Our team carefully curates every product in our collection, working with
              trusted manufacturers to ensure exceptional quality, durability, and
              timeless design. From everyday essentials to statement pieces, we offer
              a diverse range of apparel for men, women, and kids.
            </p>
            <div className="mt-4 rounded-2xl bg-[#f5f5f7] p-6">
              <h3 className="text-xl font-semibold tracking-tight text-[#1d1d1f]">
                Our Mission
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#86868b]">
                To deliver a seamless online shopping experience with fast delivery,
                secure payments, and hassle-free returns — making premium fashion
                accessible to all.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="py-10 text-center">
        <Title text1={"Why"} text2={"Choose Us"} />
      </div>

      <div className="mb-20 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-3xl border border-[#d2d2d7]/60 bg-white p-8 transition-all duration-300 hover:shadow-lg reveal">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#0071e3]/10 text-[#0071e3]">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <h3 className="text-base font-semibold text-[#1d1d1f]">Quality Assurance</h3>
          <p className="mt-3 text-sm leading-relaxed text-[#86868b]">
            Every product undergoes rigorous quality checks to ensure it meets our
            high standards before reaching your doorstep.
          </p>
        </div>
        <div className="rounded-3xl border border-[#d2d2d7]/60 bg-white p-8 transition-all duration-300 hover:shadow-lg reveal">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#34c759]/10 text-[#34c759]">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-base font-semibold text-[#1d1d1f]">Convenience</h3>
          <p className="mt-3 text-sm leading-relaxed text-[#86868b]">
            Shop anytime, anywhere. Our platform is designed for a smooth and
            intuitive shopping experience across all devices.
          </p>
        </div>
        <div className="rounded-3xl border border-[#d2d2d7]/60 bg-white p-8 transition-all duration-300 hover:shadow-lg reveal">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#ff9f0a]/10 text-[#ff9f0a]">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </div>
          <h3 className="text-base font-semibold text-[#1d1d1f]">Exceptional Support</h3>
          <p className="mt-3 text-sm leading-relaxed text-[#86868b]">
            Our dedicated customer support team is available 24/7 to assist you
            with any questions or concerns.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About
