import styled from 'styled-components';

export const NavRoot = styled.nav`
  background-color: var(--navbar-bg);
  border-bottom: 2px solid var(--btn-primary);
  padding: 1rem 0;
  position: sticky;
  top: 0;
  z-index: 1000;
  transition: background-color 0.3s, border-color 0.3s, box-shadow 0.3s;
  box-shadow: ${({ $scrolled }) =>
    $scrolled ? '0 8px 24px rgba(0, 0, 0, 0.28)' : '0 0 0 rgba(0, 0, 0, 0)'};
`;

export const NavContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;

  @media (max-width: 900px) {
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  @media (max-width: 600px) {
    padding: 0 0.75rem;
  }
`;

export const Brand = styled.span`
  font-size: 1.5rem;
  font-weight: bold;
  text-decoration: none;
  color: var(--navbar-text);
  white-space: nowrap;
`;

export const BrandAccent = styled.span`
  color: var(--btn-primary);
`;

export const NavList = styled.ul`
  display: flex;
  list-style: none;
  margin: 0 auto 0 2rem;
  padding: 0;
  gap: 1.5rem;

  @media (max-width: 900px) {
    flex: 1;
    justify-content: flex-end;
    margin-left: auto;
    gap: 1rem;
  }

  @media (max-width: 600px) {
    order: 2;
    flex: 1 0 100%;
    flex-wrap: wrap;
    justify-content: center;
    margin-left: 0;
    gap: 0.5rem 1.1rem;
    font-size: 0.9rem;
  }
`;

export const NavItemLink = styled.span`
  display: inline-block;
  text-decoration: none;
  color: ${({ $active }) => ($active ? 'var(--navbar-text)' : 'var(--navbar-text-soft)')};
  font-weight: ${({ $active, $accent }) => ($active || $accent ? 'bold' : '500')};
  transition: color 0.2s, border-bottom 0.2s;
  padding-bottom: 0.2rem;
  border-bottom: 2px solid ${({ $active }) => ($active ? 'var(--btn-primary)' : 'transparent')};
  ${({ $accent }) => $accent && 'color: var(--navbar-accent);'}

  &:hover {
    color: ${({ $accent }) => ($accent ? 'var(--navbar-accent-hover)' : 'var(--navbar-text)')};
  }
`;

export const NavActions = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;

  @media (max-width: 900px) {
    width: 100%;
    justify-content: space-between;
    order: 3;
    gap: 0.5rem;
  }
`;

export const SearchForm = styled.form`
  display: flex;
  align-items: center;
  background-color: var(--card-bg);
  border-radius: 20px;
  padding: 0.3rem 0.8rem;
  margin-right: 1rem;
  border: 1px solid var(--border-color);

  @media (max-width: 900px) {
    flex: 1;
    margin-right: 0;
    min-width: 0;
  }
`;

export const SearchInput = styled.input`
  border: none;
  background: transparent;
  color: var(--text-color);
  outline: none;
  width: 120px;

  @media (max-width: 900px) {
    width: 100%;
    min-width: 0;
  }
`;

export const SearchButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: var(--text-muted);
  display: flex;
  align-items: center;
  padding: 0;

  &:hover {
    color: var(--btn-primary);
  }
`;

export const IconsGroup = styled.div`
  display: flex;
  align-items: center;
  flex-shrink: 0;
`;

export const IconButton = styled.button`
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  background: none;
  border: none;
  cursor: pointer;
  color: var(--navbar-text);
  padding: 0.5rem;
  border-radius: 50%;
  transition: background-color 0.2s;

  &:hover {
    background-color: rgba(255, 255, 255, 0.15);
  }

  @media (max-width: 380px) {
    width: 38px;
    height: 38px;
  }
`;

export const AuthLink = styled.span`
  display: grid;
  place-items: center;
  width: auto;
  min-width: 44px;
  height: 44px;
  gap: 0.5rem;
  color: var(--navbar-text-soft);
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s;
  grid-auto-flow: column;

  &:hover {
    color: var(--navbar-text);
  }

  @media (max-width: 380px) {
    min-width: 38px;
    height: 38px;
  }
`;

export const AuthName = styled.span`
  font-size: 0.9rem;

  @media (max-width: 900px) {
    display: none;
  }
`;

export const FavoriteLink = styled.span`
  position: relative;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  color: var(--navbar-text-soft);
  text-decoration: none;
  transition: color 0.2s;

  &:hover {
    color: #fb7185;
  }

  @media (max-width: 380px) {
    width: 38px;
    height: 38px;
  }
`;

export const FavoriteBadge = styled.span`
  position: absolute;
  top: 2px;
  right: 0;
  min-width: 17px;
  height: 17px;
  padding: 0 4px;
  border-radius: 10px;
  background-color: #e11d48;
  color: #fff;
  font-size: 0.65rem;
  font-weight: bold;
  display: grid;
  place-items: center;
  line-height: 1;
`;

