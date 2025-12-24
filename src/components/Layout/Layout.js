import React from 'react';
import { Outlet } from 'react-router-dom'; 
import TopBar from '../TopBar/TopBar';
import Footer from '../Footer/Footer';
import './Layout.scss';

const Layout = () => {
  return (
    <div className="app-layout">
      <TopBar />
      <main className="app-layout__content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;