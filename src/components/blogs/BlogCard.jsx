import React from 'react';
import { User, Calendar } from 'lucide-react';

const BlogCard = ({ blog }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden group transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <img className="w-full h-48 object-cover" src={blog.imageUrl} alt={blog.title} />
      <div className="p-6">
        <span className="text-xs font-bold uppercase text-primary">{blog.category}</span>
        <h3 className="mt-2 text-lg font-bold text-slate-800 group-hover:text-primary transition-colors">{blog.title}</h3>
        <p className="mt-2 text-sm text-slate-500 line-clamp-3">{blog.excerpt}</p>
        <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
          <span className="flex items-center">
            <User className="w-4 h-4 mr-1.5" />
            {blog.author}
          </span>
          <span className="flex items-center">
            <Calendar className="w-4 h-4 mr-1.5" />
            {blog.date}
          </span>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
