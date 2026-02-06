# WebGL Art Gallery

Welcome to the WebGL Art Gallery project! This project is a 3D art gallery built using React and WebGL, allowing users to navigate through the gallery using the W, A, S, and D keys. The gallery showcases both 3D assets displayed on pedestals and 2D art pieces on the walls.

## Project Structure

The project is organized as follows:

```
webgl-art-gallery
├── public
│   └── index.html          # Main HTML file serving as the entry point
├── src
│   ├── components
│   │   ├── Gallery.tsx     # Main gallery component managing the 3D scene
│   │   ├── Pedestal.tsx    # Component for displaying 3D assets on pedestals
│   │   └── WallArt.tsx     # Component for displaying 2D art on walls
│   ├── assets
│   │   └── README.md       # Documentation for assets used in the project
│   ├── App.tsx             # Main application component
│   ├── index.tsx           # Entry point for the React application
│   └── types
│       └── index.ts        # TypeScript types and interfaces
├── package.json            # npm configuration file with dependencies
├── tsconfig.json           # TypeScript configuration file
└── README.md               # Project documentation
```

## Getting Started

To get started with the WebGL Art Gallery, follow these steps:

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd webgl-art-gallery
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Run the application:**
   ```
   npm start
   ```

4. **Open your browser:**
   Navigate to `http://localhost:3000` to view the gallery.

## Controls

- Use the **W** key to move forward.
- Use the **A** key to move left.
- Use the **S** key to move backward.
- Use the **D** key to move right.

## Contributing

If you would like to contribute to this project, please fork the repository and submit a pull request with your changes.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.