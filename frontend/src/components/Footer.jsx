// import React from 'react';
// import { Link } from 'react-router-dom';
// import { Leaf, Github, Mail, Twitter, Instagram } from 'lucide-react';

// const Footer = () => {
//   const currentYear = new Date().getFullYear();

//   const footerLinks = {
//     product: [
//       { name: 'Features', href: '/#features' },
//       { name: 'How it Works', href: '/#how-it-works' },
//       { name: 'Pricing', href: '/#pricing' },
//       { name: 'API', href: '/api-docs' },
//     ],
//     company: [
//       { name: 'About', href: '/about' },
//       { name: 'Blog', href: '/blog' },
//       { name: 'Careers', href: '/careers' },
//       { name: 'Contact', href: '/contact' },
//     ],
//     resources: [
//       { name: 'Documentation', href: '/docs' },
//       { name: 'Help Center', href: '/help' },
//       { name: 'Community', href: '/community' },
//       { name: 'Status', href: '/status' },
//     ],
//     legal: [
//       { name: 'Privacy', href: '/privacy' },
//       { name: 'Terms', href: '/terms' },
//       { name: 'Cookies', href: '/cookies' },
//       { name: 'Licenses', href: '/licenses' },
//     ],
//   };

//   const socialLinks = [
//     { name: 'Twitter', icon: Twitter, href: 'https://twitter.com/ecosphere' },
//     { name: 'Instagram', icon: Instagram, href: 'https://instagram.com/ecosphere' },
//     { name: 'GitHub', icon: Github, href: 'https://github.com/ecosphere' },
//     { name: 'Email', icon: Mail, href: 'mailto:hello@ecosphere.app' },
//   ];

//   return (
//     <footer className="bg-gray-900 text-white">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
//           {/* Brand Section */}
//           <div className="lg:col-span-2">
//             <div className="flex items-center space-x-2 mb-4">
//               <Leaf className="h-8 w-8 text-primary-400" />
//               <span className="text-xl font-bold">Ecosphere</span>
//             </div>
//             <p className="text-gray-300 mb-6 max-w-md">
//               Track your carbon footprint, analyze energy consumption, and make eco-friendly decisions 
//               with our AI-powered environmental sustainability platform.
//             </p>
//             <div className="flex space-x-4">
//               {socialLinks.map((link) => (
//                 <a
//                   key={link.name}
//                   href={link.href}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="text-gray-400 hover:text-primary-400 transition-colors duration-200"
//                   aria-label={link.name}
//                 >
//                   <link.icon className="h-5 w-5" />
//                 </a>
//               ))}
//             </div>
//           </div>

//           {/* Product Links */}
//           <div>
//             <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase mb-4">
//               Product
//             </h3>
//             <ul className="space-y-2">
//               {footerLinks.product.map((link) => (
//                 <li key={link.name}>
//                   <Link
//                     to={link.href}
//                     className="text-gray-300 hover:text-primary-400 transition-colors duration-200"
//                   >
//                     {link.name}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Company Links */}
//           <div>
//             <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase mb-4">
//               Company
//             </h3>
//             <ul className="space-y-2">
//               {footerLinks.company.map((link) => (
//                 <li key={link.name}>
//                   <Link
//                     to={link.href}
//                     className="text-gray-300 hover:text-primary-400 transition-colors duration-200"
//                   >
//                     {link.name}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Resources Links */}
//           <div>
//             <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase mb-4">
//               Resources
//             </h3>
//             <ul className="space-y-2">
//               {footerLinks.resources.map((link) => (
//                 <li key={link.name}>
//                   <Link
//                     to={link.href}
//                     className="text-gray-300 hover:text-primary-400 transition-colors duration-200"
//                   >
//                     {link.name}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Legal Links */}
//           <div>
//             <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase mb-4">
//               Legal
//             </h3>
//             <ul className="space-y-2">
//               {footerLinks.legal.map((link) => (
//                 <li key={link.name}>
//                   <Link
//                     to={link.href}
//                     className="text-gray-300 hover:text-primary-400 transition-colors duration-200"
//                   >
//                     {link.name}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </div>

//         {/* Bottom Section */}
//         <div className="mt-12 pt-8 border-t border-gray-800">
//           <div className="flex flex-col md:flex-row justify-between items-center">
//             <div className="text-gray-400 text-sm">
//               © {currentYear} Ecosphere. All rights reserved.
//             </div>
//             <div className="mt-4 md:mt-0">
//               <p className="text-gray-400 text-sm">
//                 Made with 💚 for a sustainable future
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Environmental Impact Badge */}
//         <div className="mt-6 pt-6 border-t border-gray-800">
//           <div className="flex flex-col md:flex-row items-center justify-between">
//             <div className="flex items-center space-x-2 text-sm text-gray-400">
//               <Leaf className="h-4 w-4 text-primary-400" />
//               <span>Carbon neutral hosting</span>
//             </div>
//             <div className="mt-2 md:mt-0">
//               <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
//                 🌱 100% Renewable Energy
//               </span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;


// import React, { useEffect, useRef } from 'react';
// import { Leaf, Github, Mail, Twitter, Instagram } from 'lucide-react';

// const Footer = () => {
//   const treesContainerRef = useRef(null);
//   const currentYear = new Date().getFullYear();

//   useEffect(() => {
//     const container = treesContainerRef.current;
//     if (!container) return;

//     // Tree SVG templates
//     const tree1 = `<svg class="tree" viewBox="15 -40 20 40">
//       <path class="trunk" d="m25,5 l-1,32 a2,2 0 0,0 2,0 l-1,-32"/>
//       <path d="m25,5 a10,10 0 0 1 -2,6" class="left"/>
//       <path d="m25,8 a5,5 0 0 1 -2,3" class="left"/>
//       <path d="m25,5 a15,15 0 0 0 3,9" class="right"/>
//       <path d="m25,10 a6,6 0 0 0 2,3.5" class="right"/>
//       <path d="m25,8 a8,8 0 0 1 -4,8" class="left"/>
//       <path d="m25,10 a6,6 0 0 1 -3,6" class="left"/>
//       <path d="m25,11 a9,9 0 0 0 6,8" class="right"/>
//       <path d="m25,13 a8,8 0 0 0 5,6.5" class="right"/>
//       <path d="m25,16 a8,8 0 0 0 3,3.5" class="right"/>
//       <path d="m25,12 a9,9 0 0 1 -6,9" class="left"/>
//       <path d="m25,14 a8,8 0 0 1 -5,7.5" class="left"/>
//       <path d="m25,15 a7,7 0 0 1 -3,6.5" class="left"/>
//       <path d="m25,22 a10,10 0 0 0 8,5" class="right"/>
//       <path d="m25,23 a9,9 0 0 0 7,4.5" class="right"/>
//       <path d="m25,24 a8,8 0 0 0 4,3.5" class="right"/>
//       <path d="m25,18 a8,8 0 0 1 -6,8" class="left"/>
//       <path d="m25,22 a7,7 0 0 1 -4,4" class="left"/>
//       <path d="m25,18 a6,6 0 0 0 6,5" class="right"/>
//       <path d="m25,20 a7,7 0 0 0 3,3" class="right"/>
//       <path d="m25,23.5 a7,7 0 0 1 -8,5" class="left"/>
//       <path d="m25,25.5 a8,8 0 0 1 -6,4" class="left"/>
//       <path d="m25,27 a8,8 0 0 1 -3,2.5" class="left"/>
//       <path d="m25,27 a9,9 0 0 0 9,4" class="right"/>
//       <path d="m25,28 a9,9 0 0 0 8,4" class="right"/>
//       <path d="m25,29 a10,10 0 0 0 6,3.5" class="right"/>
//       <path d="m25,30 a7,7 0 0 0 3,2.5" class="right"/>
//       <path d="m25,29 a9,9 0 0 1 -9,4" class="left"/>
//       <path d="m25,30 a9,9 0 0 1 -8,4" class="left"/>
//       <path d="m25,31 a10,10 0 0 1 -6,3.5" class="left"/>
//       <path d="m25,32 a7,7 0 0 1 -3,2.5" class="left"/>
//     </svg>`;

//     const tree2 = `<svg class="tree" viewBox="15 -40 20 40">
//       <path class="trunk" d="m25,22 l-0.5,15 a1,1 0 0,0 1,0 l-0.5,-15"/>
//       <path d="m25,18 a10,10 0 0 1 -2,6" class="left"/>
//       <path d="m25,21 a5,5 0 0 1 -2,3" class="left"/>
//       <path d="m25,18 a15,15 0 0 0 3,9" class="right"/>
//       <path d="m25,23 a6,6 0 0 0 2,3.5" class="right"/>
//       <path d="m25,21 a8,8 0 0 1 -4,8" class="left"/>
//       <path d="m25,23 a6,6 0 0 1 -3,6" class="left"/>
//       <path d="m25,24 a9,9 0 0 0 6,8" class="right"/>
//       <path d="m25,26 a8,8 0 0 0 5,6.5" class="right"/>
//       <path d="m25,29 a8,8 0 0 0 3,3.5" class="right"/>
//       <path d="m25,25 a9,9 0 0 1 -6,9" class="left"/>
//       <path d="m25,27 a8,8 0 0 1 -5,7.5" class="left"/>
//       <path d="m25,28 a7,7 0 0 1 -3,6.5" class="left"/>
//     </svg>`;

//     // Build trees
//     const treeCount = 20;
//     for (let i = 0; i < treeCount; i++) {
//       const treeHTML = Math.random() > 0.25 ? tree1 : tree2;
//       const tempDiv = document.createElement('div');
//       tempDiv.innerHTML = treeHTML;
//       const treeSvg = tempDiv.firstChild;
      
//       // Random positioning and sizing
//       const rand = Math.random();
//       const height = (rand * 80) + 25;
//       const left = (Math.random() * 110) - 5;
//       const zIndex = Math.round(height);
      
//       // Color gradient based on depth
//       const steps = 5;
//       const scale = Math.round((height - 25) / 80 * (steps - 1));
//       const bgR = 252, bgG = 248, bgB = 233;
//       const fgR = 82, fgG = 102, fgB = 51;
//       const r = bgR + ((fgR - bgR) / steps * (scale + 1));
//       const g = bgG + ((fgG - bgG) / steps * (scale + 1));
//       const b = bgB + ((fgB - bgB) / steps * (scale + 1));
      
