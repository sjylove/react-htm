import { useState, useEffect } from 'react'
import './App.css'
import { Routes, Route } from "react-router-dom";
import ProductAll from './Page/ProductAll';
import Login from './Page/Login';
import ProductDetail from './Page/ProductDetail';
import Navbar from './component/Navbar';
import 'bootstrap/dist/css/bootstrap.min.css'
import PrivateRoute from './route/PrivateRoute'

//1. 전체상품페이지, 로그인, 상품상세페이지
//1-1. 네비게이션바
//2. 전체상품페이지 : 전체상품 보기
//3. 로그인 버튼을 누르면 로그인페이지가 나온다
//4. 상품디테일을 눌렀으나 로그인 안되있을 경우 로그인페이지가 먼저 나온다
//5. 로그인이 되어있을경우 상품디테일페이지를 볼수 있다

//6. 로그아웃 버튼 클릭시 로그아웃이 된다
//7. 로그아웃 되면 상품디테일을 볼수 없다. 다시 로그인 페이지보인다
//8. 로그인을 하면 로그아웃이 보이고, 로그아웃을 하면 로그인이 보인다
//9. 상품을 검색할수 있다

function App() {
	//const [count, setCount] = useState(0)

	const [authenticate, setAuthenticate] = useState(false); //false는 로그인 안됨 / true면 로그인됨
	useEffect(()=>{
		console.log(authenticate)
	},[authenticate])
	return (
		<div>
			<Navbar />
			<Routes>
				<Route path="/" element={<ProductAll/>}/>
				<Route path="/login" element={<Login setAuthenticate={setAuthenticate}/>} />
				<Route path="/product/:id" element={<PrivateRoute authenticate={authenticate}/>}/>
			</Routes>
		</div>
	)
}

export default App
