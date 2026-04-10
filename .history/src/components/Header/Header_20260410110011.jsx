import React from 'react';
import { Link } from 'react-router';

const Header = () => {
    return (
        <div>
            <h3>This is header</h3>
            <nav>
              <Link to="/">Home</Link> 
            </nav>
        </div>
    );
};

export default Header;