//       treeSvg.style.height = `${height}%`;
//       treeSvg.style.left = `${left}%`;
//       treeSvg.style.zIndex = zIndex;
//       treeSvg.style.stroke = `rgb(${r}, ${g}, ${b})`;
//       if (Math.random() > 0.5) {
//         treeSvg.style.transform = 'scaleX(-1)';
//       }
      
//       const trunk = treeSvg.querySelector('.trunk');
//       if (trunk) {
//         trunk.style.fill = `rgb(${r}, ${g}, ${b})`;
//       }
      
//       container.appendChild(treeSvg);
//     }

//     // Animate trees
//     const trees = container.querySelectorAll('.tree');
//     trees.forEach((tree, index) => {
//       setTimeout(() => {
//         animateTree(tree);
//       }, index * 100);
//     });

//     function animateTree(treeSvg) {
//       const branches = treeSvg.querySelectorAll('path:not(.trunk)');
//       const leftBranches = treeSvg.querySelectorAll('path.left');
//       const rightBranches = treeSvg.querySelectorAll('path.right');
      
//       // Initial state
//       branches.forEach(branch => {
//         branch.style.strokeDasharray = branch.getTotalLength();
//         branch.style.strokeDashoffset = branch.getTotalLength();
//       });
      
//       leftBranches.forEach(branch => {
//         branch.style.transformOrigin = 'top right';
//         branch.style.transform = 'rotate(-20deg)';
//       });
      
//       rightBranches.forEach(branch => {
//         branch.style.transformOrigin = 'top left';
//         branch.style.transform = 'rotate(20deg)';
//       });
      
//       // Grow animation
//       setTimeout(() => {
//         treeSvg.style.transition = 'all 0.75s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
//         treeSvg.setAttribute('viewBox', '15 -3 20 40');
        
//         branches.forEach((branch, i) => {
//           setTimeout(() => {
//             branch.style.transition = 'stroke-dashoffset 0.5s ease-out, transform 2s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
//             branch.style.strokeDashoffset = '0';
//             branch.style.transform = 'rotate(0deg)';
//           }, i * 30);
//         });
//       }, 100);
//     }

//     // Add hover effect to trunks
//     const trunks = container.querySelectorAll('.trunk');
//     trunks.forEach(trunk => {
//       trunk.style.cursor = 'pointer';
//       trunk.addEventListener('mouseenter', function() {
//         shakeTree(this);
//       });
//     });

//     function shakeTree(trunk) {
//       const tree = trunk.closest('.tree');
//       const leftBranches = tree.querySelectorAll('path.left');
//       const rightBranches = tree.querySelectorAll('path.right');
      
//       leftBranches.forEach((branch, i) => {
//         setTimeout(() => {
//           branch.style.transition = 'transform 0.1s ease-out';
//           branch.style.transform = 'rotate(-5deg)';
//           setTimeout(() => {
//             branch.style.transition = 'transform 2s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
//             branch.style.transform = 'rotate(0deg)';
//           }, 100);
//         }, i * 30);
//       });
      
//       rightBranches.forEach((branch, i) => {
//         setTimeout(() => {
//           branch.style.transition = 'transform 0.1s ease-out';
//           branch.style.transform = 'rotate(5deg)';
//           setTimeout(() => {
//             branch.style.transition = 'transform 2s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
//             branch.style.transform = 'rotate(0deg)';
//           }, 100);
//         }, i * 30);
//       });
//     }
//   }, []);

//   const footerLinks = {
//     product: [
//       { name: 'Features', href: '/#features' },
//       { name: 'How it Works', href: '/#how-it-works' },
//       { name: 'Pricing', href: '/#pricing' },
//       { name: 'API', href: '/api-docs' },
//     ],
//     company: [
//       { name: 'About', href: '/about' },
//       { name: 'Blog', href: '/blog' },
//       { name: 'Careers', href: '/careers' },
//       { name: 'Contact', href: '/contact' },
//     ],
//     resources: [
//       { name: 'Documentation', href: '/docs' },
//       { name: 'Help Center', href: '/help' },
//       { name: 'Community', href: '/community' },
//       { name: 'Status', href: '/status' },
//     ],
//     legal: [
//       { name: 'Privacy', href: '/privacy' },
//       { name: 'Terms', href: '/terms' },
//       { name: 'Cookies', href: '/cookies' },
//       { name: 'Licenses', href: '/licenses' },
//     ],
//   };

//   const socialLinks = [
//     { name: 'Twitter', icon: Twitter, href: 'https://twitter.com/ecosphere' },
//     { name: 'Instagram', icon: Instagram, href: 'https://instagram.com/ecosphere' },
//     { name: 'GitHub', icon: Github, href: 'https://github.com/ecosphere' },
//     { name: 'Email', icon: Mail, href: 'mailto:hello@ecosphere.app' },
//   ];

//   return (
//     <footer className="relative w-full">
//       <style>{`
//         #trees-container {
//           position: relative;
//           background: rgb(252, 248, 233);
//           overflow: hidden;
//           height: 25vh;
//           width: 100%;
//         }
        
//         .tree {
//           stroke: rgb(82, 102, 51);
//           fill: none;
//           stroke-linecap: round;
//           stroke-linejoin: round;
//           stroke-width: 1.2px;
//           pointer-events: none;
//           display: block;
//           position: absolute;
//           bottom: -5px;
//           transform-origin: center calc(100% - 5px);
//         }
        
//         .tree path {
//           pointer-events: visibleStroke;
//         }
        
//         .tree path:not(.trunk) {
//           pointer-events: none;
//         }
//       `}</style>
      
//       {/* Animated Trees Section */}
//       <div id="trees-container" ref={treesContainerRef}></div>
      
//       {/* Footer Content Section */}
//       <div className="bg-[rgb(82,102,51)] text-white">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
//             {/* Brand Section */}
//             <div className="lg:col-span-2">
//               <div className="flex items-center space-x-2 mb-4">
//                 <Leaf className="h-8 w-8 text-green-300" />
//                 <span className="text-xl font-bold">Ecosphere</span>
//               </div>
//               <p className="text-gray-200 mb-6 max-w-md">
//                 Track your carbon footprint, analyze energy consumption, and make eco-friendly decisions 
//                 with our AI-powered environmental sustainability platform.
//               </p>
//               <div className="flex space-x-4">
//                 {socialLinks.map((link) => (
//                   <a
//                     key={link.name}
//                     href={link.href}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="text-gray-300 hover:text-green-300 transition-colors duration-200"
//                     aria-label={link.name}
//                   >
//                     <link.icon className="h-5 w-5" />
//                   </a>
//                 ))}
//               </div>
//             </div>

//             {/* Product Links */}
//             <div>
//               <h3 className="text-sm font-semibold text-gray-300 tracking-wider uppercase mb-4">
//                 Product
//               </h3>
//               <ul className="space-y-2">
//                 {footerLinks.product.map((link) => (
//                   <li key={link.name}>
//                     <a
//                       href={link.href}
//                       className="text-gray-200 hover:text-green-300 transition-colors duration-200"
//                     >
//                       {link.name}
//                     </a>
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             {/* Company Links */}
//             <div>
//               <h3 className="text-sm font-semibold text-gray-300 tracking-wider uppercase mb-4">
//                 Company
//               </h3>
//               <ul className="space-y-2">
//                 {footerLinks.company.map((link) => (
//                   <li key={link.name}>
//                     <a
//                       href={link.href}
//                       className="text-gray-200 hover:text-green-300 transition-colors duration-200"
//                     >
//                       {link.name}
//                     </a>
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             {/* Resources Links */}
//             <div>
//               <h3 className="text-sm font-semibold text-gray-300 tracking-wider uppercase mb-4">
//                 Resources
//               </h3>
//               <ul className="space-y-2">
//                 {footerLinks.resources.map((link) => (
//                   <li key={link.name}>
//                     <a
//                       href={link.href}
//                       className="text-gray-200 hover:text-green-300 transition-colors duration-200"
//                     >
//                       {link.name}
//                     </a>
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             {/* Legal Links */}
//             <div>
//               <h3 className="text-sm font-semibold text-gray-300 tracking-wider uppercase mb-4">
//                 Legal
//               </h3>
//               <ul className="space-y-2">
//                 {footerLinks.legal.map((link) => (
//                   <li key={link.name}>
//                     <a
//                       href={link.href}
//                       className="text-gray-200 hover:text-green-300 transition-colors duration-200"
//                     >
//                       {link.name}
//                     </a>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </div>

//           {/* Bottom Section */}
//           <div className="mt-12 pt-8 border-t border-green-700">
//             <div className="flex flex-col md:flex-row justify-between items-center">
//               <div className="text-gray-200 text-sm">
//                 © {currentYear} Ecosphere. All rights reserved.
//               </div>
//               <div className="mt-4 md:mt-0">
//                 <p className="text-gray-200 text-sm">
//                   Made with 💚 for a sustainable future
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* Environmental Impact Badge */}
//           <div className="mt-6 pt-6 border-t border-green-700">
//             <div className="flex flex-col md:flex-row items-center justify-between">
//               <div className="flex items-center space-x-2 text-sm text-gray-200">
//                 <Leaf className="h-4 w-4 text-green-300" />
//                 <span>Carbon neutral hosting</span>
//               </div>
//               <div className="mt-2 md:mt-0">
//                 <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-200 text-green-900">
//                   🌱 100% Renewable Energy
//                 </span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;



// import React, { useEffect, useRef, useState } from "react";
// import { Leaf, Github, Mail, Twitter, Instagram } from "lucide-react";

// const Footer = () => {
//   const fixedTreesRef = useRef(null);     // container for the fixed preview trees
//   const footerTreesRef = useRef(null);    // container for the footer-preview trees (in flow)
//   const footerRef = useRef(null);
//   const sentinelRef = useRef(null);       // placed at top of footer to observe
//   const [footerInView, setFooterInView] = useState(false);
//   const currentYear = new Date().getFullYear();

