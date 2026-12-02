'use client';

import React from 'react';
import Image from 'next/image';
import { portfolioData } from '@/data/portfolio';

export const Blog: React.FC = () => {
  return (
    <section id="blog" className="py-20 px-4 max-w-5xl mx-auto">
      {/* Section Header */}
      <div className="mb-14">
        <div className="font-mono text-xs sm:text-sm text-[#4A463D] tracking-wider mb-1">
          ~/blog
        </div>
        <div className="relative inline-block">
          <h2 className="font-grotesk text-3xl sm:text-4xl md:text-5xl font-bold text-[#191713]">
            Technical drafts &amp; notes
          </h2>
          <div className="absolute -bottom-2 left-0 right-0 h-1 bg-[#E5484D] rounded-full" />
          <div className="absolute -bottom-3.5 left-2 right-1 h-0.5 bg-[#E5484D] rounded-full opacity-80" />
        </div>
      </div>

      {/* Blog Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {portfolioData.blog.map((post, index) => (
          <div
            key={post.id}
            className="group relative bg-white border-2 border-[#191713] p-5 print-shadow rounded-sm flex flex-col justify-between transition-all duration-200 hover:-translate-y-1"
          >
            {/* Paperclip */}
            <div className="absolute -top-3.5 left-4 text-xl select-none opacity-80">
              📎
            </div>

            <div>
              {/* Taped Thumbnail Frame */}
              <div className="relative w-full h-40 bg-[#FAF8F2] border border-[#191713] overflow-hidden mb-4 mt-2">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="300px"
                />
              </div>

              {/* Meta row: Date & Read Time */}
              <div className="flex items-center justify-between font-mono text-xs text-[#E5484D] mb-2 font-semibold">
                <span>{post.date}</span>
                <span className="text-[#4A463D]">{post.readTime}</span>
              </div>

              {/* Title */}
              <h3 className="font-grotesk text-lg font-bold text-[#191713] group-hover:text-[#2563EB] transition-colors line-clamp-2">
                {post.title}
              </h3>

              {/* Excerpt */}
              <p className="font-grotesk text-xs sm:text-sm text-[#4A463D] mt-2 line-clamp-3 leading-relaxed">
                {post.excerpt}
              </p>
            </div>

            {/* Read Link */}
            <div className="mt-5 pt-3 border-t border-dashed border-[#191713] flex items-center justify-between font-mono text-xs">
              <span className="text-[#4A463D]">draft-{index + 1}</span>
              <span className="text-[#2563EB] font-bold group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                read note &rarr;
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
