import React, { use } from 'react';

const UserDetails2 = ({userPromise}) => {
    const {name, userName} = use(userPromise);
    return (
        <div>
            <p><small>user Name: {userName}</small></p>
            <p>{name}</p>
        </div>
    );
};

export default UserDetails2;