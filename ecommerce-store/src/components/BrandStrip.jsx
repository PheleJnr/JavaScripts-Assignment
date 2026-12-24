import versace from '../images/versace.svg'
import zara from '../images/zara.svg'
import gucci from '../images/gucci.svg'
import prada from '../images/prada.svg'
import calvinKlein from '../images/calvin-klein.svg'

const brands = [
    { name: 'Versace', logo: versace, size: 'h-[23px] lg:h-[33px]' },
    { name: 'Zara', logo: zara, size: 'h-[26px] lg:h-[38px]' },
    { name: 'Gucci', logo: gucci, size: 'h-[25px] lg:h-[36px]' },
    { name: 'Prada', logo: prada, size: 'h-[22px] lg:h-[32px]' },
    { name: 'Calvin Klein', logo: calvinKlein, size: 'h-[23px] lg:h-[33px]' },
]

function BrandStrip() {
    return (
        <section className="bg-black">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-4 px-4 py-6 lg:justify-between lg:py-11">
                {brands.map((brand) => (
                    <img key={brand.name} src={brand.logo} alt={brand.name} className={brand.size} />
                ))}
            </div>
        </section>
    )
}

export default BrandStrip