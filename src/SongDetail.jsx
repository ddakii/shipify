import React from 'react';
import { useParams, Link } from 'react-router-dom';

const songs = [
  { id: 1, title: '1.GJESI x GETINJO', time: '3:55', image: 'images/miremengjes.jpg', url: 'songs/gjesi.mp3', description: 'This is GJESI x GETINJO' },
  { id: 2, title: '2.LUFTHANSA', time: '2:50', image: 'images/lufthansa.jpg', url: 'songs/lufthansa.mp3', description: 'This is LUFTHANSA' },
  { id: 3, title: '3.SIGNAL', time: '3:46', image: 'images/signal.jpg', url: 'songs/signal.mp3', description: 'This is SIGNAL' },
  { id: 4, title: '4.PODE X DAFINA ZEQIRI', time: '2:39', image: 'images/PODE.jpg', url: 'songs/pode.mp3', description: 'This is PODE X DAFINA ZEQIRI' },
  { id: 5, title: '5.BENZ DRIP', time: '3:14', image: 'images/benz.jpg', url: 'songs/benz.mp3', description: 'This is BENZ DRIP' },
  { id: 6, title: '6.CADILLAC X SINGULLAR', time: '3:20', image: 'images/cadillac.jpg', url: 'songs/cadillac.mp3', description: 'This is CADILLAC X SINGULLAR' },
  { id: 7, title: '7.B*IMMA BOSS', time: '3:00', image: 'images/boss.jpg', url: 'songs/boss.mp3', description: 'This is B*IMMA BOSS' },
  { id: 8, title: '8.NO NEW FRIENDS X GETINJO', time: '3:08', image: 'images/friends.jpg', url: 'songs/friends.mp3', description: 'This is NO NEW FRIENDS X GETINJO' },
  { id: 9, title: '9.PLATA O PLOMO', time: '2:41', image: 'images/plata.jpg', url: 'songs/plata.mp3', description: 'This is PLATA O PLOMO' },
  { id: 10, title: '10.+18', time: '2:56', image: 'images/+18.jpg', url: 'songs/+18.mp3', description: 'This is +18' },
  { id: 11, title: '11.NO LIE', time: '3:38', image: 'images/lie.jpg', url: 'songs/nolie.mp3', description: 'This is NO LIE' },
  { id: 12, title: '12.OK', time: '2:05', image: 'images/ok.jpg', url: 'songs/ok.mp3', description: 'This is OK' },
  { id: 13, title: '13.HAJT SE KI ME PA', time: '2:53', image: 'images/hajt.jpg', url: 'songs/hajt.mp3', description: 'This is HAJT SE KI ME PA' },
  { id: 14, title: '14.E PA SHPIRT', time: '2:31', image: 'images/shpirt.jpg', url: 'songs/shpirt.mp3', description: 'This is E PA SHPIRT' },
  { id: 15, title: '15.TI KE PROVU', time: '3:14', image: 'images/provu.jpg', url: 'songs/provu.mp3', description: 'This is TI KE PROVU' },
  { id: 16, title: '16.KUR PO PI', time: '2:46', image: 'images/kur.jpg', url: 'songs/kurpo.mp3', description: 'This is KUR PO PI' },
  { id: 17, title: '17.MISS YOU', time: '4:05', image: 'images/miss.jpg', url: 'songs/miss.mp3', description: 'This is MISS YOU' },
  { id: 18, title: "18.ME T'KAST X DAFINA", time: '4:13', image: 'images/kast.jpg', url: 'songs/mekast.mp3', description: "This is ME T'KAST X DAFINA" },
  { id: 19, title: '19.VONE', time: '3:16', image: 'images/von.jpg', url: 'songs/vone.mp3', description: 'This is VONE' },
  { id: 20, title: '20.KAMPION', time: '4:16', image: 'images/kampion.jpg', url: 'songs/kampion.mp3', description: 'This is KAMPION' },
];

export default function SongDetail({songs}) {
  const { id } = useParams();
  const song = songs.find((s) => s.id.toString() === id);

  if (!song) {
    return (
      <h2 className="text-red-400 text-center mt-10 text-2xl font-semibold">
        Song not found
      </h2>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f0000] flex flex-col items-center justify-center text-white px-6 py-10">
      <div className="max-w-2xl w-full bg-[#440000] rounded-2xl shadow-lg p-6 md:p-10 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-[#6e1313] mb-4">{song.title}</h2>

        <img
          src={song.image}
          alt={song.title}
          className="w-full max-h-[400px] object-cover rounded-xl mb-6"
        />

        <p className="text-[#6e1313] text-lg mb-2">
          <span className="font-semibold">Time:</span> {song.time}
        </p>
        <p className="text-[#6e1313] mb-4">{song.description}</p>

        <audio
          controls
          className="w-full outline-none rounded-lg mb-5"
        >
          <source src={song.url} type="audio/mpeg" />
          Your browser does not support the audio element.
        </audio>

        <Link
          to="/Mozzik"
          className="inline-block bg-[#6e1313] hover:bg-[#6e1313] text-white font-semibold px-6 py-2 rounded-lg transition duration-300"
        >
          ← Back to Tracklist
        </Link>
      </div>
    </div>
  );
}
