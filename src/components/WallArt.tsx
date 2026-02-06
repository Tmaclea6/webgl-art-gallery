import React from 'react';

interface WallArtProps {
    imageUrl: string;
    title: string;
    description: string;
}

const WallArt: React.FC<WallArtProps> = ({ imageUrl, title, description }) => {
    return (
        <div className="wall-art">
            <img src={imageUrl} alt={title} className="art-image" />
            <h3 className="art-title">{title}</h3>
            <p className="art-description">{description}</p>
        </div>
    );
};

export default WallArt;