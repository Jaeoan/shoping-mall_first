import { useParams } from 'react-router-dom';
import styled from 'styled-components';
import { useEffect, useState } from 'react';
import { additem } from '../Store';
import { useDispatch } from 'react-redux';
import {Routes, Route ,Link, useNavigate,Outlet} from 'react-router-dom' 
import { uselike } from '../hooks/like';






let ButtonContainer = styled.div`
  display: flex; justify-content: center; gap: 12px;
`;

let ShopButton = styled.button`
  background:#fff; border:1px solid #ddd; padding:10px 18px;
  font-size:16px; border-radius:8px; cursor:pointer;
  &:hover{ background:#f8f8f8; }
`;

function Detail({ shoes }) {
  const [isVisible, setIsVisible] = useState(true);
  const [탭, set탭] = useState(0);
  let dispatch =useDispatch()
  const { id: rawId } = useParams();
  const id = parseInt(rawId, 10);
  const 찾은상품 = shoes.find((x) => x.id === id);
    let navigate = useNavigate();
  useEffect(() => {
    const t = setTimeout(() => setIsVisible(false), 2000);
    return () => clearTimeout(t);
  }, []);

const [like, addlike] = uselike();
useEffect(()=>{
  let 꺼낸거 = localStorage.getItem('watched')
  꺼낸거 = JSON.parse(꺼낸거)
  꺼낸거.push(찾은상품.id)
  localStorage.setItem('watched', JSON.stringify(꺼낸거))
}, [])


  if (!찾은상품) return <div className="container">없는 상품입니다.</div>;

  return (
    <>
    
      {isVisible && (
        <div className="alert alert-warning text-center">2초 이내 구매시 할인</div>
      )}

      <div className="container">
        <div className="row">
          <div className="col-md-6">
            <img
              src={`https://codingapple1.github.io/shop/shoes${id + 1}.jpg`}
              width="100%"
              alt=""
            />
          </div>
    
          
          <div className="col-md-6">

            {like} <span onClick={()=>{addlike()}}>❤️</span>
            
            <h4 className="pt-5">{찾은상품.title}</h4>
            <p className="text-secondary mb-1">{찾은상품.content}</p>
            <p className="fw-bold fs-5">{찾은상품.price}원</p>
            <div className="d-flex gap-2">
              <button className="btn btn-danger" onClick={()=>{
                dispatch(additem({id:1, name:'Red Knit'}))
              }}>구매하기</button>
              <button className="btn btn-outline-secondary" onClick={()=>{
                navigate('/cart')
              }}>장바구니</button>
            </div>
          </div>
        </div>

        {/* 하단 버튼 */}
        <div className="row mt-4">
          <div className="col-12">
          
          </div>
        </div>

        {/* 탭 버튼 */}
        <div className="mt-4 d-flex justify-content-center gap-2">
          <TabButtons 탭={탭} set탭={set탭} />
        </div>

        {/* 탭 내용 */}
        <div className="mt-3">
          <TabContent 탭={탭} 상품={찾은상품} />
        </div>
      </div>
    </>
  );
}

/* ============ 분리 컴포넌트들 ============ */
function TabButtons({ 탭, set탭 }) {
  return (
    <>
      <button
        className={`btn ${탭===0?'btn-dark':'btn-outline-dark'}`}
        onClick={() => set탭(0)}
      >
        상세
      </button>
      <button
        className={`btn ${탭===1?'btn-dark':'btn-outline-dark'}`}
        onClick={() => set탭(1)}
      >
        리뷰
      </button>
      <button
        className={`btn ${탭===2?'btn-dark':'btn-outline-dark'}`}
        onClick={() => set탭(2)}
      >
        배송/환불
      </button>
    </>
  );
}

function TabContent({ 탭, 상품 }) {
  const [fade, setFade] = useState('start');

  useEffect(() => {
    setFade('start');
    const t = setTimeout(() => setFade('end'), 10);
    return () => clearTimeout(t);
  }, [탭]);

  return (
    <div className={`tab-content-box ${fade}`}>
      {탭 === 0 && <DetailTab 상품={상품} />}
      {탭 === 1 && <ReviewTab />}
      {탭 === 2 && <ShippingTab />}
    </div>
  );
}

/* 상세 탭 */
function DetailTab({ 상품 }) {
  return (
    <div className="p-3 border rounded-3">
      <h5 className="mb-3">상품 정보</h5>
      <ul className="mb-3">
        <li>모델명: {상품.title}</li>
        <li>소재: 합성 피혁 / 텍스타일</li>
        <li>색상: 블랙 · 화이트 · 베이지</li>
        <li>사이즈: 230–290 (5단위)</li>
      </ul>
      <p className="text-secondary">
        데일리로 신기 좋은 베이직 스니커즈. 가볍고 쿠셔닝이 좋아 오래 걸어도 편안합니다.
      </p>
    </div>
  );
}

/* 리뷰 탭 */
function ReviewTab() {
  const reviews = [
    { user: 'jin***', rate: 5, text: '가볍고 좋아요. 정사이즈 추천!' },
    { user: 'sun***', rate: 4, text: '색감 예뻐요. 끈이 조금 길어요.' },
    { user: 'eun***', rate: 5, text: '하루 종일 신어도 편안합니다.' },
  ];
  return (
    <div className="p-3 border rounded-3">
      <h5 className="mb-3">구매 후기</h5>
      {reviews.map((r, i) => (
        <div key={i} className="d-flex justify-content-between align-items-start py-2 border-bottom">
          <div>
            <div className="fw-semibold">{r.user}</div>
            <div className="text-secondary">{r.text}</div>
          </div>
          <div className="ms-3" aria-label={`별점 ${r.rate}점`}>
            {'★★★★★'.slice(0, r.rate)}
          </div>
        </div>
      ))}
    </div>
  );
}

/* 배송/환불 탭 */
function ShippingTab() {
  return (
    <div className="p-3 border rounded-3">
      <h5 className="mb-3">배송/환불 안내</h5>
      <div className="row g-3">
        <div className="col-md-6">
          <div className="p-3 border rounded-3 h-100">
            <h6 className="mb-2">배송 안내</h6>
            <ul className="mb-0">
              <li>평일 오후 2시 이전 결제 시 당일 출고</li>
              <li>배송기간: 평균 1–3일 (도서산간 2–5일)</li>
              <li>배송비: 3,000원 (5만원 이상 무료)</li>
            </ul>
          </div>
        </div>
        <div className="col-md-6">
          <div className="p-3 border rounded-3 h-100">
            <h6 className="mb-2">교환/환불</h6>
            <ul className="mb-0">
              <li>수령 후 7일 이내 신청 가능</li>
              <li>단순 변심 왕복 배송비 6,000원</li>
              <li>불량/오배송은 판매자 부담</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Detail;
