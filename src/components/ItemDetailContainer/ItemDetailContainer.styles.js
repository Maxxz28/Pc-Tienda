import styled from 'styled-components';
import { Container } from 'react-bootstrap';

export const DetailWrapper = styled(Container)`
  background-color: var(--card-bg);
  padding: 2rem;
  border-radius: 8px;
  box-shadow: var(--card-shadow);
  margin-top: 2rem;
`;

export const DetailImage = styled.div`
  img {
    width: 100%;
    max-height: 400px;
    border-radius: 8px;
    object-fit: contain;
    background-color: #fff;
  }
`;

export const DetailInfo = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;

  h2 {
    font-size: 2rem;
    margin-top: 0;
    margin-bottom: 0.5rem;
    color: var(--text-color);
  }
`;

export const Category = styled.p`
  color: var(--text-muted);
  font-size: 0.9rem;
  text-transform: uppercase;
  margin-bottom: 1.5rem;
`;

export const Price = styled.p`
  font-size: 2rem;
  font-weight: bold;
  color: var(--price-color);
  margin-bottom: 1.5rem;
`;

export const Description = styled.p`
  font-size: 1rem;
  line-height: 1.6;
  color: var(--text-color);
  margin-bottom: 1.5rem;
`;

export const StockInfo = styled.p`
  font-size: 0.9rem;
  color: var(--text-muted);
  margin-bottom: 1.5rem;
`;

export const OutOfStock = styled.p`
  color: var(--btn-danger);
  font-weight: bold;
  font-size: 1.1rem;
`;

export const ErrorBox = styled(Container)`
  background-color: var(--card-bg);
  padding: 3rem 2rem;
  border-radius: 8px;
  box-shadow: var(--card-shadow);
  margin-top: 2rem;
  text-align: center;
`;
