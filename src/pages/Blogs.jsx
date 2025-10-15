import React, { useEffect, useRef } from 'react';
import { blogsData } from '../lib/mockData';
import BlogCard from '../components/blogs/BlogCard';
import anime from 'animejs/lib/anime.es.js';

const Blogs = () => {
  const gridRef = useRef(null);

  useEffect(() => {
    if (gridRef.current) {
      anime({
        targets: gridRef.current.children,
        translateY: [50, 0],
        opacity: [0, 1],
        delay: anime.stagger(100),
        duration: 500,
        easing: 'easeOutQuad',
      });
    }
  }, []);

  return (
    <div className="container mx-auto">
      <h1 className="text-3xl font-bold text-slate-800 mb-6">Fitness & Wellness Blog</h1>
      <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogsData.map((blog) => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
      </div>
    </div>
  );
};

export default Blogs;
