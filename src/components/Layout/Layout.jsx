import Header from './Header';
import Footer from './Footer';
import { Outlet } from 'react-router-dom';
import { LayoutRoot, Main } from './Layout.styles';

const Layout = () => {
  return (
    <LayoutRoot>
      <Header />
      <Main>
        <Outlet />
      </Main>
      <Footer />
    </LayoutRoot>
  );
};

export default Layout;
