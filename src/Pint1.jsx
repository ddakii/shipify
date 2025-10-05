import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Outlet } from 'react-router-dom';
import SongDetail from './SongDetail';


const songs = [
  { id:1, title: '1.GHETTO RAPSODY X LLUNI', time: '3:18', image: '/images/pint cov.png', url: '/songs/gjesi.mp3', description: 'This is GJESI x GETINJO' },
  { id:2, title: '2.FLLAD I VERES X DHURATA DORA', time: '3:38', image: '/images/pint cov.png', url: '/songs/lufthansa.mp3', description: 'This is LUFTHANSA' },
  { id:3, title: '3.EL CLASSICO', time: '3:47', image: '/images/pint cov.png', url: '/songs/signal.mp3', description: 'This is SIGNAL' },
  { id:4, title: '4.DY FJALE', time: '3:36', image: '/images/pint cov.png', url: '/songs/pode.mp3', description: 'This is PODE X DAFINA ZEQIRI' },
  { id:5, title: '5.HOOLIGAN SWAG X NUKE', time: '3:34', image: '/images/benz.jpg', url: '/songs/benz.mp3', description: 'This is BENZ DRIP' },
  { id:6, title: '6.CADILLAC X SINGULLAR', time: '3:20', image: '/images/cadillac.jpg', url: '/songs/cadillac.mp3', description: 'This is CADILLAC X SINGULLAR' },
  { id:7, title: '7.B*IMMA BOSS', time: '3:00', image: '/images/boss.jpg', url: '/songs/boss.mp3', description: 'This is B*IMMA BOSS' },
  { id:8, title: '8.NO NEW FRIENDS X GETINJO', time: '3:08', image: '/images/friends.jpg', url: '/songs/friends.mp3', description: 'This is NO NEW FRIENDS X GETINJO' },
  { id:9, title: '9.PLATA O PLOMO', time: '2:41', image: '/images/plata.jpg', url: '/songs/plata.mp3', description: 'This is PLATA O PLOMO' },
  { id:10, title: '10.+18', time: '2:56', image: '/images/+18.jpg', url: '/songs/+18.mp3', description: 'This is +18' },
  { id:11, title: '11.NO LIE', time: '3:38', image: '/images/lie.jpg', url: '/songs/nolie.mp3', description: 'This is NO LIE' },
  { id:12, title: '12.OK', time: '2:05', image: '/images/ok.jpg', url: '/songs/ok.mp3', description: 'This is OK' },
  { id:13, title: '13.HAJT SE KI ME PA', time: '2:53', image: '/images/hajt.jpg', url: '/songs/hajt.mp3', description: 'This is HAJT SE KI ME PA' },
  { id:14, title: '14.E PA SHPIRT', time: '2:31', image: '/images/shpirt.jpg', url: '/songs/shpirt.mp3', description: 'This is E PA SHPIRT' },
  { id:15, title: '15.TI KE PROVU', time: '3:14', image: '/images/provu.jpg', url: '/songs/provu.mp3', description: 'This is TI KE PROVU' },
  { id:16, title: '16.KUR PO PI', time: '2:46', image: '/images/kur.jpg', url: '/songs/kurpo.mp3', description: 'This is KUR PO PI' },
  { id:17, title: '17.MISS YOU', time: '4:05', image: '/images/miss.jpg', url: '/songs/miss.mp3', description: 'This is MISS YOU' },
  { id:18, title: "18.ME T'KAST X DAFINA", time: '4:13', image: '/images/kast.jpg', url: '/songs/mekast.mp3', description: "This is ME T'KAST X DAFINA" },
  { id:19, title: '19.VONE', time: '3:16', image: '/images/von.jpg', url: '/songs/vone.mp3', description: 'This is VONE' },
  { id:20, title: '20.KAMPION', time: '4:16', image: '/images/kampion.jpg', url: '/songs/kampion.mp3', description: 'This is KAMPION' },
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
