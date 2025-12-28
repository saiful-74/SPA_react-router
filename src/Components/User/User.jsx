import React from 'react';
import { Link } from 'react-router';

const User = ({user}) => {
    const {id, name, email, phone}= user;

    const userStyle= {
        border: '2px solid red',
        borderRadious:'50px',
        margin:'10px',
        padding:'10px'
    }
    return (
        <div style={userStyle}>
            <h3>Name:{name}</h3>
            <h4>Email:{email}</h4>
            <h5>Phone: {phone}</h5>
            <Link to={`/users/${id}`}>Show Details</Link>
            
        </div>
    );
};

export default User;