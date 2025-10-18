import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Container, Row, Col, Form } from 'react-bootstrap';

const ProductDetail = () => {
	let {id} = useParams();
	const [product, setProduct] = useState(null);
	const getProductDetail = async () =>{
		let url = `https://my-json-server.typicode.com/rena-react/react-htm/products/${id}`;
		let response = await fetch(url);
		let data = await response.json();
		console.log("data : ", data);
		setProduct(data);
	}
	useEffect(()=>{
		getProductDetail()
	},[])

	return (
		<Container>
			<Row>
				<Col className='product-img'>
					<img src={product?.img} alt=""></img>
				</Col>
				<Col className='product-data'>
					<div>{product?.title}</div>
					<div>￦{product?.price}</div>
					<div>
						<Form.Select size="sm">
							<option>Small select</option>
						</Form.Select>
					</div>
					<div>
						<button className="btn btn-primary">추가</button>
					</div>
				</Col>
			</Row>
		</Container>
	)
}

export default ProductDetail