import React from 'react';

const Post = ({post}) => {
    const {id, tittle} = post;
    return (
        <div>
            <div style={{border: '2px solid red'}}>
                <h3>{tittle}</h3>
            </div>
        </div>
    );
};

export default Post;