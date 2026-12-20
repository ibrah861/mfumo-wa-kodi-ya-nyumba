import React  from "react";
import { Route, Routes } from "react-router-dom";

// imported css links
import "./app.css"
import "./pages/UI_component/Spinner.css"

// end of imported css links


// imported pages liks
import { Notification } from "./pages/private_pages/Notification";
import { ViewNotification } from "./pages/private_pages/View_notification";
import { Landpage } from "./pages/free_pages/Landpage";


// end of imported pages links 


export const App = () => {
  return (
    <>
      <Routes>
        <Route path="/landpage" element={<Landpage/>} />
        <Route path="/notification" element={<Notification/>} />
        <Route path="/notification/:id" element = {<ViewNotification/>}/>
      </Routes>
    </>
  );
};
