'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-brand-dark pt-24 pb-12 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-lime mb-4 block">
              Say Hello
            </span>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
              Let's make something iconic together.
            </h2>
            <a
              href="mailto:hello@truus.co"
              className="text-2xl md:text-3xl font-bold text-brand-blue hover:underline"
            >
              hello@truus.co
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 md:justify-items-end">
            <div>
              <h4 className="text-xs font-mono font-bold uppercase text-neutral-500 mb-4">
                Office
              </h4>
              <p className="text-sm text-neutral-300 leading-relaxed font-mono">
                Truus Agency B.V.<br />
                Overtoom 141<br />
                1054 HG Amsterdam<br />
                The Netherlands
              </p>
            </div>

            <div>
              <h4 className="text-xs font-mono font-bold uppercase text-neutral-500 mb-4">
                Socials
              </h4>
              <ul className="space-y-2 text-sm text-neutral-300 font-mono">
                <li>
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-brand-lime transition-colors">
                    Instagram ↗
                  </a>
                </li>
                <li>
                  <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="hover:text-brand-pink transition-colors">
                    TikTok ↗
                  </a>
                </li>
                <li>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-brand-blue transition-colors">
                    LinkedIn ↗
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Oversized Brand Typography */}
        <div className="border-t border-neutral-900 pt-12 text-center">
          <div className="text-[14vw] font-black leading-none text-neutral-900 select-none tracking-tighter hover:text-neutral-800 transition-colors">
            TRUUS
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-600 font-mono mt-8">
            <p>© {new Date().getFullYear()} Truus Agency. All rights reserved.</p>
            <p>Made for the new mainstream.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
