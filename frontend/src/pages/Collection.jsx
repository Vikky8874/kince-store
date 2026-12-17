import { useContext, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets'
import ProductItem from '../components/ProductItem'
import Title from '../components/Title'
import useReveal from '../hooks/useReveal'

const Collection = () => {
  const { products } = useContext(ShopContext)
  const [showFilter, setShowFilter] = useState(false)
  const [category, setCategory] = useState([])
  const [subCategory, setSubCategory] = useState([])
  const mainRef = useReveal()
  const sidebarRef = useReveal({ delay: 100 })

  const toggleCategory = (e) => {
    if (category.includes(e.target.value)) {
      setCategory(prev => prev.filter(item => item !== e.target.value))
    } else {
      setCategory(prev => [...prev, e.target.value])
    }
  }

  const toggleSubCategory = (e) => {
    if (subCategory.includes(e.target.value)) {
      setSubCategory(prev => prev.filter(item => item !== e.target.value))
    } else {
      setSubCategory(prev => [...prev, e.target.value])
    }
  }

  const filteredProducts = products.filter((item) => {
    if (category.length > 0 && !category.includes(item.category)) {
      return false
    }
    if (subCategory.length > 0 && !subCategory.includes(item.subCategory)) {
      return false
    }
    return true
  })

  return (
    <div className="flex flex-col gap-8 pt-10 sm:flex-row sm:gap-10">
      {/* Filter options */}
      <div ref={sidebarRef} className="reveal min-w-60">
        <button
          type="button"
          onClick={() => setShowFilter(!showFilter)}
          className="my-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-gray-900 cursor-pointer"
        >
          Filters
          <img
            className={`h-3 transition-transform duration-300 sm:hidden ${showFilter ? 'rotate-90' : ''}`}
            src={assets.dropdown_icon}
            alt=""
          />
        </button>

        {/* Category Filter */}
        <div className={`mt-6 rounded-xl border border-gray-100 bg-white p-5 shadow-soft ${showFilter ? '' : 'hidden'} sm:block`}>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gray-900">
            Categories
          </p>
          <div className="flex flex-col gap-3 text-sm text-gray-600">
            <label className="flex cursor-pointer items-center gap-3">
              <input
                className="h-4 w-4 rounded border-gray-300 accent-gray-900"
                type="checkbox"
                value="Men"
                onChange={toggleCategory}
              />
              Men
            </label>
            <label className="flex cursor-pointer items-center gap-3">
              <input
                className="h-4 w-4 rounded border-gray-300 accent-gray-900"
                type="checkbox"
                value="Women"
                onChange={toggleCategory}
              />
              Women
            </label>
            <label className="flex cursor-pointer items-center gap-3">
              <input
                className="h-4 w-4 rounded border-gray-300 accent-gray-900"
                type="checkbox"
                value="Kids"
                onChange={toggleCategory}
              />
              Kids
            </label>
          </div>
        </div>

        {/* SubCategory Filter */}
        <div className={`mt-4 rounded-xl border border-gray-100 bg-white p-5 shadow-soft ${showFilter ? '' : 'hidden'} sm:block`}>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gray-900">
            Type
          </p>
          <div className="flex flex-col gap-3 text-sm text-gray-600">
            <label className="flex cursor-pointer items-center gap-3">
              <input
                className="h-4 w-4 rounded border-gray-300 accent-gray-900"
                type="checkbox"
                value="Topwear"
                onChange={toggleSubCategory}
              />
              Topwear
            </label>
            <label className="flex cursor-pointer items-center gap-3">
              <input
                className="h-4 w-4 rounded border-gray-300 accent-gray-900"
                type="checkbox"
                value="Bottomwear"
                onChange={toggleSubCategory}
              />
              Bottomwear
            </label>
            <label className="flex cursor-pointer items-center gap-3">
              <input
                className="h-4 w-4 rounded border-gray-300 accent-gray-900"
                type="checkbox"
                value="Winterwear"
                onChange={toggleSubCategory}
              />
              Winterwear
            </label>
          </div>
        </div>
      </div>

      {/* Right side - Products */}
      <div className="flex-1">
        <div className="mb-8 flex items-center justify-between">
          <Title text1={'ALL'} text2={'COLLECTIONS'} />
          <p className="text-sm text-gray-400">{filteredProducts.length} Products</p>
        </div>

        <div className="grid grid-cols-2 gap-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
          {filteredProducts.map((item, index) => (
            <div key={item._id} className={`animate-fade-in-up delay-${Math.min(index * 100, 400)}`}>
              <ProductItem
                id={item._id}
                image={item.image}
                name={item.name}
                price={item.price}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Collection