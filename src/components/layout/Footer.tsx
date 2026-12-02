'use client';

import React from 'react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#26231F] text-[#D7E2DC] overflow-hidden select-none">
      {/* Stepped Pixel-Art Horizon Transition from Cream Graph-Paper to Night Sky */}
      <div aria-hidden="true" className="w-full leading-none">
        <svg
          viewBox="0 0 640 32"
          className="w-full h-8 block"
          preserveAspectRatio="none"
          shapeRendering="crispEdges"
        >
          <path
            fill="#26231F"
            d="M0 32 V24 H16 V16 H32 V24 H56 V18 H80 V10 H96 V18 H128 V26 H152 V16 H176 V24 H208 V20 H232 V26 H264 V14 H288 V20 H320 V26 H352 V16 H376 V22 H408 V10 H424 V18 H456 V26 H488 V16 H512 V24 H544 V18 H568 V10 H584 V18 H616 V24 H640 V32 Z"
          />
        </svg>
      </div>
      <style jsx>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.25; }
          50% { opacity: 1; }
        }
        @keyframes flicker {
          0%, 100% { transform: scaleY(1) translateY(0); opacity: 0.95; }
          25% { transform: scaleY(1.08) translateY(-1px); opacity: 1; }
          50% { transform: scaleY(0.92) translateY(1px); opacity: 0.85; }
          75% { transform: scaleY(1.05) translateY(-0.5px); opacity: 1; }
        }
        @keyframes tentGlow {
          0%, 100% { opacity: 0.85; }
          50% { opacity: 1; }
        }
        @keyframes emberRise {
          0% { transform: translateY(0) translateX(0); opacity: 1; }
          50% { transform: translateY(-18px) translateX(2px); opacity: 0.8; }
          100% { transform: translateY(-38px) translateX(-2px); opacity: 0; }
        }
        @keyframes smokeRise {
          0% { transform: translateY(0) translateX(0); opacity: 0.55; }
          50% { transform: translateY(-22px) translateX(-3px); opacity: 0.35; }
          100% { transform: translateY(-48px) translateX(3px); opacity: 0; }
        }
        @keyframes treeSway {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(1px); }
        }
        @keyframes firefly {
          0%, 100% { transform: translate(0, 0); opacity: 0.2; }
          25% { transform: translate(6px, -4px); opacity: 0.9; }
          50% { transform: translate(12px, 2px); opacity: 0.4; }
          75% { transform: translate(4px, 5px); opacity: 0.85; }
        }
        .star-1 { animation: twinkle 3.2s steps(4, end) infinite; }
        .star-2 { animation: twinkle 4.5s steps(4, end) infinite 1.1s; }
        .star-3 { animation: twinkle 2.8s steps(4, end) infinite 0.5s; }
        .star-4 { animation: twinkle 5.1s steps(4, end) infinite 2.2s; }
        .flame { transform-origin: 484px 128px; animation: flicker 0.55s steps(3, end) infinite; }
        .tent-light { animation: tentGlow 2.4s steps(3, end) infinite; }
        .ember-1 { animation: emberRise 2.4s steps(8, end) infinite; }
        .ember-2 { animation: emberRise 3.1s steps(8, end) infinite 0.9s; }
        .ember-3 { animation: emberRise 2.7s steps(8, end) infinite 1.7s; }
        .smoke-1 { animation: smokeRise 4.2s steps(10, end) infinite; }
        .smoke-2 { animation: smokeRise 5.0s steps(10, end) infinite 1.8s; }
        .tree-sway { animation: treeSway 6s steps(2, end) infinite; }
        .firefly-1 { animation: firefly 7s steps(8, end) infinite; }
        .firefly-2 { animation: firefly 9s steps(8, end) infinite 3s; }

        @media (prefers-reduced-motion: reduce) {
          .star-1, .star-2, .star-3, .star-4,
          .flame, .tent-light,
          .ember-1, .ember-2, .ember-3,
          .smoke-1, .smoke-2, .tree-sway,
          .firefly-1, .firefly-2 {
            animation: none !important;
          }
        }
      `}</style>

      {/* Full-Width Pixel-Art Campsite Landscape */}
      <div className="w-full max-w-6xl mx-auto px-4">
        <svg
          viewBox="0 36 640 108"
          className="w-full h-auto block"
          shapeRendering="crispEdges"
          role="img"
          aria-label="Animated pixel-art night campsite with pine trees, campfire and tent"
        >
          {/* Extra Tiny Pixel Stars */}
          <rect x="20" y="50" width="1" height="1" fill="#FDE68A" className="star-3" />
          <rect x="34" y="42" width="1" height="1" fill="#F5F2E8" className="star-2" />
          <rect x="78" y="48" width="1" height="1" fill="#F5F2E8" className="star-1" />
          <rect x="108" y="64" width="1" height="1" fill="#FDE68A" className="star-3" />
          <rect x="164" y="44" width="1" height="1" fill="#F5F2E8" className="star-1" />
          <rect x="188" y="58" width="1" height="1" fill="#FDE68A" className="star-4" />
          <rect x="242" y="62" width="1" height="1" fill="#FDE68A" className="star-4" />
          <rect x="276" y="39" width="1" height="1" fill="#F5F2E8" className="star-3" />
          <rect x="294" y="46" width="1" height="1" fill="#F5F2E8" className="star-2" />
          <rect x="322" y="56" width="1" height="1" fill="#FDE68A" className="star-1" />
          <rect x="346" y="68" width="1" height="1" fill="#FDE68A" className="star-1" />
          <rect x="382" y="40" width="1" height="1" fill="#F5F2E8" className="star-4" />
          <rect x="418" y="54" width="1" height="1" fill="#F5F2E8" className="star-3" />
          <rect x="444" y="64" width="1" height="1" fill="#FDE68A" className="star-2" />
          <rect x="478" y="44" width="1" height="1" fill="#FDE68A" className="star-4" />
          <rect x="512" y="58" width="1" height="1" fill="#F5F2E8" className="star-1" />
          <rect x="556" y="52" width="1" height="1" fill="#F5F2E8" className="star-2" />
          <rect x="598" y="66" width="1" height="1" fill="#FDE68A" className="star-3" />
          <rect x="614" y="46" width="1" height="1" fill="#FDE68A" className="star-1" />

          {/* Scattered Pixel Stars */}
          <rect x="68" y="24" width="2" height="2" fill="#FDE68A" className="star-1" />
          <rect x="134" y="18" width="2" height="2" fill="#F5F2E8" className="star-2" />
          <rect x="192" y="34" width="2" height="2" fill="#FDE68A" className="star-3" />
          <rect x="260" y="16" width="2" height="2" fill="#F5F2E8" className="star-4" />
          <rect x="330" y="28" width="2" height="2" fill="#FDE68A" className="star-2" />
          <rect x="396" y="14" width="2" height="2" fill="#F5F2E8" className="star-1" />
          <rect x="454" y="32" width="2" height="2" fill="#FDE68A" className="star-4" />
          <rect x="524" y="20" width="2" height="2" fill="#F5F2E8" className="star-3" />
          <rect x="588" y="36" width="2" height="2" fill="#FDE68A" className="star-2" />

          {/* Cross-shaped bright pixel stars */}
          <g className="star-3" fill="#FEF3C7">
            <rect x="218" y="48" width="2" height="2" />
            <rect x="216" y="50" width="6" height="2" />
            <rect x="218" y="52" width="2" height="2" />
          </g>
          <g className="star-4" fill="#FEF3C7">
            <rect x="364" y="42" width="2" height="2" />
            <rect x="362" y="44" width="6" height="2" />
            <rect x="364" y="46" width="2" height="2" />
          </g>

          {/* Pixel-Art Bottom-Left Crescent Moon Above the Trees */}
          <g fill="#FEF3C7">
            <rect x="130" y="40" width="2" height="4" />
            <rect x="128" y="44" width="2" height="6" />
            <rect x="128" y="50" width="4" height="4" />
            <rect x="130" y="54" width="4" height="2" />
            <rect x="132" y="56" width="6" height="2" />
            <rect x="136" y="58" width="8" height="2" />
            <rect x="144" y="56" width="4" height="2" />
          </g>

          {/* Left Cluster: Pixel-Art Pine Trees */}
          <g>
            {/* Background darker pine */}
            <g fill="#23382F">
              <rect x="64" y="66" width="4" height="6" />
              <rect x="60" y="72" width="12" height="8" />
              <rect x="56" y="80" width="20" height="10" />
              <rect x="52" y="90" width="28" height="12" />
              <rect x="48" y="102" width="36" height="14" />
              <rect x="64" y="116" width="4" height="12" fill="#4A3525" />
            </g>

            {/* Tall foreground pine 1 */}
            <g className="tree-sway">
              <rect x="40" y="56" width="4" height="6" fill="#2D4A3E" />
              <rect x="36" y="62" width="12" height="8" fill="#2D4A3E" />
              <rect x="32" y="70" width="20" height="10" fill="#3B5F4E" />
              <rect x="28" y="80" width="28" height="12" fill="#2D4A3E" />
              <rect x="24" y="92" width="36" height="12" fill="#3B5F4E" />
              <rect x="20" y="104" width="44" height="14" fill="#2D4A3E" />
              <rect x="40" y="118" width="4" height="10" fill="#5C4033" />
            </g>

            {/* Medium pine 2 */}
            <g>
              <rect x="86" y="76" width="4" height="6" fill="#2D4A3E" />
              <rect x="82" y="82" width="12" height="8" fill="#3B5F4E" />
              <rect x="78" y="90" width="20" height="10" fill="#2D4A3E" />
              <rect x="74" y="100" width="28" height="16" fill="#3B5F4E" />
              <rect x="86" y="116" width="4" height="12" fill="#5C4033" />
            </g>

            {/* Small pine 3 */}
            <g>
              <rect x="114" y="92" width="4" height="6" fill="#2D4A3E" />
              <rect x="110" y="98" width="12" height="8" fill="#3B5F4E" />
              <rect x="106" y="106" width="20" height="12" fill="#2D4A3E" />
              <rect x="114" y="118" width="4" height="10" fill="#5C4033" />
            </g>

            {/* Cute Pixel-Art Owl Perched on Tall Pine */}
            <g>
              {/* Ear tufts */}
              <rect x="46" y="68" width="2" height="2" fill="#A67B5B" />
              <rect x="52" y="68" width="2" height="2" fill="#A67B5B" />
              {/* Head & body */}
              <rect x="46" y="70" width="8" height="8" fill="#A67B5B" />
              <rect x="48" y="74" width="4" height="4" fill="#E7D8C9" />
              {/* Eyes */}
              <rect x="47" y="71" width="2" height="2" fill="#FFD43B" />
              <rect x="51" y="71" width="2" height="2" fill="#FFD43B" />
              {/* Beak */}
              <rect x="49" y="73" width="2" height="1" fill="#F59E0B" />
              {/* Feet */}
              <rect x="47" y="78" width="2" height="1" fill="#F59E0B" />
              <rect x="51" y="78" width="2" height="1" fill="#F59E0B" />
            </g>
          </g>

          {/* Right Side: Background Silhouetted Pines Behind Tent */}
          <g fill="#2C302D">
            <rect x="528" y="64" width="4" height="6" />
            <rect x="524" y="70" width="12" height="8" />
            <rect x="520" y="78" width="20" height="12" />
            <rect x="516" y="90" width="28" height="14" />
            <rect x="512" y="104" width="36" height="16" />

            <rect x="566" y="72" width="4" height="6" />
            <rect x="562" y="78" width="12" height="8" />
            <rect x="558" y="86" width="20" height="12" />
            <rect x="554" y="98" width="28" height="22" />
          </g>

          {/* Small Pixel Log Left of Campfire */}
          <g transform="translate(16, 0)">
            <rect x="424" y="122" width="20" height="6" fill="#7A5638" />
            <rect x="424" y="122" width="4" height="6" fill="#A67B5B" />
            <rect x="428" y="124" width="14" height="2" fill="#5C4033" />
          </g>

          {/* Cute Detailed Pixel-Art Boy Sitting on the Log Facing the Fire */}
          <g transform="translate(16, 0)">
            {/* Hair with soft highlight & cute tuft */}
            <rect x="433" y="99" width="2" height="1" fill="#191713" />
            <rect x="429" y="100" width="9" height="3" fill="#191713" />
            <rect x="428" y="102" width="3" height="6" fill="#191713" />
            <rect x="431" y="101" width="4" height="1" fill="#3F3A34" />
            {/* Face with warm firelight */}
            <rect x="431" y="103" width="7" height="6" fill="#F3C6A5" />
            <rect x="437" y="104" width="1" height="4" fill="#FBD38D" opacity="0.55" />
            {/* Cute eye with sparkle, rosy cheek & tiny smile */}
            <rect x="435" y="105" width="1" height="2" fill="#191713" />
            <rect x="435" y="105" width="1" height="1" fill="#FFFFFF" opacity="0.75" />
            <rect x="433" y="107" width="2" height="1" fill="#F87171" opacity="0.8" />
            <rect x="436" y="108" width="1" height="1" fill="#C28165" />
            {/* Cozy Hoodie with shading */}
            <rect x="428" y="109" width="3" height="3" fill="#1D4ED8" />
            <rect x="430" y="109" width="8" height="9" fill="#2563EB" />
            <rect x="430" y="110" width="2" height="7" fill="#1D4ED8" />
            <rect x="436" y="110" width="2" height="7" fill="#3B82F6" />
            {/* Cozy Red Scarf wrapped around neck + trailing tail */}
            <rect x="430" y="108" width="8" height="2" fill="#E5484D" />
            <rect x="431" y="109" width="6" height="1" fill="#C83237" />
            <rect x="428" y="109" width="2" height="4" fill="#E5484D" />
            <rect x="428" y="112" width="2" height="1" fill="#C83237" />
            {/* Arms warming toward fire */}
            <rect x="437" y="112" width="5" height="2" fill="#2563EB" />
            <rect x="442" y="112" width="2" height="2" fill="#F3C6A5" />
            <rect x="438" y="114" width="4" height="1" fill="#1D4ED8" />
            {/* Pants & natural seated legs */}
            <rect x="430" y="118" width="9" height="4" fill="#333029" />
            <rect x="436" y="121" width="4" height="5" fill="#3F3A34" />
            {/* Socks/Cuffs & Boots */}
            <rect x="436" y="125" width="4" height="1" fill="#D7E2DC" />
            <rect x="436" y="126" width="5" height="2" fill="#191713" />
            <rect x="440" y="127" width="1" height="1" fill="#524B42" />

            {/* Cute Light Brown Cat Sitting Beside His Legs */}
            {/* Ears */}
            <rect x="445" y="119" width="1" height="1" fill="#9C7349" />
            <rect x="448" y="119" width="1" height="1" fill="#9C7349" />
            {/* Head */}
            <rect x="445" y="120" width="5" height="3" fill="#C49A6C" />
            <rect x="446" y="120" width="1" height="1" fill="#E6CCB2" />
            {/* Cute Eye, Pink Nose & Rosy Cheek */}
            <rect x="448" y="121" width="1" height="1" fill="#191713" />
            <rect x="449" y="122" width="1" height="1" fill="#F4A29E" />
            {/* Body & Cream Belly */}
            <rect x="444" y="123" width="5" height="5" fill="#C49A6C" />
            <rect x="447" y="124" width="2" height="4" fill="#E6CCB2" />
            {/* Back Stripe */}
            <rect x="444" y="124" width="1" height="2" fill="#9C7349" />
            {/* Little Paws */}
            <rect x="448" y="127" width="2" height="1" fill="#E6CCB2" />
            {/* Curled Tail */}
            <rect x="443" y="126" width="1" height="2" fill="#C49A6C" />
            <rect x="442" y="125" width="1" height="2" fill="#C49A6C" />
            <rect x="442" y="124" width="1" height="1" fill="#E6CCB2" />
          </g>

          {/* Campfire */}
          <g>
            {/* Subtle pixel glow around fire */}
            <rect x="470" y="104" width="28" height="24" fill="#F59E0B" opacity="0.08" />
            <rect x="474" y="108" width="20" height="20" fill="#F59E0B" opacity="0.12" />

            {/* Crossed firewood logs */}
            <rect x="474" y="124" width="20" height="4" fill="#5C4033" />
            <rect x="478" y="122" width="12" height="4" fill="#7A5638" />

            {/* Stones */}
            <rect x="472" y="126" width="4" height="2" fill="#71717A" />
            <rect x="480" y="126" width="6" height="2" fill="#52525B" />
            <rect x="490" y="126" width="4" height="2" fill="#71717A" />

            {/* Animated Flickering Flames */}
            <g className="flame">
              <rect x="482" y="106" width="4" height="6" fill="#EF4444" />
              <rect x="478" y="112" width="12" height="6" fill="#EF4444" />
              <rect x="476" y="118" width="16" height="6" fill="#F97316" />
              <rect x="480" y="114" width="8" height="8" fill="#F97316" />
              <rect x="482" y="116" width="4" height="6" fill="#FFD43B" />
              <rect x="480" y="120" width="8" height="4" fill="#FFD43B" />
              <rect x="482" y="122" width="4" height="2" fill="#FFFBEB" />
            </g>

            {/* Rising Glowing Embers */}
            <rect x="482" y="100" width="2" height="2" fill="#FFD43B" className="ember-1" />
            <rect x="486" y="102" width="2" height="2" fill="#F97316" className="ember-2" />
            <rect x="480" y="98" width="2" height="2" fill="#EF4444" className="ember-3" />

            {/* Rising Smoke Pixels */}
            <rect x="483" y="88" width="2" height="2" fill="#71717A" className="smoke-1" />
            <rect x="485" y="84" width="2" height="2" fill="#52525B" className="smoke-2" />
          </g>

          {/* Triangular Camping Tent with Warm Illuminated Entrance */}
          <g>
            {/* Tent body */}
            <polygon points="550,82 522,128 578,128" fill="#A67B5B" />
            <polygon points="550,82 536,128 564,128" fill="#D4B483" />
            {/* Tent ridge & trim */}
            <rect x="548" y="80" width="4" height="4" fill="#7A5638" />
            {/* Warm illuminated entrance */}
            <polygon
              points="550,104 541,128 559,128"
              fill="#F59E0B"
              className="tent-light"
            />
            <polygon
              points="550,110 544,128 556,128"
              fill="#FFD43B"
              className="tent-light"
            />
            {/* Tent stakes */}
            <rect x="518" y="126" width="4" height="2" fill="#7A5638" />
            <rect x="578" y="126" width="4" height="2" fill="#7A5638" />
          </g>

          {/* Fireflies */}
          <rect x="168" y="96" width="2" height="2" fill="#BEF264" className="firefly-1" />
          <rect x="312" y="104" width="2" height="2" fill="#FDE68A" className="firefly-2" />

          {/* Subtle Ground Line Connecting the Entire Landscape */}
          <rect x="0" y="128" width="640" height="2" fill="#3F3A34" />
          <rect x="20" y="130" width="44" height="2" fill="#2D4A3E" />
          <rect x="150" y="128" width="12" height="2" fill="#524B42" />
          <rect x="280" y="128" width="18" height="2" fill="#524B42" />
          <rect x="466" y="128" width="36" height="2" fill="#4A3525" />
          <rect x="518" y="128" width="64" height="2" fill="#4A3525" />
        </svg>
      </div>

      {/* Minimal Footer Information Bar */}
      <div className="max-w-6xl mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] sm:text-xs text-[#A19B90]">
        <div>&copy; 2026 ANIKET PATIL. All rights reserved.</div>

        <nav aria-label="Footer links" className="flex flex-wrap items-center gap-3 sm:gap-4">
          <a
            href="https://www.linkedin.com/in/aniiiket08/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#FFD43B] transition-colors"
          >
            LinkedIn
          </a>
          <span aria-hidden="true" className="text-[#524B42]">
            &middot;
          </span>
          <a
            href="https://github.com/aniiiket08"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#FFD43B] transition-colors"
          >
            GitHub
          </a>
          <span aria-hidden="true" className="text-[#524B42]">
            &middot;
          </span>
          <a
            href="https://www.instagram.com/aniiiket08/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#FFD43B] transition-colors"
          >
            Instagram
          </a>
          <span aria-hidden="true" className="text-[#524B42]">
            &middot;
          </span>
          <button
            type="button"
            onClick={scrollToTop}
            className="hover:text-[#FFD43B] transition-colors cursor-pointer"
          >
            Back to top &uarr;
          </button>
        </nav>
      </div>
    </footer>
  );
};
