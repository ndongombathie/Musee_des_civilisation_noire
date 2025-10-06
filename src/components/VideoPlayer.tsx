import React from "react";
import video from '../video/Visite guidée du Musée des civilisations noires de Dakar.mp4'

const VideoPlayer: React.FC = () => {
  return (
    <div className="flex justify-center p-4 h-full">
      <video 
        controls 
        autoPlay
        loop
        width="800"
        
        height="500"
        className="rounded-lg shadow-lg"
      >
        <source src={video} type="video/mp4" />
        <p className="text-gray-600">
          Your browser does not support the video tag. Please try a different browser or 
          <a href="/src/video/Visite guidée du Musée des civilisations noires de Dakar.mp4" className="text-blue-500 underline ml-1">
            download the video
          </a>.
        </p>
      </video>
    </div>
  );  
};

export default VideoPlayer;