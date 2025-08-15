import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import shoe from './img/bg-1.png';
import viteLogo from '/vite.svg'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Button,Container,Nav,Navbar } from 'react-bootstrap';
import data from './data.js'
import Detail from './page/Detail.jsx'
import {Routes, Route ,Link, useNavigate,Outlet} from 'react-router-dom' 
import axios from 'axios'
import Cart from './page/Cart.jsx';
import { QueryClient, QueryClientProvider, useQuery } from 'react-query'  

function App() {

  useEffect(()=>{
    localStorage.setItem('watched',JSON.stringify([]),[])
  })


  const [DivMenu, SetDivMenu] = useState([Divbox, Divbox2, Divbox3]);
  const [shoes,setshoes] = useState(data);
  let navigate = useNavigate();//1. 변수를 선언한다.
  let [탭,탭변경]=useState(0);

let result = useQuery('작명', ()=>
    axios.get('https://codingapple1.github.io/userdata.json')
    .then((a)=>{ return a.data })) 




  return (
    <div className="App">
     
      <Navbar bg="dark" data-bs-theme="dark">
        <Container fluid>
          <Navbar.Brand onClick={()=>{navigate('/')}} href="#home">SHOP</Navbar.Brand>
          <Nav className="me-auto">
      <Nav.Link onClick={() => navigate('/')}>Home</Nav.Link>
      <Nav.Link onClick={() => navigate('/detail/0')}>Features</Nav.Link>
      <Nav.Link onClick={() => navigate('/cart')}>Cart</Nav.Link>
    </Nav>

    {/* 오른쪽 Nav (새로 추가) */}
    <Nav className="ms-auto">
  { result.isLoading && <span className="text-white">로딩중...</span> }
  { result.error && <span className="text-danger">에러남 😢</span> }
  { result.data?.name && <span className="text-white">{result.data.name}</span> }
      
    </Nav>
        </Container> 

      </Navbar>
    

      <Routes>
        <Route
          path="/"
          element={
            <>
              <div
                className="main-bg"
                style={{ backgroundImage: 'url(' + shoe + ')' }}
              ></div>
             <div className="container">
  <div className="row">
    {shoes.map((a, i) => (
      <Card key={a.id} shoes={shoes[i]} i={i} />
    ))}
  </div>
</div>

             <button onClick={() => {
  axios.get('https://codingapple1.github.io/shop/data2.json')//데이더 get 요청
    .then((결과) => {
      console.log(결과.data)
      let copy =[...shoes,...결과.data];//[{},{},{}] 이거를{},{},{} 이렇게 만듬 
      setshoes(copy);
    })
    .catch((에러) => {
      console.error(에러); // 에러 처리 (선택 사항)
    });
}}>
  버튼
</button>

            </>
          }
        />
  <Route path="/detail/:id" element={<Detail shoes={shoes} />} />

<Route path="/event" element={<Event />}>
  <Route path="one" element={<One />} />
  <Route path="two" element={<Two />} />
</Route>

<Route path="*" element={<>없는 페이지</>} />
 <Route path="/cart" element={<Cart />} />

      </Routes>
    </div>
  );
}

// ✅ App 밖으로 컴포넌트 정의 이동
function Divbox({ shoes }) {
  return (
    <div className="box">
      <img
        src="https://codingapple1.github.io/shop/shoes1.jpg"
        alt=""
        width="80%"
      />
      <h4>{shoes[0].title}</h4>
      <p>{shoes[0].price}</p>
    </div>
  );
}

function Divbox2({ shoes }) {
  return (
    <div className="box">
      <img
        src="https://codingapple1.github.io/shop/shoes2.jpg"
        alt=""
        width="80%"
      />
      <h4>{shoes[1].title}</h4>
      <p>{shoes[1].price}</p>
    </div>
  );
}

function Divbox3({ shoes }) {
  return (
    <div className="box">
      <img
        src="https://codingapple1.github.io/shop/shoes3.jpg"
        alt=""
        width="80%"
      />
      <h4>{shoes[2].title}</h4>
      <p>{shoes[2].price}</p>
    </div>
  );
}

function Event(){
  return(
      <>
      <div>
        <h4>오늘의 이벤트</h4>
        <Outlet></Outlet>
      </div>
      </>
  )
}

function One(){
  return(
  <>
  <div>
    <p6>
      첫 주문시 양배추즙 서비스 
    </p6>
  </div>
  </>)
}

function Two(){
  return(
  <>
  <div>
    <p6>
      생일기념 쿠폰받기
    </p6>
  </div>
  </>)
}

function Card(props){
  const navigate = useNavigate(); 
  return (
    <div className="col-md-4"  style={{ cursor: 'pointer' }}
      onClick={() => navigate(`/detail/${props.i}`)}>
      <img
        src={`https://codingapple1.github.io/shop/shoes${props.i + 1}.jpg`}
        width="80%"
        alt=""
      />
      <h4>{props.shoes.title}</h4>
      <p>{props.shoes.price}</p>
    </div>
  )
}

export default App;
