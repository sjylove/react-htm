import React from 'react'
import { useNavigate } from 'react-router-dom'

const ProductCard = ({ item }) => {
	const navigate = useNavigate()
	const showDetail =()=>{
		navigate(`/product/${item.id}`)
	}

	return (
		<div className="card-area" onClick={showDetail}>
			<div className='item-img'><img src={item?.img} alt=""/></div>
			<div>{item?.title}</div>
			<div>￦{item?.price}</div>
			<div>{item?.new ? "신제품" : ""}</div>
			<div>{item?.size}</div>
		</div>
	)
}

export default ProductCard