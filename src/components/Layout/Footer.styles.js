import styled from 'styled-components';
import { Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export const FooterRoot = styled.footer`
  background-color: var(--footer-bg);
  color: #d6cfcb;
  border-top: 1px solid var(--btn-primary);
  padding: 48px 0 24px;
  margin-top: auto;

  h3 {
    color: #f3e8e8;
    margin-bottom: 12px;
    margin-top: 0;
  }

  p,
  a {
    color: #d6cfcb;
    line-height: 1.7;
    margin: 0;
    text-decoration: none;
  }
`;

export const FooterContainer = styled(Container)`
  max-width: 1168px;
`;

export const FooterColumns = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 24px;
  }
`;

export const FooterColumn = styled.div`
  &:first-child p {
    max-width: 32ch;
  }

  @media (max-width: 768px) {
    &:first-child p {
      max-width: none;
    }
  }
`;

export const FooterTeamLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  margin-top: 0.9rem;
  color: var(--navbar-accent);
  font-weight: 600;
  text-decoration: none;

  &:hover {
    color: var(--navbar-accent-hover);
    text-decoration: underline;
  }
`;

export const FooterBottom = styled.div`
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  margin-top: 32px;
  padding-top: 16px;
  text-align: center;
  font-size: 0.85rem;
  color: #b8b0ab;
`;