//   // Utility: generate the trees inside a given container element.
//   // We keep the same generator for both containers so visuals match.
//   function generateTrees(container) {
//     if (!container) return;

//     // Clear first (safe to call multiple times)
//     container.innerHTML = "";

//     const tree1 = `<svg class="tree" viewBox="15 -40 20 40">
//       <path class="trunk" d="m25,5 l-1,32 a2,2 0 0,0 2,0 l-1,-32"/>
//       <path d="m25,5 a10,10 0 0 1 -2,6" class="left"/>
//       <path d="m25,8 a5,5 0 0 1 -2,3" class="left"/>
//       <path d="m25,5 a15,15 0 0 0 3,9" class="right"/>
//       <path d="m25,10 a6,6 0 0 0 2,3.5" class="right"/>
//       <path d="m25,8 a8,8 0 0 1 -4,8" class="left"/>
//       <path d="m25,10 a6,6 0 0 1 -3,6" class="left"/>
//       <path d="m25,11 a9,9 0 0 0 6,8" class="right"/>
//       <path d="m25,13 a8,8 0 0 0 5,6.5" class="right"/>
//       <path d="m25,16 a8,8 0 0 0 3,3.5" class="right"/>
//       <path d="m25,12 a9,9 0 0 1 -6,9" class="left"/>
//       <path d="m25,14 a8,8 0 0 1 -5,7.5" class="left"/>
//       <path d="m25,15 a7,7 0 0 1 -3,6.5" class="left"/>
//       <path d="m25,22 a10,10 0 0 0 8,5" class="right"/>
//       <path d="m25,23 a9,9 0 0 0 7,4.5" class="right"/>
//       <path d="m25,24 a8,8 0 0 0 4,3.5" class="right"/>
//       <path d="m25,18 a8,8 0 0 1 -6,8" class="left"/>
//       <path d="m25,22 a7,7 0 0 1 -4,4" class="left"/>
//       <path d="m25,18 a6,6 0 0 0 6,5" class="right"/>
//       <path d="m25,20 a7,7 0 0 0 3,3" class="right"/>
//       <path d="m25,23.5 a7,7 0 0 1 -8,5" class="left"/>
//       <path d="m25,25.5 a8,8 0 0 1 -6,4" class="left"/>
//       <path d="m25,27 a8,8 0 0 1 -3,2.5" class="left"/>
//       <path d="m25,27 a9,9 0 0 0 9,4" class="right"/>
//       <path d="m25,28 a9,9 0 0 0 8,4" class="right"/>
//       <path d="m25,29 a10,10 0 0 0 6,3.5" class="right"/>
//       <path d="m25,30 a7,7 0 0 0 3,2.5" class="right"/>
//       <path d="m25,29 a9,9 0 0 1 -9,4" class="left"/>
//       <path d="m25,30 a9,9 0 0 1 -8,4" class="left"/>
//       <path d="m25,31 a10,10 0 0 1 -6,3.5" class="left"/>
//       <path d="m25,32 a7,7 0 0 1 -3,2.5" class="left"/>
//     </svg>`;

//     const tree2 = `<svg class="tree" viewBox="15 -40 20 40">
//       <path class="trunk" d="m25,22 l-0.5,15 a1,1 0 0,0 1,0 l-0.5,-15"/>
//       <path d="m25,18 a10,10 0 0 1 -2,6" class="left"/>
//       <path d="m25,21 a5,5 0 0 1 -2,3" class="left"/>
//       <path d="m25,18 a15,15 0 0 0 3,9" class="right"/>
//       <path d="m25,23 a6,6 0 0 0 2,3.5" class="right"/>
//       <path d="m25,21 a8,8 0 0 1 -4,8" class="left"/>
//       <path d="m25,23 a6,6 0 0 1 -3,6" class="left"/>
//       <path d="m25,24 a9,9 0 0 0 6,8" class="right"/>
//       <path d="m25,26 a8,8 0 0 0 5,6.5" class="right"/>
//       <path d="m25,29 a8,8 0 0 0 3,3.5" class="right"/>
//       <path d="m25,25 a9,9 0 0 1 -6,9" class="left"/>
//       <path d="m25,27 a8,8 0 0 1 -5,7.5" class="left"/>
//       <path d="m25,28 a7,7 0 0 1 -3,6.5" class="left"/>
//     </svg>`;

//     const treeCount = 20;
//     for (let i = 0; i < treeCount; i++) {
//       const html = Math.random() > 0.25 ? tree1 : tree2;
//       const wrapper = document.createElement("div");
//       wrapper.innerHTML = html;
//       const svg = wrapper.firstChild;

//       // Random size/position
//       const rand = Math.random();
//       const height = (rand * 80) + 25;
//       const left = (Math.random() * 110) - 5;

//       // depth color gradient
//       const steps = 5;
//       const scale = Math.round((height - 25) / 80 * (steps - 1));
//       const bgR = 255, bgG = 255, bgB = 255;
//       const fgR = 82, fgG = 102, fgB = 51;
//       const r = Math.round(bgR + ((fgR - bgR) / steps * (scale + 1)));
//       const g = Math.round(bgG + ((fgG - bgG) / steps * (scale + 1)));
//       const b = Math.round(bgB + ((fgB - bgB) / steps * (scale + 1)));

//       svg.style.height = `${height}%`;
//       svg.style.left = `${left}%`;
//       svg.style.zIndex = `${Math.round(height)}`;
//       svg.style.stroke = `rgb(${r}, ${g}, ${b})`;

//       if (Math.random() > 0.5) svg.style.transform = "scaleX(-1)";

//       const trunk = svg.querySelector(".trunk");
//       if (trunk) trunk.style.fill = `rgb(${r}, ${g}, ${b})`;

//       container.appendChild(svg);
//     }

//     // animate each tree in container
//     const svgs = container.querySelectorAll(".tree");
//     svgs.forEach((treeSvg, index) => {
//       animateTreeContinuous(treeSvg, index * 100);
//     });

//     // set hover handlers for this container
//     const trunks = container.querySelectorAll(".trunk");
//     trunks.forEach(t => {
//       t.style.cursor = "pointer";
//       t.addEventListener("mouseenter", () => shakeTree(t));
//     });

//     // helper animations
//     function animateTreeContinuous(treeSvg, delay = 0) {
//       const branches = treeSvg.querySelectorAll("path:not(.trunk)");
//       const trunk = treeSvg.querySelector(".trunk");
//       const leftBranches = treeSvg.querySelectorAll("path.left");
//       const rightBranches = treeSvg.querySelectorAll("path.right");

//       setTimeout(() => {
//         trunk.style.opacity = "0";
//         branches.forEach(branch => {
//           const len = branch.getTotalLength ? branch.getTotalLength() : 0;
//           branch.style.strokeDasharray = len;
//           branch.style.strokeDashoffset = len;
//           branch.style.opacity = "0";
//         });

//         leftBranches.forEach(branch => {
//           branch.style.transformOrigin = "top right";
//           branch.style.transform = "rotate(-20deg)";
//         });
//         rightBranches.forEach(branch => {
//           branch.style.transformOrigin = "top left";
//           branch.style.transform = "rotate(20deg)";
//         });

//         setTimeout(() => {
//           trunk.style.transition = "opacity 0.8s ease-out";
//           trunk.style.opacity = "1";
//           treeSvg.style.transition = "all 0.75s cubic-bezier(0.175,0.885,0.32,1.275)";
//           treeSvg.setAttribute("viewBox", "15 -3 20 40");

//           branches.forEach((branch, i) => {
//             setTimeout(() => {
//               branch.style.transition = "stroke-dashoffset 0.5s ease-out, transform 2s cubic-bezier(0.175,0.885,0.32,1.275), opacity 0.8s ease-out";
//               branch.style.strokeDashoffset = "0";
//               branch.style.transform = "rotate(0deg)";
//               branch.style.opacity = "1";
//             }, i * 30);
//           });

//           setTimeout(() => {
//             trunk.style.transition = "opacity 1.5s ease-out";
//             trunk.style.opacity = "0";

//             branches.forEach((branch, i) => {
//               setTimeout(() => { branch.style.transition = "opacity 1.2s ease-out"; branch.style.opacity = "0"; }, i * 20);
//             });

//             setTimeout(() => {
//               treeSvg.setAttribute("viewBox", "15 -40 20 40");
//               animateTreeContinuous(treeSvg, 0);
//             }, 2000);
//           }, 2500);
//         }, 100);
//       }, delay);
//     }

//     function shakeTree(trunk) {
//       const tree = trunk.closest(".tree");
//       if (!tree) return;
//       const leftBranches = tree.querySelectorAll("path.left");
//       const rightBranches = tree.querySelectorAll("path.right");

//       leftBranches.forEach((branch, i) => {
//         setTimeout(() => {
//           const curr = branch.style.transform;
//           branch.style.transition = "transform 0.1s ease-out";
//           branch.style.transform = "rotate(-5deg)";
//           setTimeout(() => { branch.style.transition = "transform 2s cubic-bezier(0.175,0.885,0.32,1.275)"; branch.style.transform = curr; }, 100);
//         }, i * 30);
//       });

//       rightBranches.forEach((branch, i) => {
//         setTimeout(() => {
//           const curr = branch.style.transform;
//           branch.style.transition = "transform 0.1s ease-out";
//           branch.style.transform = "rotate(5deg)";
//           setTimeout(() => { branch.style.transition = "transform 2s cubic-bezier(0.175,0.885,0.32,1.275)"; branch.style.transform = curr; }, 100);
//         }, i * 30);
//       });
//     }
//   }

//   // Populate both tree containers once (only visible one will be shown)
//   useEffect(() => {
//     generateTrees(fixedTreesRef.current);
//     generateTrees(footerTreesRef.current);

//     return () => {
//       if (fixedTreesRef.current) fixedTreesRef.current.innerHTML = "";
//       if (footerTreesRef.current) footerTreesRef.current.innerHTML = "";
//     };
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []); // run once

//   // IntersectionObserver: detect when sentinel (top of footer) enters viewport.
//   useEffect(() => {
//     const sentinel = sentinelRef.current;
//     const footerEl = footerRef.current;
//     if (!sentinel || !footerEl) return;

