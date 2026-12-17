import { useContext, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import ProductItem from './ProductItem'
import Title from './Title'
import useReveal from '../hooks/useReveal'

const BestSeller = () => {
  const { products } = useContext(ShopContext)
  const [bestSeller] = useState(products.filter((item) => item.bestseller).slice(0, 5))
  const headerRef = useReveal()
  const gridRef = useReveal({ delay: 200 })

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div ref={headerRef} className="reveal">
        <Title text1={'Best'} text2={'Seller'} />
        <p className="apple-subtitle">
          Handpicked favorites loved by our customers. Quality you can trust,
          style you'll love.
        </p>
      </div>

      <div ref={gridRef} className="reveal mt-14 grid grid-cols-2 gap-6 gap-y-12 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {bestSeller.map((item, index) => (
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

export default BestSeller