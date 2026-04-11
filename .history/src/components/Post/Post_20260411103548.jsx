import React from 'react';
import { Link } from 'react-router';

const Post = ({post}) => {
    const {id, title} = post;
    return (
        <div>
            <div style={{border: '2px solid red'}}>
                <h3>{title}</h3>
                <Link to={`/posts/${id}`}>
                <button>Show Details</button>
                </Link>
            </div>
        </div>
    );
};

export default Post;