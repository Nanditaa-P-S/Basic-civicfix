import styled from "styled-components";

export const LoginWrapper = styled.div`
  min-height: 80vh;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const LoginCard = styled.div`
  background: white;
  padding: 30px;
  width: 100%;
  max-width: 400px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

export const Title = styled.h2`
  color: #0f4c81;
  margin: 0 0 24px 0;
  text-align: center;
`;

export const Input = styled.input`
  width: 100%;
  padding: 12px;
  margin-bottom: 12px;
  border-radius: 6px;
  border: 1px solid #ddd;
  font-size: 14px;
`;

export const Button = styled.button`
  width: 100%;
  padding: 12px;
  margin-bottom: 10px;
  background: #0f4c81;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  &:hover { background: #09345f; }
`;

export const Link = styled.p`
  text-align: center;
  margin-top: 16px;
  color: #666;
  font-size: 14px;
  
  span {
    color: #0f4c81;
    cursor: pointer;
    font-weight: 600;
    &:hover { text-decoration: underline; }
  }
`;
