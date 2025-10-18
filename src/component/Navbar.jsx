import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'; //어썸폰트 : 추가
import { faUser } from '@fortawesome/free-regular-svg-icons'; //어썸폰트 : 추가
import { faSearch } from '@fortawesome/free-solid-svg-icons'; //어썸폰트 : 추가
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
	const menuList = [
		"여성",
		"Diveded",
		"남성",
		"신생아/유아",
		"아동",
		"H&M Home",
		"Sale",
		"지속가능성",
	];

	const navigate = useNavigate();

	const goToLogin=()=>{
		navigate('/login')
	}

	const search = (event) => {
		if (event.key === "Enter" && !event.nativeEvent.isComposing) {
			const keyword = event.target.value.trim();
			navigate(keyword ? `/?q=${encodeURIComponent(keyword)}` : "/");
		}
	};

	return (
		<div>
			<div className='login-button' onClick={goToLogin}>
				<FontAwesomeIcon icon={faUser}/> 로그인
			</div>

			<div className='logo'>
				<img width={100} src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/H%26M-Logo.svg/1200px-H%26M-Logo.svg.png" alt=""/>
			</div>
			<div className='menu-area'>
				<ul className='menu-list'>
					{menuList.map( (menu ) => (
						<li key={menu}>{menu}</li>
					))}
				</ul>
				<div className='search'>
					<FontAwesomeIcon icon={faSearch}/>
					<input type="text" onKeyUp={search} />
				</div>
			</div>
		</div>
	)
}

export default Navbar