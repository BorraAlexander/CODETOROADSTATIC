import { Routes, Route } from "react-router-dom";
import Home from "../codeToRoad/Home";
import Story from "../codeToRoad/Story";
import Services from "../codeToRoad/Services";
import Reviews from "../codeToRoad/Reviews";
import Destinations from "../codeToRoad/Destinations";
import BookDrive from "../codeToRoad/BookDrive";
import PageNotFound from "../codeToRoad/PageNotFound";

const Routing = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/story" element={<Story />} />
      <Route path="/services" element={<Services />} />
      <Route path="/reviews" element={<Reviews />} />
      <Route path="/destinations" element={<Destinations />} />
      <Route path="/bookDrive" element={<BookDrive />} />
      {/* 404 Page */}
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};

export default Routing;