//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           // When the sentinel is intersecting the viewport, footer is visible.
//           if (entry.isIntersecting) {
//             setFooterInView(true);
//             // remove reserved padding (footer preview inside footer will be visible)
//             footerEl.style.paddingTop = "0px";
//           } else {
//             setFooterInView(false);
//             // reserve space equal to sticky height so fixed preview doesn't overlap content
//             const fixedRect = fixedPreviewRect();
//             const h = fixedRect ? Math.round(fixedRect.height) : 0;
//             footerEl.style.paddingTop = `${h}px`;
//           }
//         });
//       },
//       {
//         root: null,
//         threshold: 0, // triggers as soon as top of footer hits viewport
//       }
//     );

//     observer.observe(sentinel);

//     // initial set: set padding based on fixed preview height if not in view
//     const initRect = fixedPreviewRect();
//     if (footerEl && initRect) {
//       footerEl.style.paddingTop = `${Math.round(initRect.height)}px`;
//     }

//     function fixedPreviewRect() {
//       return fixedTreesRef.current ? fixedTreesRef.current.parentElement.getBoundingClientRect() : null;
//     }

//     return () => {
//       observer.disconnect();
//     };
//   }, []);

//   const socialLinks = [
//     { name: "Twitter", icon: Twitter, href: "https://twitter.com/ecosphere" },
//     { name: "Instagram", icon: Instagram, href: "https://instagram.com/ecosphere" },
//     { name: "GitHub", icon: Github, href: "https://github.com/ecosphere" },
//     { name: "Email", icon: Mail, href: "mailto:hello@ecosphere.app" },
//   ];

//   return (
//     <>
//       <style>{`
//         /* tree containers */
//         .trees-container {
//           position: relative;
//           background: white;
//           overflow: hidden;
//           height: 100%;
//           width: 100%;
//         }
//         .tree {
//           stroke: rgb(82,102,51);
//           fill: none;
//           stroke-linecap: round;
//           stroke-linejoin: round;
//           stroke-width: 0.8px;
//           pointer-events: none;
//           display: block;
//           position: absolute;
//           bottom: 0; /* flush with green band */
//           transform-origin: center calc(100% - 0px);
//         }
//         .tree path { pointer-events: visibleStroke; }
//         .tree path:not(.trunk) { pointer-events: none; }
//         .tree .trunk { opacity: 0; }

//         /* fixed preview at bottom while browsing */
//         .fixed-preview {
//           position: fixed;
//           left: 0;
//           right: 0;
//           bottom: 0;
//           z-index: 60;
//           pointer-events: none; /* allow clicks through except inside inner */
//           transition: opacity 180ms ease;
//         }
//         .fixed-preview .inner { pointer-events: auto; } /* allow interactions (hover) inside strip */

//         /* footer preview (in-document) - visible only when footer in view */
//         .footer-preview {
//           position: static;
//           width: 100%;
//         }

//         .green-band {
//           height: 8px;
//           background: rgb(82,102,51);
//           width: 100%;
//         }

//         /* footer content */
//         .footer-main {
//           background: rgb(82,102,51);
//           color: white;
//         }

//         /* simple hide/show classes */
//         .hidden { display: none !important; }
//         .visible { display: block !important; }

//       `}</style>

//       {/* Fixed preview (visible while footer is not in view) */}
//       <div className={`fixed-preview ${footerInView ? "hidden" : "visible"}`}>
//         <div className="inner">
//           <div className="h-24 md:h-28 trees-strip relative bg-white">
//             <div className="trees-container" ref={fixedTreesRef}></div>
//           </div>
//           <div className="green-band" />
//         </div>
//       </div>

//       {/* FOOTER - contains a sentinel at top (observed). When sentinel intersects, we show the footer preview instead of fixed one */}
//       <footer ref={footerRef} className="relative w-full" role="contentinfo">
//         {/* sentinel used by IntersectionObserver placed at very top of footer */}
//         <div ref={sentinelRef} style={{ position: "absolute", top: 0, left: 0, width: "1px", height: "1px", pointerEvents: "none" }} />

//         {/* Footer preview (in-flow) – show only when footer is in view */}
//         <div className={`footer-preview ${footerInView ? "visible" : "hidden"}`}>
//           <div className="h-24 md:h-28 trees-strip relative bg-white">
//             <div className="trees-container" ref={footerTreesRef}></div>
//           </div>
//           <div className="green-band" />
//         </div>

//         {/* Footer content (scrolls normally). paddingTop is managed by observer to avoid overlap */}
//         <div className="footer-main">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//             <div className="flex flex-col md:flex-row items-center justify-between gap-6">
//               <div className="flex items-center space-x-2">
//                 <Leaf className="h-6 w-6 text-green-300" />
//                 <span className="text-lg font-bold">Ecosphere</span>
//               </div>

//               <div className="flex space-x-6">
//                 {socialLinks.map(link => (
//                   <a key={link.name} href={link.href} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-green-300 transition-colors duration-200" aria-label={link.name}>
//                     <link.icon className="h-5 w-5" />
//                   </a>
//                 ))}
//               </div>

//               <div className="text-gray-300 text-sm">© {currentYear} Ecosphere</div>
//             </div>

//             <div className="mt-6 pt-6 border-t border-green-700 flex items-center justify-center">
//               <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-medium bg-green-200 text-green-900">
//                 🌱 Carbon Neutral • 100% Renewable Energy
//               </span>
//             </div>
//           </div>
//         </div>
//       </footer>
//     </>
//   );
// };

// export default Footer;


// import React, { useEffect, useRef, useState } from "react";
// import { Leaf, Github, Mail, Twitter, Instagram } from "lucide-react";

// /**
//  * Updated Footer.js
//  *
//  * Behavior:
//  * - Fixed preview (trees + green band) visible while scrolling.
//  * - When footer top reaches viewportBottom - fixedPreviewHeight, the fixed preview hides
//  *   and the footer-preview (in-flow strip) is shown. This is achieved by setting
//  *   IntersectionObserver rootMargin to `-fixedPreviewHeight` so sentinel intersects
//  *   at the correct moment.
//  *
//  * This file measures the fixed preview height dynamically (so it respects your
//  * .green-band height change).
//  */

// const Footer = () => {
//   const fixedTreesRef = useRef(null);    // inner container holding trees for fixed preview
//   const footerTreesRef = useRef(null);   // inner container holding trees for footer preview
//   const footerRef = useRef(null);
//   const sentinelRef = useRef(null);

//   const observerRef = useRef(null);
//   const resizeObserverRef = useRef(null);

//   const [footerInView, setFooterInView] = useState(false);
//   const currentYear = new Date().getFullYear();

//   // ---------- tree generation function (used for both previews) ----------
//   function generateTrees(container) {
//     if (!container) return;
//     container.innerHTML = "";

//     const tree1 = `<svg class="tree" viewBox="15 -40 20 40">
//       <path class="trunk" d="m25,5 l-1,32 a2,2 0 0,0 2,0 l-1,-32"/>
//       <path d="m25,5 a10,10 0 0 1 -2,6" class="left"/>
//       <path d="m25,8 a5,5 0 0 1 -2,3" class="left"/>
//       <path d="m25,5 a15,15 0 0 0 3,9" class="right"/>
//       <path d="m25,10 a6,6 0 0 0 2,3.5" class="right"/>
//       <path d="m25,8 a8,8 0 0 1 -4,8" class="left"/>
//       <path d="m25,10 a6,6 0 0 1 -3,6" class="left"/>
//       <path d="m25,11 a9,9 0 0 0 6,8" class="right"/>
//       <path d="m25,13 a8,8 0 0 0 5,6.5" class="right"/>
//       <path d="m25,16 a8,8 0 0 0 3,3.5" class="right"/>
//       <path d="m25,12 a9,9 0 0 1 -6,9" class="left"/>
//       <path d="m25,14 a8,8 0 0 1 -5,7.5" class="left"/>
//       <path d="m25,15 a7,7 0 0 1 -3,6.5" class="left"/>
//       <path d="m25,22 a10,10 0 0 0 8,5" class="right"/>
//       <path d="m25,23 a9,9 0 0 0 7,4.5" class="right"/>
//       <path d="m25,24 a8,8 0 0 0 4,3.5" class="right"/>
//       <path d="m25,18 a8,8 0 0 1 -6,8" class="left"/>
//       <path d="m25,22 a7,7 0 0 1 -4,4" class="left"/>
//       <path d="m25,18 a6,6 0 0 0 6,5" class="right"/>
//       <path d="m25,20 a7,7 0 0 0 3,3" class="right"/>
//       <path d="m25,23.5 a7,7 0 0 1 -8,5" class="left"/>
//       <path d="m25,25.5 a8,8 0 0 1 -6,4" class="left"/>
//       <path d="m25,27 a8,8 0 0 1 -3,2.5" class="left"/>
//       <path d="m25,27 a9,9 0 0 0 9,4" class="right"/>
//       <path d="m25,28 a9,9 0 0 0 8,4" class="right"/>
//       <path d="m25,29 a10,10 0 0 0 6,3.5" class="right"/>
//       <path d="m25,30 a7,7 0 0 0 3,2.5" class="right"/>
//       <path d="m25,29 a9,9 0 0 1 -9,4" class="left"/>
//       <path d="m25,30 a9,9 0 0 1 -8,4" class="left"/>
//       <path d="m25,31 a10,10 0 0 1 -6,3.5" class="left"/>
//       <path d="m25,32 a7,7 0 0 1 -3,2.5" class="left"/>
//     </svg>`;

