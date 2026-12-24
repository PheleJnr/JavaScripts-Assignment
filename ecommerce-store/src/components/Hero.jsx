import heroModel from '../images/hero-model.png'

const stats = [
    {number: '200+', label: 'International Brands'},
    {number: '2,000+', label: 'High-Quality Products'},
    {number: '30,000+', label: 'Happy Customers'},
]

function Star({className}) {
    return (
        <svg viewBox="0 0 100 100" fill="black" aria-hidden="true" className={className}>
            <path d="M50 0C53 30 70 47 100 50C70 53 53 70 50 100C47 70 30 53 0 50C30 47 47 30 50 0Z"/>
        </svg>
    )
}

function Hero() {
    return (
        <section className="overflow-hidden bg-[#F2F0F1]">
            <div className="mx-auto flex max-w-7xl flex-col px-4 md:min-h-[663px] md:flex-row">

                <div className="pt-10 md:w-1/2 md:pt-[100px] md:pb-20">
                    <h1 className="max-w-[315px] md:max-w-none font-heading text-[36px] font-bold leading-[34px] md:text-[44px] md:leading-none lg:text-[52px] xl:text-[64px]">
                        FIND CLOTHES{' '}
                        <br className="hidden md:block"/>
                        THAT MATCHES{' '}
                        <br className="hidden md:block"/>
                        YOUR STYLE
                    </h1>

                    <p className="mt-5 max-w-[545px] text-sm text-black/60 md:mt-8 md:text-base">
                        Browse through our diverse range of meticulously crafted garments,
                        designed to bring out your individuality and cater to your sense of style.
                    </p>

                    <button
                        type="button"
                        className="mt-6 w-full rounded-full bg-black py-4 font-medium text-white transition-colors hover:bg-gray-800 md:mt-8 md:w-[210px]"
                    >
                        Shop Now
                    </button>

                    <div
                        className="mt-5 flex flex-wrap justify-center gap-y-3 md:mt-12 md:flex-nowrap md:justify-start">
                        {stats.map((stat, index) => (
                            <div
                                key={stat.label}
                                className={`px-6 md:px-0 md:pr-3 md:last:pr-0 lg:pr-7 ${index === 1 ? 'border-l border-black/10 md:pl-3 lg:pl-7' : ''} ${index === 2 ? 'border-black/10 md:border-l md:pl-3 lg:pl-7' : ''}`}
                            >
                                <p className="text-2xl font-bold xl:text-[40px]">{stat.number}</p>
                                <p className="text-xs text-black/60 xl:text-base">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="relative mt-6 flex items-end justify-center md:mt-0 md:w-1/2">
                    <Star className="absolute right-0 top-8 w-[76px] md:top-[87px] md:w-[104px]"/>
                    <Star className="absolute left-0 top-[35%] w-11 md:top-[300px] md:w-14"/>

                    <img
                        src={heroModel}
                        alt="Two models wearing stylish clothing"
                        className="w-full max-w-[540px]"
                    />
                </div>

            </div>
        </section>
    )
}

export default Hero