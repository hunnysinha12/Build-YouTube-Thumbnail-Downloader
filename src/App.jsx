import React, { useState } from "react";
import "remixicon/fonts/remixicon.css";
import "animate.css";
import getYouTubeID from "get-youtube-id";
import { toast, ToastContainer } from "react-toastify";
const App = () => {
  const urlModel = [
    {
      width: 120,
      height: 90,
      url: "https://img.youtube.com/vi",
      fileName: "default.jpg",
    },
    {
      width: 320,
      height: 180,
      url: "https://img.youtube.com/vi",
      fileName: "mqdefault.jpg",
    },
    {
      width: 480,
      height: 360,
      url: "https://img.youtube.com/vi",
      fileName: "hqdefault.jpg",
    },
    {
      width: 640,
      height: 480,
      url: "https://img.youtube.com/vi",
      fileName: "sddefault.jpg",
    },
    {
      width: 1280,
      height: 720,
      url: "https://img.youtube.com/vi",
      fileName: "maxresdefault.jpg",
    },
  ];

  const [url, setUrl] = useState("");
  const [thumbnail, setThumbnail] = useState([]);
  const fetchThumbnail = (e) => {
    e.preventDefault();
    const videoId = getYouTubeID(url);
    if (videoId) {
      const model = urlModel.map((item) => {
        return {
          ...item,
          url: `${item.url}/${videoId}/${item.fileName}`,
        };
      });
      setThumbnail(model);
    } else {
      toast.error("Invalid video URL");
    }
  };
  return (
    <div className="min-h-screen flex flex-col gap-8 bg-gray-200 py-8 ">
      <div className="text-center w-11/12 max-w-7xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold">
          Youtube Thumbnail Downloader
        </h1>
        <form
          onSubmit={fetchThumbnail}
          className="mt-4 flex flex-col sm:flex-row items-stretch justify-center gap-3"
        >
          <input
            className="bg-white p-3 rounded-lg w-full sm:w-96"
            required
            type="text"
            placeholder="Enter youtube video URL"
            onChange={(e) => setUrl(e.target.value)}
          />
          <button className="p-3 rounded-lg bg-indigo-600 cursor-pointer text-white font-medium w-full sm:w-auto">
            <i className="ri-search-fill mr-1"></i> Search
          </button>
        </form>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10 w-full mx-auto mt-6">
          {thumbnail.map((val, ind) => (
            <div
              className="bg-white rounded-lg flex flex-col justify-between items-start overflow-hidden shadow"
              key={ind}
            >
              <img
                src={val.url}
                className="w-full h-auto object-cover"
                alt=""
              />
              <div className="p-3 flex gap-4  bg-white rounded-b-lg">
                <h1 className="text-lg md:text-xl font-medium">
                  {val.width}x{val.height}
                </h1>
                <a href={val.url} target="_blank" rel="noreferrer" download>
                  <button className="p-3 rounded-lg bg-green-500 cursor-pointer text-white font-medium w-full sm:w-auto">
                    <i className="ri-download-fill mr-1"></i> Download
                  </button>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default App;
