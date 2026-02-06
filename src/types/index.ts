export interface ArtPiece {
    id: string;
    title: string;
    artist: string;
    year: number;
    imageUrl: string;
}

export interface ThreeDModel {
    id: string;
    modelUrl: string;
    scale: number;
    position: { x: number; y: number; z: number };
}

export interface GalleryProps {
    artPieces: ArtPiece[];
    threeDModels: ThreeDModel[];
}