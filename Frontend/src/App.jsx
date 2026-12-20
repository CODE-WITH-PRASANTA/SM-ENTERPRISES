
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./component/navbar/navbar";
import Footer from "./component/footer/footer";
import './App.css'
import Topbar from "./component/Topbar/Topbar";
import UpperTopbar from "./component/UpperTopbar/UpperTopbar";
import Home from "./Pages/Home/Home";
import Service from "./Pages/Service/Service";
import Product from "./Pages/Product/Product";
import Contacts from "./Pages/Home/Contacts/Contacts";
import FandQ from "./Pages/FandQ/FandQ";
import ServiceArea from "./Pages/ServiceArea/ServiceArea";
import Waterreport from "./Pages/Waterreport/Waterreport";
import About from "./Pages/About/About";

// Import your pages here
// import WaterPurifier from "./component/waterpurifier/waterpurifier";
// import CommercialRO from "./component/commercialro/commercialro";
// import WaterCoolers from "./component/watercoolers/watercoolers";
// import Services from "./component/services/services";
// import ServiceAreas from "./component/serviceareas/serviceareas";
// import WaterReport from "./component/waterreport/waterreport";
// import About from "./component/about/about";
// import Contact from "./component/contact/contact";
// import BookService from "./component/bookservice/bookservice";

const App = () => {
  return (
    <BrowserRouter>
      <div className="app">

        <UpperTopbar/>
        <Navbar />
        <Topbar/>

        <main>
          <Routes>
            {/* Add your page components when ready */}

             <Route path="/" element={<Home/>} /> 
             <Route path="/contact" element={<Contacts/>}/>
             <Route path="/about" element={<About/>}/>
            {/* <Route path="/purifiers/water-purifier" element={<WaterPurifier />} /> */}
            {/* <Route path="/purifiers/commercial-ro-water-purifier" element={<CommercialRO />} /> */}
            {/* <Route path="/purifiers/water-coolers" element={<WaterCoolers />} /> */}
             <Route path="/services" element={<Service/>} /> 
             <Route path="/water-report" element={<Waterreport/>} /> 
               
               <Route path="/products" element={<Product/>} /> 
               <Route path="/faq" element={<FandQ/>} /> 
               <Route path="/service-areas" element={<ServiceArea/>}/>
            {/* <Route path="/service-areas" element={<ServiceAreas />} /> */}
            {/* <Route path="/water-report" element={<WaterReport />} /> */}
            {/* <Route path="/about" element={<About />} /> */}
            {/* <Route path="/contact" element={<Contact />} /> */}
            {/* <Route path="/book-service" element={<BookService />} /> */}
            
            

          </Routes>
        </main>

        <Footer />

      </div>
    </BrowserRouter>
  );
};

export default App;
