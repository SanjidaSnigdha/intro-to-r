import React from 'react';

const Post = ({post}) => {
    const {id, title} = post;
    return (
        <div>
            <div style={{border: '2px solid red'}}>
                <h3>{title}</h3>
            </div>
        </div>
    );
};

export default Post;