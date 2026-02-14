import styled from "styled-components";

export const Title = styled.h2`
  color: #0f4c81;
  margin-bottom: 20px;
`;

export const Input = styled.input`
  width: 100%;
  padding: 12px;
  margin-bottom: 12px;
  border-radius: 6px;
  border: 1px solid #ddd;
`;

export const TextArea = styled.textarea`
  width: 100%;
  padding: 12px;
  border-radius: 6px;
  border: 1px solid #ddd;
  margin-bottom: 12px;
  font-family: inherit;
`;

export const Button = styled.button`
  width: 100%;
  background: #0f4c81;
  color: white;
  padding: 12px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  font-weight: 600;
  &:hover { background: #09345f; }
`;

export const Preview = styled.img`
  width: 100%;
  max-height: 300px;
  object-fit: cover;
  margin-bottom: 12px;
  border-radius: 8px;
`;

export const Label = styled.label`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
  color: #333;
  cursor: pointer;
`;

export const Checkbox = styled.input`
  width: 18px;
  height: 18px;
  cursor: pointer;
`;
