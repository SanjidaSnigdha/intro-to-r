import React from 'react';
import { useLoaderData } from 'react-router';

const UserDetails = () => {
    const user = useLoaderData();
    
    const {website} = user;
    return (
        <div>
            <h3>User Details Here </h3>
            <p>Website: {website}</p>
        </div>
    );
};

export default UserDetails;