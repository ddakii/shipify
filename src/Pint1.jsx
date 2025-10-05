import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Outlet } from 'react-router-dom';
import SongDetail from './SongDetail';


const songs = [
  { id:1, title: '1.GHETTO RAPSODY X LLUNI', time: '3:18', image: '/images/pint cov.png', url: '/songs/gjesi.mp3' },
  { id:2, title: '2.FLLAD I VERES X DHURATA DORA', time: '3:38', image: '/images/pint cov.png', url: '/songs/lufthansa.mp3' },
  { id:3, title: '3.EL CLASSICO', time: '3:47', image: '/images/pint cov.png', url: '/songs/signal.mp3'},
  { id:4, title: '4.DY FJALE', time: '3:36', image: '/images/pint cov.png', url: '/songs/pode.mp3' },
  { id:5, title: '5.HOOLIGAN SWAG X NUKE', time: '3:34', image: '/images/pint cov.png', url: '/songs/benz.mp3'},
  { id:6, title: '6.DJATH I ZVICRRES', time: '3:39', image: '/images/pint cov.png', url: '/songs/cadillac.mp3' },
  { id:7, title: '7.ME KON PO SHIHESH', time: '2:44', image: '/images/pint cov.png', url: '/songs/boss.mp3'},
  { id:8, title: '8.BABA X LEDRI', time: '2:37', image: '/images/pint cov.png', url: '/songs/friends.mp3' },
  { id:9, title: '9.BALERINA X ELAI', time: '3:33', image: '/images/pint cov.png', url: '/songs/plata.mp3'},
  { id:10, title: '10.LETRA E GJAKOSUN X NIMO', time: '4:06', image: '/images/pint cov.png', url: '/songs/+18.mp3'},
  { id:11, title: '11.LOCO X LA FAZANI', time: '3:49', image: '/images/pint cov.png', url: '/songs/nolie.mp3'},
  { id:12, title: '12.JETE E HOLLYWOOD-IT', time: '3:25', image: '/images/pint cov.png', url: '/songs/ok.mp3' },
  { id:13, title: '13.PRETTY GAL X GEASY', time: '3:47', image: '/images/pint cov.png', url: '/songs/hajt.mp3'},
  { id:14, title: '14.OJ HANE', time: '3:29', image: '/images/pint cov.png', url: '/songs/shpirt.mp3'},
  { id:15, title: '15.DEH ME NDJENJA', time: '3:02', image: '/images/pint cov.png', url: '/songs/provu.mp3' },
  { id:16, title: '16.PRETTY GAL X YANINA', time: '3:46', image: '/images/pint cov.png', url: '/songs/kurpo.mp3'},
  { id:17, title: '17.CHILAVERT', time: '3:42', image: '/images/pint cov.png', url: '/songs/miss.mp3'},
  { id:18, title: "18.KLLOSHARI X LLUNI", time: '3:33', image: '/images/pint cov.png', url: '/songs/mekast.mp3'},
  { id:19, title: '19.ATM', time: '2:45', image: '/images/pint cov.png', url: '/songs/vone.mp3'},
  { id:20, title: '20.N ANDRRA', time: '2:42', image: '/images/pint cov.png', url: '/songs/kampion.mp3'},
  { id:21, title: '21.BENTLY X TAYNA ', time: '3:00', image: '/images/pint cov.png', url: '/songs/kampion.mp3'},
  { id:22, title: '22.RENDEZVOUS', time: '2:56', image: '/images/pint cov.png', url: '/songs/kampion.mp3'},
];

function SongList() {
  return (
    <div className="bg-[#0f0000] text-white">
      
      <div
        className="relative h-96 bg-cover bg-center"
        style={{ backgroundImage: "url('https://scontent.fprn12-1.fna.fbcdn.net/v/t39.30808-6/494199506_1243017863839074_8887763095156691587_n.png?_nc_cat=103&ccb=1-7&_nc_sid=cc71e4&_nc_ohc=oXsfNzwkqWoQ7kNvwHLsrFS&_nc_oc=AdlfEoShCrfOaODulZfmnuX1PK6y4rOhzkPydJ3KB8PvrfOoMcmXNlBRJifveLRonK0&_nc_zt=23&_nc_ht=scontent.fprn12-1.fna&_nc_gid=l2tYZFqevogYwICPL2RL8w&oh=00_Afd2jA7BWHhu6t9oFjJQ_6RBIjAMbL2ifxm-XaDI6llBSQ&oe=68E87C81')" }}
      >
        <div className="absolute inset-0 bg-red bg-opacity-75"></div>
        <div className="relative px-6 md:px-12 text-start max-w-md top-1/2 -translate-y-1/2">
          <h1 className="text-red-800 text-4xl font-bold mb-4">MERGIMSTAR</h1>
          <p className="text-red-700 leading-relaxed">
            Gramoz Aliu, known professionally as Mozzik, is a Kosovo-Albanian rapper and singer.
          </p>
        </div>
      </div>

      {/* Songs Grid */}
      <div className="container mx-auto py-10 px-4">
        <h3 className="text-red-600 text-3xl mb-8 text-center font-bold">MERGIMSTAR TRACKLIST</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 justify-center">
          {songs.map((song) => (
            <Link key={song.id} to={`song/${song.id}`} className="group">
              <div className="relative h-64 rounded-xl overflow-hidden cursor-pointer hover:scale-105 transition-transform duration-300">
                <img
                  src={song.image}
                  alt={song.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 w-full text-center py-2 bg-black bg-opacity-50 text-white font-bold group-hover:bg-opacity-70 transition">
                  {song.title}<br />{song.time}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Pint1() {
  return (
   
 <div>
       <Routes>
      <Route path="/" element={<SongList />} />
      <Route path="song/:id" element={<SongDetail songs={songs} />} />
    </Routes>
   <Outlet/>
 </div>
  );
}
