import { createContext , useState } from 'react'

export const pageContainer = createContext()



export function PageinationContextProvider({children}) {

    const [productsPerPage , setProductsPerPage] = useState(4)
    const [currentPage , setCurrentPage] = useState(1)
    const [cartItems , setCartItems] = useState([])
    const [count , setCount] = useState(0)
    const [products , setProducts] = useState([])
    const [filteredCategoryLst , setFilteredCategoryLst] = useState([])

  return (
    <div>
      <pageContainer.Provider value={{productsPerPage,count,setCount,products,setProducts,filteredCategoryLst,
        setFilteredCategoryLst,setCurrentPage,cartItems,setCartItems,currentPage,setProductsPerPage}}>
        {children}
      </pageContainer.Provider>
    </div>
  )
}
