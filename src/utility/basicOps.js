import React from 'react'

function basicOps(props) {
    const {productsPerPage , currentPage , filteredArr} = props

    let startIdx = (currentPage-1)*productsPerPage
    let endIdx = startIdx + productsPerPage
    let details =  filteredArr.slice(startIdx,endIdx)

    return details
}

export default basicOps
