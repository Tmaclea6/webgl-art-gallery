# Assets for WebGL Art Gallery

This directory contains the assets used in the WebGL Art Gallery project. Below are guidelines on how to manage and add new assets to the gallery.

## 3D Models

To add new 3D models:

1. Place your 3D model files (e.g., `.glb`, `.gltf`, `.obj`) in this directory or a subdirectory.
2. Ensure that the models are optimized for web use to maintain performance.
3. Update the `Pedestal` component to include the new model by importing it and adding it to the rendering logic.

## 2D Art

To add new 2D art pieces:

1. Place your image files (e.g., `.jpg`, `.png`) in this directory or a subdirectory.
2. Ensure that the images are of appropriate resolution for display.
3. Update the `WallArt` component to include the new image by importing it and adding it to the rendering logic.

## Asset Management

- Keep the assets organized in subdirectories if you have many files.
- Document any new assets added to the project in this README to maintain clarity for future developers.

## License

Ensure that all assets used comply with licensing requirements and provide attribution where necessary.