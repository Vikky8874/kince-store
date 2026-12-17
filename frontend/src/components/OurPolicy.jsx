import { assets } from "../assets/assets";

const OurPolicy = () => {
  return (
    <section className="bg-[#f5f5f7]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-20 sm:grid-cols-3 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-sm">
            <img src={assets.exchange_icon} className="w-8" alt="Easy exchange" />
          </div>
          <p className="text-base font-semibold text-[#1d1d1f]">
            Easy Exchange Policy
          </p>
          <p className="mt-2 text-sm text-[#86868b]">
            We offer a hassle-free exchange policy.
          </p>
        </div>
        <div className="flex flex-col items-center text-center">
          <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-sm">
            <img src={assets.quality_icon} className="w-8" alt="7 days return" />
          </div>
          <p className="text-base font-semibold text-[#1d1d1f]">
            7 Days Return Policy
          </p>
          <p className="mt-2 text-sm text-[#86868b]">
            We provide 7 days free return policy.
          </p>
        </div>
        <div className="flex flex-col items-center text-center">
          <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-sm">
            <img src={assets.support_img} className="w-8" alt="Customer support" />
          </div>
          <p className="text-base font-semibold text-[#1d1d1f]">
            Best Customer Support
          </p>
          <p className="mt-2 text-sm text-[#86868b]">
            We provide 24/7 customer support.
          </p>
        </div>
      </div>
    </section>
  );
};

export default OurPolicy;