import React, { useState, useEffect } from 'react'
import ProductCard from '../component/ProductCard'
import { Container, Row, Col } from 'react-bootstrap';
import { useSearchParams } from 'react-router-dom'

const ProductAll = () => {
	const [productList, setProductList] = useState([]); //ui에 보여줘야하는것은 useState에 보관해야한다.
	const [query, setQuery] = useSearchParams();

	const getProducts = async ()=>{
		let searchQuery = query.get('q')||"";
		console.log('쿼리 :', searchQuery);
		let url = `https://my-json-server.typicode.com/rena-react/react-htm/products?q=${searchQuery}`;
		let response = await fetch(url);
		let data = await response.json();
		//console.log('data :', data)
		setProductList(data);
	};

	useEffect(()=> { //api 사용하려면 useEffect를 이용해야
		getProducts();
	}, [query]);

	return (
		<div>
			<Container>
				<Row>
					{productList.map( (menu) => (
						<Col lg={3} key={menu.id}> <ProductCard item={menu}/> </Col>
					))}
				</Row>
			</Container>
		</div>
	)
}

export default ProductAll