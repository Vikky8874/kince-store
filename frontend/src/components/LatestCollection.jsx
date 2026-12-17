import { useContext, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title'
import ProductItem from './ProductItem'
import useReveal from '../hooks/useReveal'

const LatestCollection = () => {
  const { products } = useContext(ShopContext)
  const [latestProducts] = useState(products.slice(0, 10))
  const headerRef = useReveal()
  const gridRef = useReveal({ delay: 200 })

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div ref={headerRef} className="reveal">
        <Title text1={'Latest'} text2={'Collection'} />
        <p className="apple-subtitle">
          Discover our newest arrivals — fresh styles curated for the season.
        </p>
      </div>

      <div ref={gridRef} className="reveal mt-14 grid grid-cols-2 gap-6 gap-y-12 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {latestProducts.map((item, index) => (
          <div key={item._id} className="apple-fade-up">
            <ProductItem
              id={item._id}
              image={item.image}
              name={item.name}
              price={item.price}
            />
          </div>
        ))}
      </div>
    </section>
  )
}

export default LatestCollection