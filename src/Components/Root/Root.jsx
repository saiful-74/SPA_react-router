import React from 'react';
import Home from '../Home/Home';
import { Outlet } from 'react-router';
import Header from '../Header/Header';

const Root = () => {
    return (
        <div>
            <Header></Header>
            <Outlet></Outlet>
        </div>
    );
};

export default Root;