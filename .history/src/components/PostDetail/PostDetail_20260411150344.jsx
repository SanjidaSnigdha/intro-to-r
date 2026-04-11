import React from 'react';
import { useLoaderData } from 'react-router';

const PostDetail = () => {
    const post= useLoaderData();
    return (
        <div>
            <h2>{post.title}</h2>
            <p>{post.body}</p>
            <button>Go Back</button>
            
        </div>
    );
};

export default PostDetail;