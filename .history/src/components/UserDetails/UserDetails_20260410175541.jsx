import React from 'react';
import { useLoaderData } from 'react-router';

const UserDetails = () => {
    const user = useLoaderData();
    
    const {} = user;
    return (
        <div>
            <h3>User Details Here </h3>
        </div>
    );
};

export default UserDetails;