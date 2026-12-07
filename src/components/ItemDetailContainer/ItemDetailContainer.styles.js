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

export const DetailTitleRow = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;

  h2 {
    margin-bottom: 0.5rem;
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

export const ReviewsSection = styled.section`
  margin-top: 2.5rem;
  border-top: 1px solid var(--border-color);
  padding-top: 2rem;
`;

export const ReviewsHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.25rem;

  h3 {
    color: var(--text-color);
    margin: 0 0 0.35rem;
    font-size: 1.4rem;
  }
`;

export const ReviewsSummary = styled.div`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  color: var(--text-muted);
  font-size: 0.9rem;
  flex-wrap: wrap;
`;

export const ReviewForm = styled.form`
  background-color: var(--bg-color);
  border: 1px solid var(--border-color);
  border-radius: 10px;
  padding: 1.25rem;
  margin-bottom: 1.75rem;

  h4 {
    color: var(--text-color);
    font-size: 1.05rem;
    margin: 0 0 0.75rem;
  }
`;

export const StarPicker = styled.div`
  display: flex;
  gap: 0.35rem;
  margin-bottom: 0.75rem;

  button {
    background: none;
    border: none;
    padding: 0.1rem;
    cursor: pointer;
    color: var(--text-muted);
    display: flex;
    transition: transform 0.15s, color 0.2s;
  }

  button:hover {
    transform: scale(1.15);
    color: #f59e0b;
  }

  button[data-active='true'] {
    color: #f59e0b;
  }
`;

export const ReviewActions = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-top: 0.75rem;
`;

export const ReviewList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

export const ReviewItem = styled.article`
  border: 1px solid var(--border-color);
  border-radius: 8px;
  padding: 1rem;
  background-color: var(--card-bg);
`;

export const ReviewMeta = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  margin-bottom: 0.4rem;

  strong {
    color: var(--text-color);
  }

  span {
    color: var(--text-muted);
    font-size: 0.82rem;
  }
`;

export const ReviewComment = styled.p`
  margin: 0.5rem 0 0;
  color: var(--text-color);
  line-height: 1.6;
  font-size: 0.95rem;
  overflow-wrap: anywhere;
`;

export const LoginPrompt = styled.p`
  background-color: var(--bg-color);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  padding: 1rem;
  color: var(--text-muted);
  margin-bottom: 1.5rem;

  a {
    color: var(--btn-primary-strong);
    font-weight: 600;
    text-decoration: none;
  }

  a:hover {
    text-decoration: underline;
  }
`;

export const ReviewsEmpty = styled.p`
  padding: 1.5rem;
  text-align: center;
  color: var(--text-muted);
  border: 1px dashed var(--border-color);
  border-radius: 8px;
  margin-bottom: 0;
`;
