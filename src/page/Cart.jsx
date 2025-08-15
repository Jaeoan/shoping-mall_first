// src/page/Cart.jsx
import React from "react";
import styled from "styled-components";
import { Container, Row, Col } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
// ⚠️ 파일명/대소문자 확인: 보통 ../store.js
import { changeName, increase, incrementCount } from "../Store.js";

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
`;
const Tr = styled.tr`
  border-bottom: 1px solid #ccc;
`;
const Th = styled.th`
  padding: 12px;
  background: #f8f9fa;
  font-weight: bold;
  font-size: 14px;
  border: 1px solid #ddd;
`;
const Td = styled.td`
  padding: 12px;
  text-align: center;
  font-size: 14px;
  border: 1px solid #ddd;
`;

function Cart() {
  const cart = useSelector((state) => state.cart);
  const user = useSelector((state) => state.user);
  const dispatch = useDispatch();

  return (
    <Container className="mt-4">
      <div style={{ marginBottom: 8 }}>
        {(typeof user === "string" ? user : user?.name ?? "사용자")}의 장바구니
        <h6>{user?.age}의 장바구니</h6>
        {/* 나이 +1 테스트 버튼 */}
        <button onClick={() => dispatch(increase())}>나이 +1</button>
        {/* 이름 변경 테스트 버튼 (선택) */}
        <button onClick={() => dispatch(changeName("park"))}>이름: park로</button>
      </div>
      <Row>
        <Col>
          <h2 className="mb-4">장바구니</h2>
          <Table>
            <thead>
              <Tr>
                <Th>#</Th>
                <Th>상품명</Th>
                <Th>수량</Th>
                <Th>변경하기</Th>
              </Tr>
            </thead>
            <tbody>
              {cart.map((item, i) => (
                <Tr key={item.id ?? i}>
                  <Td>{i + 1}</Td>
                  <Td>{item.name}</Td>
                  <Td>{item.count}</Td>
                  <Td>
                    {/* 수량 +1 */}
                    <button onClick={() => dispatch(incrementCount(item.id))}>
                      + 수량
                    </button>
                  </Td>
                </Tr>
              ))}
            </tbody>
          </Table>
        </Col>
      </Row>
    </Container>
  );
}

export default Cart;
