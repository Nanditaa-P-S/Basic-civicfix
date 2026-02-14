import styled from "styled-components";

export const Card = styled.div`
  background: #ffffff;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0 4px 16px rgba(0,0,0,0.12);
    transform: translateY(-2px);
  }
`;

export const Title = styled.h3`
  color: #0f4c81;
  margin: 0 0 12px 0;
  font-size: 18px;
`;

export const Text = styled.p`
  color: #333;
  margin: 8px 0;
  font-size: 14px;
`;

export const Status = styled.span`
  display: inline-block;
  margin-top: 12px;
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  color: white;
  background: ${(props) =>
    props.type === "completed" ? "#10b981" :
    props.type === "progress" ? "#f59e0b" :
    props.type === "assigned" ? "#3b82f6" : "#6b7280"};
`;

export const Image = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 12px;
`;

export const Button = styled.button`
  background: #0f4c81;
  color: white;
  padding: 10px 20px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s;

  &:hover { 
    background: #09345f;
    transform: scale(1.02);
  }
`;
