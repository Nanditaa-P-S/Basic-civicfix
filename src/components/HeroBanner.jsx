import styled from "styled-components";

const Banner = styled.div`
  background: linear-gradient(135deg, #ffd700 0%, #f4c430 100%);
  padding: 50px 40px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-image: url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.5'%3E%3Cpath d='M20 80h10V50h-10zM35 80h10V40h-10zM50 80h10V30h-10zM65 80h10V45h-10z'/%3E%3Ccircle cx='25' cy='45' r='3'/%3E%3Ccircle cx='40' cy='35' r='3'/%3E%3Ccircle cx='55' cy='25' r='3'/%3E%3Ccircle cx='70' cy='40' r='3'/%3E%3C/g%3E%3C/svg%3E");
    background-size: 200px 200px;
    opacity: 0.3;
    pointer-events: none;
  }
`;

const Title = styled.h1`
  color: #0f4c81;
  margin-bottom: 10px;
  position: relative;
  z-index: 1;
`;

const Sub = styled.p`
  color: #333;
  font-size: 16px;
  position: relative;
  z-index: 1;
`;

function HeroBanner() {
  return (
    <Banner>
      <Title>Report, view or track local problems</Title>
      <Sub>Upload issues with photos and follow resolution progress</Sub>
    </Banner>
  );
}

export default HeroBanner;
