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
        <div className="relative px-6 md:px-12 text-start max-w-md top-1/2 -translate-y-1/2">
          <h1 className="text-red-600 text-4xl font-bold mb-4">MERGIMSTAR</h1>
          <p className="text-red-700 leading-relaxed">
            Gramoz Aliu, known professionally as Mozzik, is a Kosovo-Albanian rapper and singer.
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
         <nav className="bg-black  bg-opacity-90 text-white  p-4 flex gap-6">
        <Link to="mozzik" className="hover:text-blue-400">Mozzik</Link>
        
      </nav>

      <Routes>
         <Route path="/" element={<Albums />} />
        <Route path='/mozzik/*' element={<Mozzik/>}></Route>
        <Route path='/pint1/*' element={<Pint1/>}></Route>
      </Routes>
    </Router>
  );
}