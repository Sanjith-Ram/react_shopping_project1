import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import basicOps from '../../utility/basicOps'
import { FaArrowAltCircleRight } from "react-icons/fa";
import { FaArrowAltCircleLeft } from "react-icons/fa";
import { pageContainer } from '../../context/PageinationContextProvider';
import { useDarkContext } from '../../context/DarkModeContextProvider';


function onIncrementComp(prod1,prod2){
    if(prod1.price>prod2.price){
        return 1
    }else{
        return -1
    }
}

function onDecrementComp(prod1,prod2){
    if(prod1.price<prod2.price){
        return 1
    }else{
        return -1
    }
}

function Home() {
    
    const [searchTerm , setSearchTerm] = useState('')
    const [sortStatus , setSortStatus] = useState(0)
    const [categoryList , setCategoryList] = useState([])
      
   
    const {productsPerPage,setCurrentPage,currentPage,count,setCount,products,setProducts,filteredCategoryLst,
        setFilteredCategoryLst,setProductsPerPage,cartItems,setCartItems} = useContext(pageContainer)

    const {darkMode,toggleDarkMode} = useDarkContext();

    const onSearchingProduct = (event)=>{
        setSearchTerm(event.target.value)
    }


    const filteredArr = filteredCategoryLst.filter(eachProduct => (
        eachProduct.title.toLowerCase().includes(searchTerm.toLowerCase())
    ))

    useEffect(()=>{
        const getData = async () =>{
            const response = await fetch("https://fakestoreapi.com/products")
            const responseData = await response.json()
            const formattedData = responseData.map(each=>{
                const inCartItem = cartItems.find(item => each.id===item.id)
                return {...each,
                        btnStatus:inCartItem?true:false,
                        prodCount:inCartItem?inCartItem.prodCount:0
                    }
            })
            setProducts(formattedData)
            setFilteredCategoryLst(formattedData)
            console.log(formattedData)
        }
        getData()
    },[])

    let sortedfilteredArr = filteredArr

    if(sortStatus!==0){
        if(sortStatus===1){
            sortedfilteredArr = sortedfilteredArr.sort(onIncrementComp)
        }else{
            sortedfilteredArr = sortedfilteredArr.sort(onDecrementComp)
        }
    }

    useEffect(()=>{
        const getCategories = async () => {
            const categoryResponse = await fetch("https://fakestoreapi.com/products/categories")
            const categoryData = await categoryResponse.json()
            setCategoryList(categoryData)
        }
        getCategories()
    },[])

    const filterCategory = (categoryName) => {
        const filteredCategoryProducts = products.filter(each => (
                each.category===categoryName
        )) 
        setFilteredCategoryLst(filteredCategoryProducts)
        setCurrentPage(1)
    }

    let details = basicOps({productsPerPage , currentPage , filteredArr})
    let totalPages = Math.ceil(filteredCategoryLst.length/productsPerPage)
    console.log(details)

    const addingProdtoCart = (each) => {
        setCount(prev=>prev+1)
        const updatedProducts = products.map(prod => {
            if (prod.id === each.id) {
                return { ...prod, btnStatus: true ,prodCount:1};
            }
            return prod;
        });

        setProducts(updatedProducts);

    // Update the filtered list based on category or search term
        const updatedFiltered = updatedProducts.filter(prod =>
            filteredCategoryLst.some(filtered => filtered.id === prod.id)
        );
        setFilteredCategoryLst(updatedFiltered);
        
        const addedProduct = { ...each, prodCount: 1};
        setCartItems([...cartItems, addedProduct]);
    };

    const onIncrementProdCount = (prodId) => {
        const addedProducts = products.map(prod => {
            if (prod.id === prodId) {
                return { ...prod, prodCount:prod.prodCount+1};
            }
                return prod;
            });
            setProducts(addedProducts)
        
        const updatedCartItemsOnInc = cartItems.map(each => {
            if(prodId===each.id){
                return {...each,prodCount:each.prodCount+1}
            }else{
                return each
            }
        })
        setCartItems(updatedCartItemsOnInc)

    
        const updatedFilteredProd = addedProducts.filter(prod =>
        filteredCategoryLst.some(filtered => filtered.id === prod.id)
    );

    setFilteredCategoryLst(updatedFilteredProd);

    }

    const onDecrementProdCount = (prodId) => {
        const removedProd = products.map(each => {
            if(each.id===prodId && each.prodCount > 1){
                return {...each,prodCount:each.prodCount-1}
            }else{
                return each
            }
        })
        setProducts(removedProd)

        const updatedCartItemsOnDec = cartItems.map(each => {
            if(prodId===each.id && each.prodCount > 1){
                return {...each,prodCount:each.prodCount-1}
            }else{
                return each
            }
        })
        setCartItems(updatedCartItemsOnDec)

        const updatedFiltered = removedProd.filter(prod =>
        filteredCategoryLst.some(filtered => filtered.id === prod.id)
    );

        setFilteredCategoryLst(updatedFiltered);
    }

    return (
        <>
            <main className={darkMode?'dark':''}>
                <div className="min-h-screen text-white pb-20  bg-white text-black dark:bg-gray-900 dark:text-white">
                {filteredCategoryLst.length === 0 ? (
                    <div className="h-screen w-screen flex justify-center items-center">
                        <h1 className="text-4xl font-bold">Loading....</h1>
                    </div>
                ) : (
                <div className="w-full flex flex-col justify-center items-center px-4">
                    <header className="w-full flex flex-col md:flex-row justify-between items-center p-4 mb-4 ">
                    <div className="flex flex-wrap justify-center gap-2 ml-[500px]">
                        <input
                            placeholder="Search for the products"
                            className="text-black dark:text-white w-[220px] p-2 bg-transparent border-2 border-gray-600 rounded-lg placeholder:text-gray-400"
                            value={searchTerm}
                            onChange={onSearchingProduct}
                        />
                        <div className="flex justify-center items-center">
                            <button
                                className="hover:scale-110 transition-transform duration-150"
                                onClick={() => setSortStatus(1)}
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    className="size-6 bg-white rounded-full p-1 text-black"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm.53 5.47a.75.75 0 0 0-1.06 0l-3 3a.75.75 0 1 0 1.06 1.06l1.72-1.72v5.69a.75.75 0 0 0 1.5 0v-5.69l1.72 1.72a.75.75 0 1 0 1.06-1.06l-3-3Z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                            </button>
                        </div>
                        <div className="flex justify-center items-center">
                            <button
                                className="hover:scale-110 transition-transform duration-150"
                                onClick={() => setSortStatus(-1)}
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    className="size-6 bg-white rounded-full p-1 text-black"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm-.53 14.03a.75.75 0 0 0 1.06 0l3-3a.75.75 0 1 0-1.06-1.06l-1.72 1.72V8.25a.75.75 0 0 0-1.5 0v5.69l-1.72-1.72a.75.75 0 0 0-1.06 1.06l3 3Z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>

                    <div className="mt-4 md:mt-0 flex flex-row justify-around gap-6 text-lg font-semibold">
                        <Link to="/" className="hover:text-blue-400 dark:text-white text-black transition-colors">Home</Link>
                        <Link to="/user" className="hover:text-blue-400 dark:text-white text-black transition-colors">Users</Link>
                        <Link to="/cart" className="hover:text-blue-400 dark:text-white text-black transition-colors flex flex-row">Cart{count>0 ? 
                            <div className='flex justify-center items-center font-bold rounded-full bg-green-600 h-[15px] p-1 w-[15px] m-1 text-black text-[10px]'>{count}</div>:null}
                        </Link>
                    </div>

                    <div className='flex'>{
                        darkMode?<button className='bg-black' onClick={toggleDarkMode}>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
                            </svg>

                        </button>:
                        <button className='bg-black' onClick={toggleDarkMode}>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
                            </svg>

                        </button>

                        }
                        
                    </div>
                    </header>
                    
                    <div className={darkMode?'dark':''}>
                        <ul className="flex flex-wrap justify-center gap-3 mb-4 bg-white text-black dark:bg-gray-900 dark:text-white">
                    <li key={'All_Categories'}>
                        <button
                            onClick={() => {setFilteredCategoryLst(products)
                                setCurrentPage(1)
                            }}
                            className="font-bold p-2 h-10 w-36 rounded-xl bg-white text-black border-2 border-black hover:bg-blue-200"
                        >
                            All Categories
                        </button>
                    </li>
                    {categoryList.map((eachCategory) => (
                        <li key={eachCategory}>
                            <button
                                onClick={() => filterCategory(eachCategory)}
                                className="font-bold p-2 h-10 w-40 rounded-xl bg-white text-black border-2 border-black hover:bg-blue-200"
                            >
                                {eachCategory}
                            </button>
                        </li>
                    ))}
                        </ul>

                        <ul className=" mt-4 flex flex-wrap gap-6 justify-center px-2  bg-white text-black dark:bg-gray-900 dark:text-white">
                    {details.length === 0 ? (
                        <div className="flex justify-center items-center h-[60vh] w-full">
                            <h1 className="text-5xl font-bold text-red-500">No Products Found</h1>
                        </div>
                    ) : (
                        details.map((each) => (
                            <li
                                key={each.id}
                                className="list-none rounded-xl bg-white w-[280px] border-2 p-4 flex flex-col items-center justify-center border-black shadow-md hover:scale-105 duration-200"
                            >
                                <img src={each.image} className="h-32 w-32 object-contain mb-2" />
                                <div className="text-left w-full px-2">
                                    <h1 className="text-sm font-bold text-gray-700">Title:</h1>
                                    <p className="mb-1 text-black">{each.title}</p>
                                    <h1 className="text-sm font-bold text-gray-700">Price:</h1>
                                    <p className="text-[#3674B5] text-xl font-bold">${each.price}</p>
                                </div>
                                {each.btnStatus ? <div className='p-2 mt-auto flex flex-row justify-center items-center'>
                                    <button className='bg-green-600 p-2 m-1 rounded-lg text-whit' onClick={() => onDecrementProdCount(each.id)}>-</button>
                                    <h1 className='text-black font-bold mx-2'>{each.prodCount}</h1>
                                    <button className='bg-green-600 p-2 m-1 rounded-lg text-whit' onClick={() => onIncrementProdCount(each.id)}>+</button>
                                </div>
                                 : <button className='bg-green-600 mt-auto text-white rounded-lg  p-2 font-semibold' onClick={()=>addingProdtoCart(each)}>Add to cart</button>
                                }
                            </li>
                        ))
                    )}
                        </ul>

                        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-6 text-white text-xl items-center ">
                    <button
                        className="hover:text-blue-500 bg-black p-1 rounded-full"
                        onClick={() => {
                            if (currentPage > 1) {
                                setCurrentPage((prev) => prev - 1);
                            }
                        }}
                    >
                        <FaArrowAltCircleLeft />
                    </button>
                    <h1 className="text-2xl font-bold text-black dark:text-white">{currentPage}</h1>
                    <button
                        className="hover:text-blue-500 bg-black p-1 rounded-full"
                        onClick={() => {
                            if (currentPage < totalPages) {
                                setCurrentPage((prev) => prev + 1);
                            }
                        }}
                    >
                        <FaArrowAltCircleRight />
                    </button>
                        </div>
                    </div>
                </div>
                )}
                </div>
            </main>
        </>
    )
}

export default Home
