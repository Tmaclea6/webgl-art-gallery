import React from 'react';

const Pedestal: React.FC = () => {
    return (
        <mesh position={[0, 0.5, 0]}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="gray" />
        </mesh>
    );
};

export default Pedestal;