import styled from 'styled-components';

export const HomeContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4rem;
`;

export const SliderSection = styled.section`
  position: relative;
  background-color: var(--card-bg);
  border-radius: 12px;
  box-shadow: var(--card-shadow);
  overflow: hidden;
  min-height: 400px;
  display: flex;
  align-items: center;

  @media (max-width: 900px) {
    min-height: 500px;
  }
`;

export const SliderContentWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 400px;

  @media (max-width: 900px) {
    height: 500px;
  }
`;

export const Slide = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 4rem 6rem;
  gap: 2rem;
  opacity: ${({ $active }) => ($active ? '1' : '0')};
  transition: opacity 0.5s ease-in-out;
  pointer-events: ${({ $active }) => ($active ? 'auto' : 'none')};

  @media (max-width: 900px) {
    flex-direction: column;
    text-align: center;
    padding: 3rem 1rem;
  }
`;

export const SlideContent = styled.div`
  flex: 1;

  h1 {
    font-size: 3.5rem;
    margin-bottom: 1rem;
    color: var(--text-color);
    line-height: 1.2;
  }

  p {
    font-size: 1.2rem;
    color: var(--text-color);
    opacity: 0.8;
    margin-bottom: 2rem;
    line-height: 1.6;
    max-width: 500px;
  }

  @media (max-width: 900px) {
    h1 {
      font-size: 2.5rem;
    }

    p {
      margin: 0 auto 1.5rem auto;
    }
  }
`;

export const SlideImage = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;

  img {
    max-width: 100%;
    max-height: 300px;
    object-fit: contain;
    border-radius: 8px;
  }
`;

export const SliderBtn = styled.button`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background-color: rgba(255, 255, 255, 0.1);
  color: var(--btn-primary);
  border: none;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  z-index: 10;
  transition: background-color 0.2s;
  ${({ $side }) => ($side === 'left' ? 'left: 1rem;' : 'right: 1rem;')}

  &:hover {
    background-color: rgba(255, 255, 255, 0.2);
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
  margin-bottom: 1.5rem;

  h2 {
    font-size: 2rem;
    color: var(--text-color);
    margin: 0;
  }
`;

export const ViewAllLink = styled.span`
  color: var(--btn-primary-strong);
  text-decoration: none;
  font-weight: bold;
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