//     const tree2 = `<svg class="tree" viewBox="15 -40 20 40">
//       <path class="trunk" d="m25,22 l-0.5,15 a1,1 0 0,0 1,0 l-0.5,-15"/>
//       <path d="m25,18 a10,10 0 0 1 -2,6" class="left"/>
//       <path d="m25,21 a5,5 0 0 1 -2,3" class="left"/>
//       <path d="m25,18 a15,15 0 0 0 3,9" class="right"/>
//       <path d="m25,23 a6,6 0 0 0 2,3.5" class="right"/>
//       <path d="m25,21 a8,8 0 0 1 -4,8" class="left"/>
//       <path d="m25,23 a6,6 0 0 1 -3,6" class="left"/>
//       <path d="m25,24 a9,9 0 0 0 6,8" class="right"/>
//       <path d="m25,26 a8,8 0 0 0 5,6.5" class="right"/>
//       <path d="m25,29 a8,8 0 0 0 3,3.5" class="right"/>
//       <path d="m25,25 a9,9 0 0 1 -6,9" class="left"/>
//       <path d="m25,27 a8,8 0 0 1 -5,7.5" class="left"/>
//       <path d="m25,28 a7,7 0 0 1 -3,6.5" class="left"/>
//     </svg>`;

//     const treeCount = 20;
//     // populate container
//     for (let i = 0; i < treeCount; i++) {
//       const html = Math.random() > 0.25 ? tree1 : tree2;
//       const wrap = document.createElement("div");
//       wrap.innerHTML = html;
//       const svg = wrap.firstChild;

//       const rand = Math.random();
//       const height = (rand * 80) + 25;
//       const left = (Math.random() * 110) - 5;

//       const steps = 5;
//       const scale = Math.round((height - 25) / 80 * (steps - 1));
//       const bgR = 255, bgG = 255, bgB = 255;
//       const fgR = 82, fgG = 102, fgB = 51;
//       const r = Math.round(bgR + ((fgR - bgR) / steps * (scale + 1)));
//       const g = Math.round(bgG + ((fgG - bgG) / steps * (scale + 1)));
//       const b = Math.round(bgB + ((fgB - bgB) / steps * (scale + 1)));

//       svg.style.height = `${height}%`;
//       svg.style.left = `${left}%`;
//       svg.style.zIndex = Math.round(height);
//       svg.style.stroke = `rgb(${r}, ${g}, ${b})`;

//       if (Math.random() > 0.5) svg.style.transform = "scaleX(-1)";

//       const trunk = svg.querySelector(".trunk");
//       if (trunk) trunk.style.fill = `rgb(${r}, ${g}, ${b})`;

//       container.appendChild(svg);
//     }

//     // animate trees in container
//     const svgs = container.querySelectorAll(".tree");
//     svgs.forEach((treeSvg, idx) => animateTreeContinuous(treeSvg, idx * 100));

//     // attach hover handlers
//     const trunks = container.querySelectorAll(".trunk");
//     trunks.forEach(t => {
//       t.style.cursor = "pointer";
//       t.addEventListener("mouseenter", () => shakeTree(t));
//     });

//     function animateTreeContinuous(treeSvg, delay = 0) {
//       const branches = treeSvg.querySelectorAll("path:not(.trunk)");
//       const trunk = treeSvg.querySelector(".trunk");
//       const leftBranches = treeSvg.querySelectorAll("path.left");
//       const rightBranches = treeSvg.querySelectorAll("path.right");

//       setTimeout(() => {
//         trunk.style.opacity = "0";
//         branches.forEach(branch => {
//           const len = branch.getTotalLength ? branch.getTotalLength() : 0;
//           branch.style.strokeDasharray = len;
//           branch.style.strokeDashoffset = len;
//           branch.style.opacity = "0";
//         });

//         leftBranches.forEach(branch => {
//           branch.style.transformOrigin = "top right";
//           branch.style.transform = "rotate(-20deg)";
//         });
//         rightBranches.forEach(branch => {
//           branch.style.transformOrigin = "top left";
//           branch.style.transform = "rotate(20deg)";
//         });

//         setTimeout(() => {
//           trunk.style.transition = "opacity 0.8s ease-out";
//           trunk.style.opacity = "1";
//           treeSvg.style.transition = "all 0.75s cubic-bezier(0.175,0.885,0.32,1.275)";
//           treeSvg.setAttribute("viewBox", "15 -3 20 40");

//           branches.forEach((branch, i) => {
//             setTimeout(() => {
//               branch.style.transition = "stroke-dashoffset 0.5s ease-out, transform 2s cubic-bezier(0.175,0.885,0.32,1.275), opacity 0.8s ease-out";
//               branch.style.strokeDashoffset = "0";
//               branch.style.transform = "rotate(0deg)";
//               branch.style.opacity = "1";
//             }, i * 30);
//           });

//           setTimeout(() => {
//             trunk.style.transition = "opacity 1.5s ease-out";
//             trunk.style.opacity = "0";

//             branches.forEach((branch, i) => {
//               setTimeout(() => {
//                 branch.style.transition = "opacity 1.2s ease-out";
//                 branch.style.opacity = "0";
//               }, i * 20);
//             });

//             setTimeout(() => {
//               treeSvg.setAttribute("viewBox", "15 -40 20 40");
//               animateTreeContinuous(treeSvg, 0);
//             }, 2000);
//           }, 2500);
//         }, 100);
//       }, delay);
//     }

//     function shakeTree(trunk) {
//       const tree = trunk.closest(".tree");
//       if (!tree) return;
//       const leftBranches = tree.querySelectorAll("path.left");
//       const rightBranches = tree.querySelectorAll("path.right");

//       leftBranches.forEach((branch, i) => {
//         setTimeout(() => {
//           const curr = branch.style.transform;
//           branch.style.transition = "transform 0.1s ease-out";
//           branch.style.transform = "rotate(-5deg)";
//           setTimeout(() => {
//             branch.style.transition = "transform 2s cubic-bezier(0.175,0.885,0.32,1.275)";
//             branch.style.transform = curr;
//           }, 100);
//         }, i * 30);
//       });

//       rightBranches.forEach((branch, i) => {
//         setTimeout(() => {
//           const curr = branch.style.transform;
//           branch.style.transition = "transform 0.1s ease-out";
//           branch.style.transform = "rotate(5deg)";
//           setTimeout(() => {
//             branch.style.transition = "transform 2s cubic-bezier(0.175,0.885,0.32,1.275)";
//             branch.style.transform = curr;
//           }, 100);
//         }, i * 30);
//       });
//     }
//   }

//   // populate both previews once
//   useEffect(() => {
//     generateTrees(fixedTreesRef.current);
//     generateTrees(footerTreesRef.current);
//     return () => {
//       if (fixedTreesRef.current) fixedTreesRef.current.innerHTML = "";
//       if (footerTreesRef.current) footerTreesRef.current.innerHTML = "";
//     };
//   }, []);

//   // ---------- IntersectionObserver logic ----------
//   useEffect(() => {
//     const sentinel = sentinelRef.current;
//     const footerEl = footerRef.current;
//     const fixedPreviewWrapper = fixedTreesRef.current ? fixedTreesRef.current.parentElement.parentElement : null;
//     if (!sentinel || !footerEl || !fixedPreviewWrapper) return;

//     // helper: measure fixed preview wrapper height (includes trees strip + green band)
//     const measureFixedHeight = () => {
//       const rect = fixedPreviewWrapper.getBoundingClientRect();
//       return Math.round(rect.height || 0);
//     };

//     // create observer with rootMargin based on fixedHeight
//     const createObserver = () => {
//       if (observerRef.current) {
//         observerRef.current.disconnect();
//         observerRef.current = null;
//       }

//       const fixedH = measureFixedHeight();
//       // rootMargin: shift the root's bounding box *up* by fixedH so sentinel intersects earlier
//       // when footer top reaches viewportBottom - fixedH
//       const rootMargin = `0px 0px -${fixedH}px 0px`;

//       observerRef.current = new IntersectionObserver((entries) => {
//         entries.forEach(entry => {
//           if (entry.isIntersecting) {
//             // footer top has reached (viewportBottom - fixedH)
//             setFooterInView(true);
//             footerEl.style.paddingTop = "0px";
//           } else {
//             setFooterInView(false);
//             // reserve space to prevent fixed preview overlapping footer content
//             footerEl.style.paddingTop = `${fixedH}px`;
//           }
//         });
//       }, {
//         root: null,
//         threshold: 0,
//         rootMargin
//       });

//       observerRef.current.observe(sentinel);
//     };

//     createObserver();

//     // Recreate observer on resize because fixed preview height may change (green-band change etc.)
//     const resizeHandler = () => {
//       createObserver();
//     };
//     window.addEventListener("resize", resizeHandler);

//     // initial padding reservation
//     const initialH = measureFixedHeight();
//     footerEl.style.paddingTop = `${initialH}px`;

//     return () => {
//       if (observerRef.current) observerRef.current.disconnect();
//       window.removeEventListener("resize", resizeHandler);
//     };
//   }, []);

//   const socialLinks = [
//     { name: "Twitter", icon: Twitter, href: "https://twitter.com/ecosphere" },
//     { name: "Instagram", icon: Instagram, href: "https://instagram.com/ecosphere" },
//     { name: "GitHub", icon: Github, href: "https://github.com/ecosphere" },
//     { name: "Email", icon: Mail, href: "mailto:hello@ecosphere.app" },
//   ];

//   return (
//     <>
//       <style>{`
//         /* tree containers */
//         .trees-container {
//           position: relative;
//           background: white;
//           overflow: hidden;
//           height: 100%;
//           width: 100%;
//         }
//         .tree {
//           stroke: rgb(82,102,51);
//           fill: none;
//           stroke-linecap: round;
//           stroke-linejoin: round;
//           stroke-width: 0.8px;
//           pointer-events: none;
//           display: block;
//           position: absolute;
//           bottom: 0; /* flush with green band */
//           transform-origin: center calc(100% - 0px);
//         }
//         .tree path { pointer-events: visibleStroke; }
//         .tree path:not(.trunk) { pointer-events: none; }
//         .tree .trunk { opacity: 0; }

//         /* fixed preview (visible while footer not in view) */
//         .fixed-preview {
//           position: fixed;
//           left: 0;
//           right: 0;
//           bottom: 0;
//           z-index: 60;
//           pointer-events: none; /* allow clicks to pass through except inside inner */
//           transition: opacity 160ms ease;
//         }
//         .fixed-preview .inner { pointer-events: auto; }

//         /* footer preview (in-flow) */
//         .footer-preview { position: static; width: 100%; }

