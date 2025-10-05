import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import SongDetail from './SongDetail';
import Mozzik from './Mozzik'
import Pint1 from './Pint1'

const albums = [
  { id:1, title: 'Mozzik-Mergimstar',image: '/images/miremengjes.jpg',link:'/Mozzik'},
   { id:1, title: 'PINT-Salihu x Ferizi',image: '/images/pint cov.png',link:'/Pint1'},
  
];

function Albums() {
  return (
    
    <div className="bg-[#0f0000] text-white">
      {/* Banner */}
      <div
        className=" h-96 bg-cover bg-center"
        style={{ backgroundImage: "url('https://t2.genius.com/unsafe/889x0/https%3A%2F%2Fimages.genius.com%2F5e65ca5c5984a878aec37bea9d3659b6.1000x1000x1.png')" }}
      >
        <div className="absolute inset-0 bg-red bg-opacity-75"></div>
        <div className="relative px-6 md:px-14 text-start max-w-md top-1/2 -translate-y-1/2">
          <h1 className="text-red-600 text-5xl font-bold mb-4">SHQIPIFY</h1>
          <p className="text-red-700 ">
           Shqipify është një platformë unike shqiptare e krijuar për të mbështetur, promovuar dhe bashkuar reperët nga mbarë trojet shqiptare. Këtu artistët mund të ndajnë projektet e tyre, të lidhen me fansat dhe të ndërtojnë karrierën e tyre muzikore në një ambient të dedikuar për kulturën hip-hop.
          </p>
        </div>
      </div>

      {/* Songs Grid */}
      <div className="container mx-auto py-10 px-4">
        <h3 className="text-red-600 text-3xl mb-8 text-center font-bold">MERGIMSTAR TRACKLIST</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 justify-center">
          {albums.map((album) => (
            <Link key={album.id} to={album.link} className="group">
              <div className="relative h-64 rounded-xl overflow-hidden cursor-pointer hover:scale-105 transition-transform duration-300">
                <img
                  src={album.image}
                  alt={album.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 w-full text-center py-2 bg-black bg-opacity-50 text-white font-bold group-hover:bg-opacity-70 transition">
                  {album.title}<br />{album.time}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}


export default function App(){
  return(
    
    <Router>
         <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-[#0f0000]/70 text-white p-1 flex items-center justify-between shadow-lg">
  {/* Logo */}

  <Link to="/">
    <img src="images/shqipify.png" alt="Shqipify Logo" className="w-20 h-auto cursor-pointer" />
  </Link>
 
  <ul className="flex gap-8">
    <li><Link to="mozzik" className="hover:text-red-800 text-2xl font-bold transition-colors duration-200">  Mozzik</Link> </li>

    <li>
      <Link to="pint1" className="hover:text-red-800 font-bold text-2xl transition-colors duration-200">
        Pint
      </Link>
    </li>
    <li>
      <Link to="mozzik" className="hover:text-red-800 font-bold text-2xl transition-colors duration-200">
        Mozzik
      </Link>
    </li>
  </ul>
</nav>


      <Routes>
         <Route path="/" element={<Albums />} />
        <Route path='/mozzik/*' element={<Mozzik/>}></Route>
        <Route path='/pint1/*' element={<Pint1/>}></Route>
      </Routes>
    </Router>
  );
}