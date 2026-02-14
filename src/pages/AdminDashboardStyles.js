import styled from "styled-components";

export const Card = styled.div`
  padding: 20px;
  border-radius: 8px;
  background: #ffffff;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0 4px 16px rgba(0,0,0,0.12);
    transform: translateY(-2px);
  }
`;

export const Select = styled.select`
  width: 100%;
  padding: 10px;
  margin-top: 10px;
  border-radius: 6px;
  border: 1px solid #ddd;
  transition: border 0.3s;

  &:focus {
    outline: none;
    border-color: #0f4c81;
  }
`;

export const Button = styled.button`
  width: 100%;
  margin-top: 10px;
  background: #0f4c81;
  color: white;
  padding: 10px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s;

  &:hover { 
    background: #09345f;
    transform: scale(1.02);
  }
`;

export const Image = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 12px;
`;

export const Text = styled.p`
  color: #333;
  margin: 8px 0;
  font-size: 14px;
`;

export const Badge = styled.span`
  display: inline-block;
  margin: 10px 0;
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  color: white;
  background: ${props => 
    props.status === "submitted" ? "#6b7280" :
    props.status === "progress" ? "#f59e0b" : "#3b82f6"
  };
`;

export const Title = styled.h3`
  color: #0f4c81;
  font-size: 16px;
  margin: 0 0 10px 0;
`;
