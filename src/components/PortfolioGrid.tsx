import React from 'react';
import p1 from '@/assets/portfolio/p1.jpg';
import p2 from '@/assets/portfolio/p2.jpg';
import p3 from '@/assets/portfolio/p3.jpg';
import p4 from '@/assets/portfolio/p4.jpg';
import p5 from '@/assets/portfolio/p5.jpg';
import p6 from '@/assets/portfolio/p6.jpg';
import p7 from '@/assets/portfolio/p7.jpg';
import p8 from '@/assets/portfolio/p8.jpg';
import p9 from '@/assets/portfolio/p9.jpg';
import p10 from '@/assets/portfolio/p10.jpg';
import p11 from '@/assets/portfolio/p11.jpg';
import p12 from '@/assets/portfolio/p12.jpg';

const PortfolioGrid = () => {
  const photos = [
    { src: p1, alt: 'Wedding Photography Ponorogo - Rupamakna', span: 'col-span-1 row-span-2' },
    { src: p2, alt: 'Cinematic Wedding Video - RM Capture', span: 'col-span-1 row-span-1' },
    { src: p3, alt: 'Graduation Photo Session - Rupamakna', span: 'col-span-1 row-span-1' },
    { src: p4, alt: 'Professional Wedding Story - Ponorogo', span: 'col-span-2 row-span-2' },
    { src: p5, alt: 'Couple Session Photography', span: 'col-span-1 row-span-1' },
    { src: p6, alt: 'Bestie Graduation Photo', span: 'col-span-1 row-span-1' },
    { src: p7, alt: 'Wedding Documentation Service', span: 'col-span-1 row-span-2' },
    { src: p8, alt: 'Portrait Photography Studio', span: 'col-span-1 row-span-1' },
    { src: p9, alt: 'Event Photography Ponorogo', span: 'col-span-1 row-span-1' },
    { src: p10, alt: 'Creative Studio Session', span: 'col-span-1 row-span-1' },
    { src: p11, alt: 'Engagement Photo Session', span: 'col-span-1 row-span-1' },
    { src: p12, alt: 'Family Portrait Photography', span: 'col-span-1 row-span-1' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px] md:auto-rows-[300px]">
      {photos.map((photo, index) => (
        <div 
          key={index} 
          className={`${photo.span} overflow-hidden group relative bg-stone-100`}
        >
          <img 
            src={photo.src} 
            alt={photo.alt} 
            loading="lazy"
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
            <p className="text-white text-[10px] font-bold uppercase tracking-[0.3em]">{photo.alt}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PortfolioGrid;