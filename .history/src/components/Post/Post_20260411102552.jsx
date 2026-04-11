import React from 'react';

const Post = ({Post}) => {
    const {id, tittle} = Post;
    return (
        <div>
            <div style={{border: '2px solid red'}}>
                <h3>{tittle}</h3>
            </div>
        </div>
    );
};

export default Post;