//         /* green band controlled by your CSS (user set to 8px) */
//         .green-band {
//           height: 8px;
//           background: rgb(82,102,51);
//           width: 100%;
//         }

//         .footer-main {
//           background: rgb(82,102,51);
//           color: white;
//         }

//         .hidden { display: none !important; }
//         .visible { display: block !important; }
//       `}</style>

//       {/* Fixed preview (shown while footer not in view) */}
//       <div className={`fixed-preview ${footerInView ? "hidden" : "visible"}`}>
//         <div className="inner">
//           <div className="h-24 md:h-28 trees-strip relative bg-white">
//             <div className="trees-container" ref={fixedTreesRef}></div>
//           </div>
//           <div className="green-band" />
//         </div>
//       </div>

//       {/* Footer (contains sentinel at top and in-flow preview) */}
//       <footer ref={footerRef} className="relative w-full" role="contentinfo">
//         {/* sentinel at the top of footer used by observer */}
//         <div ref={sentinelRef} style={{ position: "absolute", top: 0, left: 0, width: 1, height: 1, pointerEvents: "none" }} />

//         {/* in-flow footer preview (shows when footer is in view) */}
//         <div className={`footer-preview ${footerInView ? "visible" : "hidden"}`}>
//           <div className="h-24 md:h-28 trees-strip relative bg-white">
//             <div className="trees-container" ref={footerTreesRef}></div>
//           </div>
//           <div className="green-band" />
//         </div>

//         {/* footer content */}
//         <div className="footer-main">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//             <div className="flex flex-col md:flex-row items-center justify-between gap-6">
//               <div className="flex items-center space-x-2">
//                 <Leaf className="h-6 w-6 text-green-300" />
//                 <span className="text-lg font-bold">Ecosphere</span>
//               </div>

//               <div className="flex space-x-6">
//                 {socialLinks.map(link => (
//                   <a key={link.name} href={link.href} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-green-300 transition-colors duration-200" aria-label={link.name}>
//                     <link.icon className="h-5 w-5" />
//                   </a>
//                 ))}
//               </div>

//               <div className="text-gray-300 text-sm">© {currentYear} Ecosphere</div>
//             </div>

//             <div className="mt-6 pt-6 border-t border-green-700 flex items-center justify-center">
//               <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-medium bg-green-200 text-green-900">
//                 🌱 Carbon Neutral • 100% Renewable Energy
//               </span>
//             </div>
//           </div>
//         </div>
//       </footer>
//     </>
//   );
// };

// export default Footer;


// import React, { useEffect, useRef, useState } from "react";
// import { Leaf, Github, Mail, Twitter, Instagram } from "lucide-react";

// /**
//  * Footer.js — reduced fixed preview + trees size
//  * - fixed preview height lowered (h-16 md:h-20)
//  * - tree stroke reduced to 0.6px
//  * - IntersectionObserver still uses rootMargin = -fixedHeight so handoff occurs
//  *   when footer top meets bottom edge of fixed preview.
//  */

// const Footer = () => {
//   const fixedTreesRef = useRef(null);     // trees inside the fixed preview
//   const footerTreesRef = useRef(null);    // trees inside the in-flow footer preview
//   const footerRef = useRef(null);
//   const sentinelRef = useRef(null);
//   const observerRef = useRef(null);

//   const [footerInView, setFooterInView] = useState(false);
//   const currentYear = new Date().getFullYear();

//   // tree generator (used for both containers)
//   function generateTrees(container) {
//     if (!container) return;
//     container.innerHTML = "";

//     const tree1 = `<svg class="tree" viewBox="15 -40 20 40">
//       <path class="trunk" d="m25,5 l-1,32 a2,2 0 0,0 2,0 l-1,-32"/>
//       <path d="m25,5 a10,10 0 0 1 -2,6" class="left"/>
//       <path d="m25,8 a5,5 0 0 1 -2,3" class="left"/>
//       <path d="m25,5 a15,15 0 0 0 3,9" class="right"/>
//       <path d="m25,10 a6,6 0 0 0 2,3.5" class="right"/>
//       <path d="m25,8 a8,8 0 0 1 -4,8" class="left"/>
//       <path d="m25,10 a6,6 0 0 1 -3,6" class="left"/>
//       <path d="m25,11 a9,9 0 0 0 6,8" class="right"/>
//       <path d="m25,13 a8,8 0 0 0 5,6.5" class="right"/>
//       <path d="m25,16 a8,8 0 0 0 3,3.5" class="right"/>
//       <path d="m25,12 a9,9 0 0 1 -6,9" class="left"/>
//       <path d="m25,14 a8,8 0 0 1 -5,7.5" class="left"/>
//       <path d="m25,15 a7,7 0 0 1 -3,6.5" class="left"/>
//       <path d="m25,22 a10,10 0 0 0 8,5" class="right"/>
//       <path d="m25,23 a9,9 0 0 0 7,4.5" class="right"/>
//       <path d="m25,24 a8,8 0 0 0 4,3.5" class="right"/>
//       <path d="m25,18 a8,8 0 0 1 -6,8" class="left"/>
//       <path d="m25,22 a7,7 0 0 1 -4,4" class="left"/>
//       <path d="m25,18 a6,6 0 0 0 6,5" class="right"/>
//       <path d="m25,20 a7,7 0 0 0 3,3" class="right"/>
//       <path d="m25,23.5 a7,7 0 0 1 -8,5" class="left"/>
//       <path d="m25,25.5 a8,8 0 0 1 -6,4" class="left"/>
//       <path d="m25,27 a8,8 0 0 1 -3,2.5" class="left"/>
//       <path d="m25,27 a9,9 0 0 0 9,4" class="right"/>
//       <path d="m25,28 a9,9 0 0 0 8,4" class="right"/>
//       <path d="m25,29 a10,10 0 0 0 6,3.5" class="right"/>
//       <path d="m25,30 a7,7 0 0 0 3,2.5" class="right"/>
//       <path d="m25,29 a9,9 0 0 1 -9,4" class="left"/>
//       <path d="m25,30 a9,9 0 0 1 -8,4" class="left"/>
//       <path d="m25,31 a10,10 0 0 1 -6,3.5" class="left"/>
//       <path d="m25,32 a7,7 0 0 1 -3,2.5" class="left"/>
//     </svg>`;

//     const tree2 = `<svg class="tree" viewBox="15 -40 20 40">
//       <path class="trunk" d="m25,22 l-0.5,15 a1,1 0 0,0 1,0 l-0.5,-15"/>
//       <path d="m25,18 a10,10 0 0 1 -2,6" class="left"/>
//       <path d="m25,21 a5,5 0 0 1 -2,3" class="left"/>
//       <path d="m25,18 a15,15 0 0 0 3,9" class="right"/>
//       <path d="m25,23 a6,6 0 0 0 2,3.5" class="right"/>
//       <path d="m25,21 a8,8 0 0 1 -4,8" class="left"/>
//       <path d="m25,23 a6,6 0 0 1 -3,6" class="left"/>
//       <path d="m25,24 a9,9 0 0 0 6,8" class="right"/>
//       <path d="m25,26 a8,8 0 0 0 5,6.5" class="right"/>
//       <path d="m25,29 a8,8 0 0 0 3,3.5" class="right"/>
//       <path d="m25,25 a9,9 0 0 1 -6,9" class="left"/>
//       <path d="m25,27 a8,8 0 0 1 -5,7.5" class="left"/>
//       <path d="m25,28 a7,7 0 0 1 -3,6.5" class="left"/>
//     </svg>`;

//     const treeCount = 18; // slightly fewer to reduce visual crowding
//     for (let i = 0; i < treeCount; i++) {
//       const html = Math.random() > 0.25 ? tree1 : tree2;
//       const wrap = document.createElement("div");
//       wrap.innerHTML = html;
//       const svg = wrap.firstChild;

//       const rand = Math.random();
//       const height = (rand * 60) + 20; // slightly smaller height percentages
//       const left = (Math.random() * 110) - 5;

//       // depth color gradient (same logic)
//       const steps = 5;
//       const scale = Math.round((height - 20) / 60 * (steps - 1));
//       const bgR = 255, bgG = 255, bgB = 255;
//       const fgR = 82, fgG = 102, fgB = 51;
//       const r = Math.round(bgR + ((fgR - bgR) / steps * (scale + 1)));
//       const g = Math.round(bgG + ((fgG - bgG) / steps * (scale + 1)));
//       const b = Math.round(bgB + ((fgB - bgB) / steps * (scale + 1)));

//       svg.style.height = `${height}%`;
//       svg.style.left = `${left}%`;
//       svg.style.zIndex = Math.round(height);
//       svg.style.stroke = `rgb(${r}, ${g}, ${b})`;

//       if (Math.random() > 0.5) svg.style.transform = "scaleX(-1)";

//       const trunk = svg.querySelector(".trunk");
//       if (trunk) trunk.style.fill = `rgb(${r}, ${g}, ${b})`;

//       container.appendChild(svg);
//     }

//     // animate trees within container, attach hover handlers
//     const svgs = container.querySelectorAll(".tree");
//     svgs.forEach((treeSvg, idx) => animateTreeContinuous(treeSvg, idx * 90));

//     const trunks = container.querySelectorAll(".trunk");
//     trunks.forEach(t => {
//       t.style.cursor = "pointer";
//       t.addEventListener("mouseenter", () => shakeTree(t));
//     });

//     // animation helpers (unchanged behavior)
//     function animateTreeContinuous(treeSvg, delay = 0) {
//       const branches = treeSvg.querySelectorAll("path:not(.trunk)");
//       const trunk = treeSvg.querySelector(".trunk");
//       const leftBranches = treeSvg.querySelectorAll("path.left");
//       const rightBranches = treeSvg.querySelectorAll("path.right");

//       setTimeout(() => {
//         trunk.style.opacity = "0";
//         branches.forEach(branch => {
//           const len = branch.getTotalLength ? branch.getTotalLength() : 0;
//           branch.style.strokeDasharray = len;
//           branch.style.strokeDashoffset = len;
//           branch.style.opacity = "0";
//         });

