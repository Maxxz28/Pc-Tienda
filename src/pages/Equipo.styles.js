import styled from 'styled-components';

export const TeamPage = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3rem;
  max-width: 1000px;
  margin: 0 auto;
`;

export const TeamHero = styled.section`
  background-color: var(--card-bg);
  border-radius: 12px;
  box-shadow: var(--card-shadow);
  padding: 3rem 2rem;
  text-align: center;

  h1 {
    color: var(--text-color);
    margin: 0.5rem 0 1rem;
    font-size: clamp(2rem, 4vw, 2.75rem);
  }

  p {
    color: var(--text-muted);
    max-width: 62ch;
    margin: 0 auto;
    line-height: 1.7;
  }
`;

export const Eyebrow = styled.span`
  display: inline-block;
  color: var(--btn-primary-strong);
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  font-size: 0.8rem;
`;

export const SectionHeading = styled.h2`
  color: var(--text-color);
  font-size: 1.5rem;
  margin-bottom: 1.25rem;
`;

export const FounderCard = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 1.5rem;
  background-color: var(--card-bg);
  border-radius: 12px;
  box-shadow: var(--card-shadow);
  border-left: 4px solid var(--btn-primary);
  padding: 2rem;

  h2 {
    color: var(--text-color);
    font-size: 1.4rem;
    margin: 0 0 0.4rem;
  }

  p {
    color: var(--text-muted);
    line-height: 1.7;
    margin: 0.8rem 0 0;
  }

  @media (max-width: 576px) {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
`;

export const Avatar = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 88px;
  height: 88px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--btn-primary-fill), var(--btn-primary-fill-hover));
  color: #fff;
`;

export const Role = styled.span`
  display: inline-block;
  background-color: rgba(220, 38, 38, 0.12);
  color: var(--btn-primary-strong);
  font-weight: 600;
  font-size: 0.85rem;
  padding: 0.2rem 0.65rem;
  border-radius: 999px;
`;

export const EmailLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  margin-top: 0.9rem;
  color: var(--btn-primary-strong);
  font-weight: 600;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

export const AreaCard = styled.div`
  height: 100%;
  background-color: var(--card-bg);
  border-radius: 12px;
  box-shadow: var(--card-shadow);
  padding: 1.5rem;

  h3 {
    color: var(--text-color);
    font-size: 1.05rem;
    margin: 0.9rem 0 0.5rem;
  }

  p {
    color: var(--text-muted);
    line-height: 1.6;
    margin: 0;
  }
`;

export const AreaIcon = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 10px;
  background-color: rgba(220, 38, 38, 0.12);
  color: var(--btn-primary-strong);
`;

export const CtaCard = styled.section`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1.5rem;
  background: linear-gradient(135deg, var(--navbar-bg), #3f0d0d);
  border-radius: 12px;
  padding: 2rem;

  h2 {
    color: #fff;
    font-size: 1.35rem;
    margin: 0 0 0.5rem;
  }

  p {
    color: rgba(255, 255, 255, 0.78);
    margin: 0;
  }
`;

export const CtaActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;

  a {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
  }
`;
