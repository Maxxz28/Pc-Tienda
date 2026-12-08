import styled from 'styled-components';

export const HomeContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4rem;
`;

export const SliderSection = styled.section`
  position: relative;
  background: linear-gradient(120deg, var(--card-bg) 0%, var(--card-bg) 48%, rgba(220, 38, 38, 0.14) 100%);
  border: 1px solid var(--border-color);
  border-radius: 18px;
  box-shadow: var(--card-shadow);
  overflow: hidden;
  min-height: 440px;
  display: flex;
  align-items: center;

  &::before {
    content: '';
    position: absolute;
    top: -30%;
    right: -10%;
    width: 520px;
    height: 520px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(220, 38, 38, 0.16) 0%, transparent 65%);
    pointer-events: none;
  }

  @media (max-width: 900px) {
    min-height: 560px;
  }
`;

export const SliderContentWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 440px;

  @media (max-width: 900px) {
    height: 560px;
  }
`;

export const Slide = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 3.5rem 5rem;
  gap: 2.5rem;
  opacity: ${({ $active }) => ($active ? '1' : '0')};
  transition: opacity 0.5s ease-in-out;
  pointer-events: ${({ $active }) => ($active ? 'auto' : 'none')};

  @media (max-width: 900px) {
    flex-direction: column;
    justify-content: center;
    text-align: center;
    padding: 3rem 1.25rem 4.5rem;
    gap: 1.75rem;
  }
`;

export const SlideContent = styled.div`
  flex: 1;
  max-width: 560px;

  h1 {
    font-size: clamp(2.4rem, 4.4vw, 3.6rem);
    margin-bottom: 1rem;
    color: var(--text-color);
    line-height: 1.15;
  }

  p {
    font-size: 1.15rem;
    color: var(--text-color);
    opacity: 0.8;
    margin-bottom: 2rem;
    line-height: 1.6;
    max-width: 480px;
  }

  @media (max-width: 900px) {
    max-width: 100%;

    h1 {
      font-size: 2.4rem;
    }

    p {
      margin: 0 auto 1.75rem auto;
    }
  }
`;

export const SlideTag = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  margin-bottom: 1.25rem;
  padding: 0.4rem 0.85rem;
  border-radius: 999px;
  background-color: rgba(220, 38, 38, 0.1);
  border: 1px solid rgba(220, 38, 38, 0.25);
  color: var(--btn-primary-strong);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
`;

export const SlideImage = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  position: relative;

  img {
    max-width: 100%;
    max-height: 340px;
    object-fit: contain;
    border-radius: 12px;
    filter: drop-shadow(0 18px 28px rgba(28, 25, 23, 0.22));
  }

  @media (max-width: 900px) {
    height: auto;

    img {
      max-height: 200px;
    }
  }
`;

export const SliderBtn = styled.button`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background-color: var(--card-bg);
  color: var(--btn-primary);
  border: 1px solid var(--border-color);
  width: 44px;
  height: 44px;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  z-index: 10;
  box-shadow: 0 4px 14px rgba(28, 25, 23, 0.12);
  transition: background-color 0.2s, color 0.2s, transform 0.2s;
  ${({ $side }) => ($side === 'left' ? 'left: 1.25rem;' : 'right: 1.25rem;')}

  &:hover {
    background-color: var(--btn-primary);
    color: #fff;
    transform: translateY(-50%) scale(1.05);
  }

  @media (max-width: 900px) {
    display: none;
  }
`;

export const SliderDots = styled.div`
  position: absolute;
  bottom: 1.5rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 0.5rem;
  z-index: 10;
`;

export const Dot = styled.button`
  width: 24px;
  height: 24px;
  padding: 0;
  border: none;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  &::after {
    content: '';
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background-color: ${({ $active }) => ($active ? 'var(--btn-primary)' : 'rgba(128, 128, 128, 0.4)')};
    transition: background-color 0.3s;
  }
`;

export const SectionTitleRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 1rem;
  border-bottom: 1px solid var(--border-color);
  padding-bottom: 1rem;
  margin-bottom: 1.75rem;

  h2 {
    font-size: clamp(1.6rem, 3vw, 2rem);
    color: var(--text-color);
    margin: 0;
  }

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
  }
`;

export const ViewAllLink = styled.span`
  color: var(--btn-primary-strong);
  text-decoration: none;
  font-weight: 700;
  font-size: 0.95rem;
  white-space: nowrap;
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.8;
    color: var(--btn-primary-strong);
  }
`;

export const CategoryCard = styled.span`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  background-color: var(--card-bg);
  padding: 3rem 2rem;
  border-radius: 12px;
  box-shadow: var(--card-shadow);
  text-decoration: none;
  transition: transform 0.3s, box-shadow 0.3s, border-color 0.3s;
  border: 1px solid var(--border-color);
  height: 100%;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
    border-color: var(--btn-primary);
  }

  h3 {
    color: var(--text-color);
    font-size: 1.5rem;
    margin-bottom: 0.5rem;
  }

  p {
    color: var(--text-muted);
    font-size: 0.95rem;
  }
`;

export const CategoryIcon = styled.span`
  color: var(--btn-primary);
  margin-bottom: 1.5rem;
  display: inline-flex;
`;

export const FeatureCard = styled.div`
  background-color: var(--card-bg);
  padding: 2rem;
  border-radius: 8px;
  text-align: center;
  box-shadow: var(--card-shadow);
  transition: transform 0.3s;
  height: 100%;

  &:hover {
    transform: translateY(-5px);
  }

  h3 {
    font-size: 1.5rem;
    margin-bottom: 1rem;
    color: var(--text-color);
  }

  p {
    color: var(--text-color);
    opacity: 0.7;
    line-height: 1.5;
    margin: 0;
  }
`;

export const FeatureIcon = styled.span`
  color: var(--btn-primary);
  margin-bottom: 1rem;
  display: inline-flex;
`;

export const NewsletterSection = styled.section`
  background: linear-gradient(135deg, var(--card-bg) 0%, rgba(220, 38, 38, 0.1) 100%);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  padding: 4rem 2rem;
  text-align: center;
  margin-top: 2rem;
`;

export const NewsletterContent = styled.div`
  max-width: 600px;
  margin: 0 auto;

  h2 {
    color: var(--text-color);
    font-size: 2rem;
    margin-bottom: 1rem;
  }

  p {
    color: var(--text-muted);
    margin-bottom: 2rem;
    line-height: 1.5;
  }
`;

export const NewsletterIcon = styled.span`
  color: var(--btn-primary);
  margin-bottom: 1rem;
  display: inline-flex;
`;

export const NewsletterForm = styled.form`
  display: flex;
  gap: 1rem;
  justify-content: center;

  input {
    flex: 1;
    max-width: 350px;
    padding: 1rem;
    border-radius: 6px;
    border: 1px solid var(--border-color);
    background-color: var(--bg-color);
    color: var(--text-color);
    font-family: inherit;
    outline: none;
  }

  input:focus {
    border-color: var(--btn-primary);
  }

  @media (max-width: 900px) {
    flex-direction: column;

    input {
      max-width: 100%;
    }
  }
`;