//         leftBranches.forEach(branch => {
//           branch.style.transformOrigin = "top right";
//           branch.style.transform = "rotate(-18deg)";
//         });
//         rightBranches.forEach(branch => {
//           branch.style.transformOrigin = "top left";
//           branch.style.transform = "rotate(18deg)";
//         });

//         setTimeout(() => {
//           trunk.style.transition = "opacity 0.65s ease-out";
//           trunk.style.opacity = "1";

//           treeSvg.style.transition = "all 0.65s cubic-bezier(0.175,0.885,0.32,1.275)";
//           treeSvg.setAttribute("viewBox", "15 -3 20 40");

//           branches.forEach((branch, i) => {
//             setTimeout(() => {
//               branch.style.transition = "stroke-dashoffset 0.45s ease-out, transform 1.8s cubic-bezier(0.175,0.885,0.32,1.275), opacity 0.7s ease-out";
//               branch.style.strokeDashoffset = "0";
//               branch.style.transform = "rotate(0deg)";
//               branch.style.opacity = "1";
//             }, i * 25);
//           });

//           setTimeout(() => {
//             trunk.style.transition = "opacity 1.2s ease-out";
//             trunk.style.opacity = "0";

//             branches.forEach((branch, i) => {
//               setTimeout(() => {
//                 branch.style.transition = "opacity 1.0s ease-out";
//                 branch.style.opacity = "0";
//               }, i * 18);
//             });

//             setTimeout(() => {
//               treeSvg.setAttribute("viewBox", "15 -40 20 40");
//               animateTreeContinuous(treeSvg, 0);
//             }, 1600);
//           }, 2000);
//         }, 80);
//       }, delay);
//     }

//     function shakeTree(trunk) {
//       const tree = trunk.closest(".tree");
//       if (!tree) return;
//       const leftBranches = tree.querySelectorAll("path.left");
//       const rightBranches = tree.querySelectorAll("path.right");

//       leftBranches.forEach((branch, i) => {
//         setTimeout(() => {
//           const curr = branch.style.transform;
//           branch.style.transition = "transform 0.08s ease-out";
//           branch.style.transform = "rotate(-4deg)";
//           setTimeout(() => {
//             branch.style.transition = "transform 1.6s cubic-bezier(0.175,0.885,0.32,1.275)";
//             branch.style.transform = curr;
//           }, 90);
//         }, i * 22);
//       });

//       rightBranches.forEach((branch, i) => {
//         setTimeout(() => {
//           const curr = branch.style.transform;
//           branch.style.transition = "transform 0.08s ease-out";
//           branch.style.transform = "rotate(4deg)";
//           setTimeout(() => {
//             branch.style.transition = "transform 1.6s cubic-bezier(0.175,0.885,0.32,1.275)";
//             branch.style.transform = curr;
//           }, 90);
//         }, i * 22);
//       });
//     }
//   }

//   // populate both previews once
//   useEffect(() => {
//     generateTrees(fixedTreesRef.current);
//     generateTrees(footerTreesRef.current);
//     return () => {
//       if (fixedTreesRef.current) fixedTreesRef.current.innerHTML = "";
//       if (footerTreesRef.current) footerTreesRef.current.innerHTML = "";
//     };
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   // IntersectionObserver: wait until footer top reaches bottom of fixed preview
//   useEffect(() => {
//     const sentinel = sentinelRef.current;
//     const footerEl = footerRef.current;
//     if (!sentinel || !footerEl) return;

//     const fixedPreviewWrapper = fixedTreesRef.current ? fixedTreesRef.current.parentElement.parentElement : null;
//     if (!fixedPreviewWrapper) return;

//     const measureFixedHeight = () => {
//       const rect = fixedPreviewWrapper.getBoundingClientRect();
//       return Math.round(rect.height || 0);
//     };

//     const createObserver = () => {
//       if (observerRef.current) {
//         observerRef.current.disconnect();
//         observerRef.current = null;
//       }

//       const fixedH = measureFixedHeight();
//       const rootMargin = `0px 0px -${fixedH}px 0px`;

//       observerRef.current = new IntersectionObserver(entries => {
//         entries.forEach(entry => {
//           if (entry.isIntersecting) {
//             setFooterInView(true);
//             footerEl.style.paddingTop = "0px";
//           } else {
//             setFooterInView(false);
//             footerEl.style.paddingTop = `${fixedH}px`;
//           }
//         });
//       }, { root: null, threshold: 0, rootMargin });

//       observerRef.current.observe(sentinel);
//     };

//     createObserver();

//     const onResize = () => {
//       createObserver();
//     };
//     window.addEventListener("resize", onResize);

//     // initial reservation
//     footerEl.style.paddingTop = `${measureFixedHeight()}px`;

//     return () => {
//       if (observerRef.current) observerRef.current.disconnect();
//       window.removeEventListener("resize", onResize);
//     };
//   }, []);

//   const socialLinks = [
//     { name: "Twitter", icon: Twitter, href: "https://twitter.com/ecosphere" },
//     { name: "Instagram", icon: Instagram, href: "https://instagram.com/ecosphere" },
//     { name: "GitHub", icon: Github, href: "https://github.com/ecosphere" },
//     { name: "Email", icon: Mail, href: "mailto:hello@ecosphere.app" },
//   ];

//   return (
//     <>
//       <style>{`
//         /* tree containers */
//         .trees-container {
//           position: relative;
//           background: white;
//           overflow: hidden;
//           height: 100%;
//           width: 100%;
//         }

//         .tree {
//           stroke: rgb(82,102,51);
//           fill: none;
//           stroke-linecap: round;
//           stroke-linejoin: round;
//           stroke-width: 0.6px; /* reduced from 0.8 */
//           pointer-events: none;
//           display: block;
//           position: absolute;
//           bottom: 0; /* flush with green band */
//           transform-origin: center calc(100% - 0px);
//         }

//         .tree path { pointer-events: visibleStroke; }
//         .tree path:not(.trunk) { pointer-events: none; }
//         .tree .trunk { opacity: 0; }

//         /* fixed preview (visible while footer not in view) */
//         .fixed-preview {
//           position: fixed;
//           left: 0;
//           right: 0;
//           bottom: 0;
//           z-index: 60;
//           pointer-events: none;
//           transition: opacity 160ms ease;
//         }
//         .fixed-preview .inner { pointer-events: auto; }

//         /* footer preview (in-flow) */
//         .footer-preview { position: static; width: 100%; }

//         /* green band: use your chosen height (8px) */
//         .green-band {
//           height: 8px;
//           background: rgb(82,102,51);
//           width: 100%;
//         }

//         .footer-main { background: rgb(82,102,51); color: white; }

//         .hidden { display: none !important; }
//         .visible { display: block !important; }
//       `}</style>

//       {/* Fixed preview — smaller height classes */}
//       <div className={`fixed-preview ${footerInView ? "hidden" : "visible"}`}>
//         <div className="inner">
//           <div className="h-16 md:h-20 trees-strip relative bg-white"> {/* reduced heights */}
//             <div className="trees-container" ref={fixedTreesRef}></div>
//           </div>
//           <div className="green-band" />
//         </div>
//       </div>

//       {/* footer — contains sentinel and in-flow preview (also reduced) */}
//       <footer ref={footerRef} className="relative w-full" role="contentinfo">
//         <div ref={sentinelRef} style={{ position: "absolute", top: 0, left: 0, width: 1, height: 1, pointerEvents: "none" }} />

//         <div className={`footer-preview ${footerInView ? "visible" : "hidden"}`}>
//           <div className="h-16 md:h-20 trees-strip relative bg-white">
//             <div className="trees-container" ref={footerTreesRef}></div>
//           </div>
//           <div className="green-band" />
//         </div>

//         <div className="footer-main">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//             <div className="flex flex-col md:flex-row items-center justify-between gap-6">
//               <div className="flex items-center space-x-2">
//                 <Leaf className="h-6 w-6 text-green-300" />
//                 <span className="text-lg font-bold">Ecosphere</span>
//               </div>

//               <div className="flex space-x-6">
//                 {socialLinks.map(link => (
//                   <a key={link.name} href={link.href} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-green-300 transition-colors duration-200" aria-label={link.name}>
//                     <link.icon className="h-5 w-5" />
//                   </a>
//                 ))}
//               </div>

//               <div className="text-gray-300 text-sm">© {currentYear} Ecosphere</div>
//             </div>

//             <div className="mt-6 pt-6 border-t border-green-700 flex items-center justify-center">
//               <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-medium bg-green-200 text-green-900">
//                 🌱 Carbon Neutral • 100% Renewable Energy
//               </span>
//             </div>
//           </div>
//         </div>
//       </footer>
//     </>
//   );
// };

// export default Footer;


import React, { useEffect, useRef } from "react";
import { Leaf, Github, Mail, Twitter, Instagram } from "lucide-react";

