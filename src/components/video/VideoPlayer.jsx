import React, { useState, useRef } from "react";
import VideoJS from "./VideoJs";
import { FaArrowDown, FaArrowUp } from "react-icons/fa";

const videoList = [
  "https://ik.imagekit.io/cp3ofbayn/335afdc64bd644bbaff0b46549cfd53d.MP4?updatedAt=1753548130489",
  "https://ik.imagekit.io/cp3ofbayn/d267c7b87db744e38734c679a4e95283.MP4?updatedAt=1753547513713",
  "https://ik.imagekit.io/cp3ofbayn/5687ff0c9dc14943a173da31fa86c434.MP4?updatedAt=1753547897700",
  "https://ik.imagekit.io/cp3ofbayn/sample-video.mp4?updatedAt=1753545093988",
];

const VideoPlayer = () => {
  const playerRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePlayerReady = (player) => {
    playerRef.current = player;

    player.on("ended", () => {
      const nextIndex = (currentIndex + 1) % videoList.length;
      setCurrentIndex(nextIndex);
    });
  };

  const videoJsOptions = {
    autoplay: true,
    controls: true,
    responsive: true,
    height: "700",
    width: "320",
    sources: [
      {
        src: videoList[currentIndex],
        type: "video/mp4",
      },
    ],
  };

  return (
    <div className="flex items-center gap-4">
      <VideoJS options={videoJsOptions} onReady={handlePlayerReady} currentIndex={currentIndex}/>
      <div className=" flex flex-col gap-6">
            <div onClick={()=> setCurrentIndex(currentIndex >0 ? currentIndex-1 : videoList.length-1)} className="text-white text-3xl bg-gray-800 w-fit p-4 rounded-full hover:bg-gray-900 transition-all duration-200 cursor-pointer"><FaArrowUp/></div>
            <div onClick={()=> setCurrentIndex(currentIndex !== videoList.length-1?currentIndex+1 : 0)} className="text-white text-3xl bg-gray-800 w-fit p-4 rounded-full hover:bg-gray-900 transition-all duration-200 cursor-pointer"><FaArrowDown/></div>
      </div>
    </div>
  );
};

export default VideoPlayer;