const Footer = () => {
  const footerTreesRef = useRef(null);
  const currentYear = new Date().getFullYear();

  function generateTrees(container) {
    if (!container) return;
    container.innerHTML = "";

    const tree1 = `<svg class="tree" viewBox="15 -40 20 40">
      <path class="trunk" d="m25,5 l-1,32 a2,2 0 0,0 2,0 l-1,-32"/>
      <path d="m25,5 a10,10 0 0 1 -2,6" class="left"/>
      <path d="m25,8 a5,5 0 0 1 -2,3" class="left"/>
      <path d="m25,5 a15,15 0 0 0 3,9" class="right"/>
      <path d="m25,10 a6,6 0 0 0 2,3.5" class="right"/>
      <path d="m25,8 a8,8 0 0 1 -4,8" class="left"/>
      <path d="m25,10 a6,6 0 0 1 -3,6" class="left"/>
      <path d="m25,11 a9,9 0 0 0 6,8" class="right"/>
      <path d="m25,13 a8,8 0 0 0 5,6.5" class="right"/>
      <path d="m25,16 a8,8 0 0 0 3,3.5" class="right"/>
      <path d="m25,12 a9,9 0 0 1 -6,9" class="left"/>
      <path d="m25,14 a8,8 0 0 1 -5,7.5" class="left"/>
      <path d="m25,15 a7,7 0 0 1 -3,6.5" class="left"/>
      <path d="m25,22 a10,10 0 0 0 8,5" class="right"/>
      <path d="m25,23 a9,9 0 0 0 7,4.5" class="right"/>
      <path d="m25,24 a8,8 0 0 0 4,3.5" class="right"/>
      <path d="m25,18 a8,8 0 0 1 -6,8" class="left"/>
      <path d="m25,22 a7,7 0 0 1 -4,4" class="left"/>
      <path d="m25,18 a6,6 0 0 0 6,5" class="right"/>
      <path d="m25,20 a7,7 0 0 0 3,3" class="right"/>
      <path d="m25,23.5 a7,7 0 0 1 -8,5" class="left"/>
      <path d="m25,25.5 a8,8 0 0 1 -6,4" class="left"/>
      <path d="m25,27 a8,8 0 0 1 -3,2.5" class="left"/>
      <path d="m25,27 a9,9 0 0 0 9,4" class="right"/>
      <path d="m25,28 a9,9 0 0 0 8,4" class="right"/>
      <path d="m25,29 a10,10 0 0 0 6,3.5" class="right"/>
      <path d="m25,30 a7,7 0 0 0 3,2.5" class="right"/>
      <path d="m25,29 a9,9 0 0 1 -9,4" class="left"/>
      <path d="m25,30 a9,9 0 0 1 -8,4" class="left"/>
      <path d="m25,31 a10,10 0 0 1 -6,3.5" class="left"/>
      <path d="m25,32 a7,7 0 0 1 -3,2.5" class="left"/>
    </svg>`;

    const tree2 = `<svg class="tree" viewBox="15 -40 20 40">
      <path class="trunk" d="m25,22 l-0.5,15 a1,1 0 0,0 1,0 l-0.5,-15"/>
      <path d="m25,18 a10,10 0 0 1 -2,6" class="left"/>
      <path d="m25,21 a5,5 0 0 1 -2,3" class="left"/>
      <path d="m25,18 a15,15 0 0 0 3,9" class="right"/>
      <path d="m25,23 a6,6 0 0 0 2,3.5" class="right"/>
      <path d="m25,21 a8,8 0 0 1 -4,8" class="left"/>
      <path d="m25,23 a6,6 0 0 1 -3,6" class="left"/>
      <path d="m25,24 a9,9 0 0 0 6,8" class="right"/>
      <path d="m25,26 a8,8 0 0 0 5,6.5" class="right"/>
      <path d="m25,29 a8,8 0 0 0 3,3.5" class="right"/>
      <path d="m25,25 a9,9 0 0 1 -6,9" class="left"/>
      <path d="m25,27 a8,8 0 0 1 -5,7.5" class="left"/>
      <path d="m25,28 a7,7 0 0 1 -3,6.5" class="left"/>
    </svg>`;

    const treeCount = 18;
    for (let i = 0; i < treeCount; i++) {
      const html = Math.random() > 0.25 ? tree1 : tree2;
      const wrap = document.createElement("div");
      wrap.innerHTML = html;
      const svg = wrap.firstChild;

      const rand = Math.random();
      const height = (rand * 60) + 20;
      const left = (Math.random() * 110) - 5;

      const steps = 5;
      const scale = Math.round((height - 20) / 60 * (steps - 1));
      const bgR = 255, bgG = 255, bgB = 255;
      const fgR = 82, fgG = 102, fgB = 51;
      const r = Math.round(bgR + ((fgR - bgR) / steps * (scale + 1)));
      const g = Math.round(bgG + ((fgG - bgG) / steps * (scale + 1)));
      const b = Math.round(bgB + ((fgB - bgB) / steps * (scale + 1)));

      svg.style.height = `${height}%`;
      svg.style.left = `${left}%`;
      svg.style.zIndex = Math.round(height);
      svg.style.stroke = `rgb(${r}, ${g}, ${b})`;

      if (Math.random() > 0.5) svg.style.transform = "scaleX(-1)";

      const trunk = svg.querySelector(".trunk");
      if (trunk) trunk.style.fill = `rgb(${r}, ${g}, ${b})`;

      container.appendChild(svg);
    }

    const svgs = container.querySelectorAll(".tree");
    svgs.forEach((treeSvg, idx) => animateTreeContinuous(treeSvg, idx * 90));

    const trunks = container.querySelectorAll(".trunk");
    trunks.forEach(t => {
      t.style.cursor = "pointer";
      t.addEventListener("mouseenter", () => shakeTree(t));
    });

    function animateTreeContinuous(treeSvg, delay = 0) {
      const branches = treeSvg.querySelectorAll("path:not(.trunk)");
      const trunk = treeSvg.querySelector(".trunk");
      const leftBranches = treeSvg.querySelectorAll("path.left");
      const rightBranches = treeSvg.querySelectorAll("path.right");

      setTimeout(() => {
        trunk.style.opacity = "0";
        branches.forEach(branch => {
          const len = branch.getTotalLength ? branch.getTotalLength() : 0;
          branch.style.strokeDasharray = len;
          branch.style.strokeDashoffset = len;
          branch.style.opacity = "0";
        });

        leftBranches.forEach(branch => {
          branch.style.transformOrigin = "top right";
          branch.style.transform = "rotate(-18deg)";
        });
        rightBranches.forEach(branch => {
          branch.style.transformOrigin = "top left";
          branch.style.transform = "rotate(18deg)";
        });

        setTimeout(() => {
          trunk.style.transition = "opacity 0.65s ease-out";
          trunk.style.opacity = "1";

          treeSvg.style.transition = "all 0.65s cubic-bezier(0.175,0.885,0.32,1.275)";
          treeSvg.setAttribute("viewBox", "15 -3 20 40");

          branches.forEach((branch, i) => {
            setTimeout(() => {
              branch.style.transition = "stroke-dashoffset 0.45s ease-out, transform 1.8s cubic-bezier(0.175,0.885,0.32,1.275), opacity 0.7s ease-out";
              branch.style.strokeDashoffset = "0";
              branch.style.transform = "rotate(0deg)";
              branch.style.opacity = "1";
            }, i * 25);
          });

          setTimeout(() => {
            trunk.style.transition = "opacity 1.2s ease-out";
            trunk.style.opacity = "0";

            branches.forEach((branch, i) => {
              setTimeout(() => {
                branch.style.transition = "opacity 1.0s ease-out";
                branch.style.opacity = "0";
              }, i * 18);
            });

            setTimeout(() => {
              treeSvg.setAttribute("viewBox", "15 -40 20 40");
              animateTreeContinuous(treeSvg, 0);
            }, 1600);
          }, 2000);
        }, 80);
      }, delay);
    }

    function shakeTree(trunk) {
      const tree = trunk.closest(".tree");
      if (!tree) return;
      const leftBranches = tree.querySelectorAll("path.left");
      const rightBranches = tree.querySelectorAll("path.right");

      leftBranches.forEach((branch, i) => {
        setTimeout(() => {
          const curr = branch.style.transform;
          branch.style.transition = "transform 0.08s ease-out";
          branch.style.transform = "rotate(-4deg)";
          setTimeout(() => {
            branch.style.transition = "transform 1.6s cubic-bezier(0.175,0.885,0.32,1.275)";
            branch.style.transform = curr;
          }, 90);
        }, i * 22);
      });

      rightBranches.forEach((branch, i) => {
        setTimeout(() => {
          const curr = branch.style.transform;
          branch.style.transition = "transform 0.08s ease-out";
          branch.style.transform = "rotate(4deg)";
          setTimeout(() => {
            branch.style.transition = "transform 1.6s cubic-bezier(0.175,0.885,0.32,1.275)";
            branch.style.transform = curr;
          }, 90);
        }, i * 22);
      });
    }
  }

  useEffect(() => {
    generateTrees(footerTreesRef.current);
    return () => {
      if (footerTreesRef.current) footerTreesRef.current.innerHTML = "";
    };
  }, []);

  const socialLinks = [
    { name: "Twitter", icon: Twitter, href: "https://twitter.com/ecosphere" },
    { name: "Instagram", icon: Instagram, href: "https://instagram.com/ecosphere" },
    { name: "GitHub", icon: Github, href: "https://github.com/ecosphere" },
    { name: "Email", icon: Mail, href: "mailto:hello@ecosphere.app" },
  ];

  return (
    <>
      <style>{`
        .trees-container {
          position: relative;
          background: white;
          overflow: hidden;
          height: 100%;
          width: 100%;
        }

        .tree {
          stroke: rgb(82,102,51);
          fill: none;
          stroke-linecap: round;
          stroke-linejoin: round;
          stroke-width: 0.6px;
          pointer-events: none;
          display: block;
          position: absolute;
          bottom: 0;
          transform-origin: center calc(100% - 0px);
        }

        .tree path { pointer-events: visibleStroke; }
        .tree path:not(.trunk) { pointer-events: none; }
        .tree .trunk { opacity: 0; }

        .green-band {
          height: 8px;
          background: rgb(82,102,51);
          width: 100%;
        }

        .footer-main { 
          background: rgb(82,102,51); 
          color: white; 
        }

        .trees-strip {
          height: 64px;
        }

        @media (min-width: 768px) {
          .trees-strip {
            height: 80px;
          }
        }
      `}</style>

      <footer className="relative w-full" role="contentinfo">
        <div className="trees-strip relative bg-white">
          <div className="trees-container" ref={footerTreesRef}></div>
        </div>
        <div className="green-band" />

        <div className="footer-main">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center space-x-2">
                <Leaf className="h-6 w-6 text-green-300" />
                <span className="text-lg font-bold">Ecosphere</span>
              </div>

              <div className="flex space-x-6">
                {socialLinks.map(link => (
                  <a 
                    key={link.name} 
                    href={link.href} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-gray-300 hover:text-green-300 transition-colors duration-200" 
                    aria-label={link.name}
                  >
                    <link.icon className="h-5 w-5" />
                  </a>
                ))}
              </div>

              <div className="text-gray-300 text-sm">
                © {currentYear} Ecosphere
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-green-700 flex items-center justify-center">
              <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-medium bg-green-200 text-green-900">
                🌱 Carbon Neutral • 100% Renewable Energy
              </span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;