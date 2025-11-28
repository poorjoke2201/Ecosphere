// import React from 'react';
// import { Link } from 'react-router-dom';
// import { 
//   Leaf, 
//   BarChart3, 
//   Camera, 
//   Zap, 
//   Users, 
//   TrendingUp,
//   ArrowRight,
//   CheckCircle,
//   Star
// } from 'lucide-react';

// const Landing = () => {
//   const features = [
//     {
//       icon: BarChart3,
//       title: "Carbon Footprint Tracking",
//       description: "Monitor your environmental impact with detailed analytics and personalized insights. Track emissions from energy, transport, diet, and lifestyle.",
//       color: "text-primary-500",
//       bgColor: "bg-primary-50"
//     },
//     {
//       icon: Camera,
//       title: "AI Waste Classification",
//       description: "Use advanced AI to classify waste items instantly. Get proper disposal instructions and earn eco-points for responsible waste management.",
//       color: "text-secondary-500",
//       bgColor: "bg-secondary-50"
//     },
//     {
//       icon: Zap,
//       title: "Energy Consumption Analysis",
//       description: "Upload electricity bills and get detailed breakdowns. Identify high-consumption appliances and receive energy-saving recommendations.",
//       color: "text-accent-500",
//       bgColor: "bg-accent-50"
//     }
//   ];

//   const stats = [
//     { number: "10,000+", label: "Active Users" },
//     { number: "50,000+", label: "Waste Items Classified" },
//     { number: "2,500 tons", label: "CO2 Tracked" },
//     { number: "95%", label: "Accuracy Rate" }
//   ];

//   const testimonials = [
//     {
//       name: "Sarah Johnson",
//       role: "Environmental Scientist",
//       content: "Ecosphere helped me understand my carbon footprint better than any other app. The AI waste classification is incredibly accurate!",
//       rating: 5
//     },
//     {
//       name: "Mike Chen",
//       role: "Sustainability Manager",
//       content: "The energy analysis feature is fantastic. I discovered my AC was consuming way more power than expected and made changes that saved money and emissions.",
//       rating: 5
//     },
//     {
//       name: "Emily Rodriguez",
//       role: "College Student",
//       content: "As a student, I love how easy it is to track my environmental impact. The gamification with eco-points makes sustainability fun!",
//       rating: 5
//     }
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50">
//       {/* Hero Section */}
//       <section className="relative overflow-hidden">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
//           <div className="text-center">
//             <div className="flex justify-center items-center space-x-2 mb-6">
//               <Leaf className="h-12 w-12 text-primary-500" />
//               <h1 className="text-5xl lg:text-7xl font-bold text-gray-900">
//                 Ecosphere
//               </h1>
//             </div>
            
//             <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">
//               Track Your Carbon Footprint with
//               <span className="text-primary-500"> AI-Powered Insights</span>
//             </h2>
            
//             <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
//               Join thousands of users making eco-friendly decisions. Monitor your environmental impact, 
//               classify waste with AI, and get personalized recommendations to reduce your carbon footprint.
//             </p>
            
//             <div className="flex flex-col sm:flex-row gap-4 justify-center">
//               <Link
//                 to="/signup"
//                 className="inline-flex items-center px-8 py-4 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-lg transition-colors duration-200 shadow-lg hover:shadow-xl"
//               >
//                 Get Started Free
//                 <ArrowRight className="ml-2 h-5 w-5" />
//               </Link>
              
//               <Link
//                 to="/login"
//                 className="inline-flex items-center px-8 py-4 bg-white hover:bg-gray-50 text-primary-600 font-semibold rounded-lg border-2 border-primary-300 transition-colors duration-200"
//               >
//                 Sign In
//               </Link>
//             </div>
//           </div>
//         </div>
        
//         {/* Decorative elements */}
//         <div className="absolute top-0 left-0 w-64 h-64 bg-primary-200 rounded-full filter blur-3xl opacity-30 animate-pulse"></div>
//         <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary-200 rounded-full filter blur-3xl opacity-30 animate-pulse"></div>
//       </section>

//       {/* Stats Section */}
//       <section className="py-16 bg-white">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
//             {stats.map((stat, index) => (
//               <div key={index} className="text-center">
//                 <div className="text-3xl lg:text-4xl font-bold text-primary-500 mb-2">
//                   {stat.number}
//                 </div>
//                 <div className="text-gray-600">{stat.label}</div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Features Section */}
//       <section className="py-20 lg:py-32">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-16">
//             <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
//               Everything You Need to Go Green
//             </h2>
//             <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//               Our comprehensive platform provides all the tools you need to understand, track, 
//               and reduce your environmental impact.
//             </p>
//           </div>
          
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             {features.map((feature, index) => (
//               <div key={index} className="card hover:scale-105 transition-transform duration-300">
//                 <div className={`${feature.bgColor} w-16 h-16 rounded-2xl flex items-center justify-center mb-6`}>
//                   <feature.icon className={`h-8 w-8 ${feature.color}`} />
//                 </div>
//                 <h3 className="text-2xl font-bold text-gray-900 mb-4">
//                   {feature.title}
//                 </h3>
//                 <p className="text-gray-600 leading-relaxed">
//                   {feature.description}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Testimonials Section */}
//       <section className="py-20 lg:py-32 bg-gray-50">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-16">
//             <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
//               Loved by Environmentalists Worldwide
//             </h2>
//             <p className="text-xl text-gray-600">
//               See what our users are saying about their sustainability journey
//             </p>
//           </div>
          
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             {testimonials.map((testimonial, index) => (
//               <div key={index} className="card">
//                 <div className="flex mb-4">
//                   {[...Array(testimonial.rating)].map((_, i) => (
//                     <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
//                   ))}
//                 </div>
//                 <p className="text-gray-600 mb-6 italic">
//                   "{testimonial.content}"
//                 </p>
//                 <div className="flex items-center">
//                   <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
//                     <span className="text-primary-600 font-semibold">
//                       {testimonial.name.charAt(0)}
//                     </span>
//                   </div>
//                   <div className="ml-4">
//                     <div className="font-semibold text-gray-900">{testimonial.name}</div>
//                     <div className="text-sm text-gray-500">{testimonial.role}</div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="py-20 lg:py-32 bg-primary-500">
//         <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//           <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
//             Ready to Make a Difference?
//           </h2>
//           <p className="text-xl text-primary-100 mb-8">
//             Join thousands of users who are already reducing their carbon footprint. 
//             Start your sustainability journey today!
//           </p>
//           <div className="flex flex-col sm:flex-row gap-4 justify-center">
//             <Link
//               to="/signup"
//               className="inline-flex items-center px-8 py-4 bg-white text-primary-500 font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-200 shadow-lg"
//             >
//               Start Free Trial
//               <ArrowRight className="ml-2 h-5 w-5" />
//             </Link>
//             <Link
//               to="/login"
//               className="inline-flex items-center px-8 py-4 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors duration-200 border-2 border-primary-400"
//             >
//               Sign In
//             </Link>
//           </div>
          
//           <div className="mt-8 flex items-center justify-center space-x-6 text-primary-100">
//             <div className="flex items-center">
//               <CheckCircle className="h-5 w-5 mr-2" />
//               <span>Free forever plan</span>
//             </div>
//             <div className="flex items-center">
//               <CheckCircle className="h-5 w-5 mr-2" />
//               <span>No credit card required</span>
//             </div>
//             <div className="flex items-center">
//               <CheckCircle className="h-5 w-5 mr-2" />
//               <span>Cancel anytime</span>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="bg-gray-900 text-white py-12">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
//             <div className="col-span-1 md:col-span-2">
//               <div className="flex items-center space-x-2 mb-4">
//                 <Leaf className="h-8 w-8 text-primary-400" />
//                 <span className="text-2xl font-bold">Ecosphere</span>
//               </div>
//               <p className="text-gray-300 mb-6 max-w-md">
//                 Empowering individuals to track their carbon footprint and make eco-friendly decisions 
//                 through AI-powered insights and personalized recommendations.
//               </p>
//               <div className="flex items-center space-x-4 text-sm text-gray-400">
//                 <div className="flex items-center">
//                   <Users className="h-4 w-4 mr-1" />
//                   <span>10,000+ Users</span>
//                 </div>
//                 <div className="flex items-center">
//                   <TrendingUp className="h-4 w-4 mr-1" />
//                   <span>95% Accuracy</span>
//                 </div>
//               </div>
//             </div>
            
//             <div>
//               <h3 className="text-lg font-semibold mb-4">Product</h3>
//               <ul className="space-y-2 text-gray-300">
//                 <li><Link to="/features" className="hover:text-primary-400">Features</Link></li>
//                 <li><Link to="/pricing" className="hover:text-primary-400">Pricing</Link></li>
//                 <li><Link to="/api" className="hover:text-primary-400">API</Link></li>
//                 <li><Link to="/mobile" className="hover:text-primary-400">Mobile App</Link></li>
//               </ul>
//             </div>
            
//             <div>
//               <h3 className="text-lg font-semibold mb-4">Support</h3>
//               <ul className="space-y-2 text-gray-300">
//                 <li><Link to="/help" className="hover:text-primary-400">Help Center</Link></li>
//                 <li><Link to="/contact" className="hover:text-primary-400">Contact Us</Link></li>
//                 <li><Link to="/privacy" className="hover:text-primary-400">Privacy Policy</Link></li>
//                 <li><Link to="/terms" className="hover:text-primary-400">Terms of Service</Link></li>
//               </ul>
//             </div>
//           </div>
          
//           <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
//             <p>&copy; {new Date().getFullYear()} Ecosphere. All rights reserved.</p>
//             <p className="mt-2">Made with 💚 for a sustainable future</p>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default Landing;

// import React, { useState, useEffect, useRef } from 'react';
// import { 
//   Leaf, 
//   BarChart3, 
//   Camera, 
//   Zap, 
//   Users, 
//   TrendingUp,
//   ArrowRight,
//   CheckCircle,
//   Star,
//   MapPin,
//   Recycle,
//   Award,
//   Shield,
//   ChevronDown,
//   Menu,
//   X
// } from 'lucide-react';

// // Interactive Globe Component
// const InteractiveGlobe = () => {
//   const canvasRef = useRef(null);
//   const [selectedMarker, setSelectedMarker] = useState(null);
  
//   const locations = [
//     { name: 'San Francisco', lat: 37.7749, long: -122.4194, users: 2340, co2: '5.2 tons' },
//     { name: 'New York', lat: 40.7128, long: -74.0060, users: 3890, co2: '8.1 tons' },
//     { name: 'London', lat: 51.5074, long: -0.1278, users: 1560, co2: '3.8 tons' },
//     { name: 'Tokyo', lat: 35.6762, long: 139.6503, users: 2120, co2: '4.5 tons' },
//     { name: 'Sydney', lat: -33.8688, long: 151.2093, users: 980, co2: '2.1 tons' },
//     { name: 'Berlin', lat: 52.5200, long: 13.4050, users: 1240, co2: '2.9 tons' },
//   ];

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     if (!canvas) return;

//     const ctx = canvas.getContext('2d');
//     let rotation = 0;
//     let isDragging = false;
//     let dragStart = 0;
//     let dragVelocity = 0;

//     const latLongToSphere = (lat, lon, radius) => {
//       const phi = (90 - lat) * (Math.PI / 180);
//       const theta = (lon + 180 + rotation) * (Math.PI / 180);
      
//       return {
//         x: 400 - radius * Math.sin(phi) * Math.cos(theta),
//         y: 300 - radius * Math.cos(phi),
//         z: radius * Math.sin(phi) * Math.sin(theta)
//       };
//     };

//     const draw = () => {
//       ctx.clearRect(0, 0, 800, 600);
      
//       // Draw ocean
//       ctx.beginPath();
//       ctx.arc(400, 300, 200, 0, Math.PI * 2);
//       ctx.fillStyle = '#2A7B96';
//       ctx.fill();
      
//       // Draw land masses (simplified)
//       ctx.fillStyle = '#a3b18a';
//       const continents = [
//         { lat: 20, long: -80, size: 60 },
//         { lat: 50, long: 10, size: 50 },
//         { lat: -25, long: 25, size: 45 },
//         { lat: -30, long: 135, size: 40 },
//         { lat: 35, long: 105, size: 70 },
//       ];
      
//       continents.forEach(c => {
//         const pos = latLongToSphere(c.lat, c.long, 200);
//         if (pos.z > -50) {
//           ctx.beginPath();
//           ctx.arc(pos.x, pos.y, c.size, 0, Math.PI * 2);
//           ctx.fill();
//         }
//       });
      
//       // Draw markers
//       locations.forEach((loc, i) => {
//         const pos = latLongToSphere(loc.lat, loc.long, 210);
        
//         if (pos.z > 0) {
//           // Pin base
//           const basePos = latLongToSphere(loc.lat, loc.long, 200);
//           ctx.strokeStyle = '#969799';
//           ctx.lineWidth = 3;
//           ctx.beginPath();
//           ctx.moveTo(basePos.x, basePos.y);
//           ctx.lineTo(pos.x, pos.y);
//           ctx.stroke();
          
//           // Pin head
//           ctx.beginPath();
//           ctx.arc(pos.x, pos.y, 8, 0, Math.PI * 2);
//           ctx.fillStyle = selectedMarker === i ? '#ed5c50' : '#588157';
//           ctx.fill();
//           ctx.strokeStyle = '#fff';
//           ctx.lineWidth = 2;
//           ctx.stroke();
//         }
//       });
      
//       if (!isDragging) {
//         rotation += dragVelocity;
//         dragVelocity *= 0.95;
//       }
      
//       requestAnimationFrame(draw);
//     };

//     const handleMouseDown = (e) => {
//       isDragging = true;
//       const clientX = e.touches ? e.touches[0].clientX : e.clientX;
//       dragStart = clientX;
//       dragVelocity = 0;
//     };

//     const handleMouseMove = (e) => {
//       if (isDragging) {
//         const clientX = e.touches ? e.touches[0].clientX : e.clientX;
//         const delta = clientX - dragStart;
//         rotation += delta * 0.5;
//         dragVelocity = delta * 0.1;
//         dragStart = clientX;
//       }
//     };

//     const handleMouseUp = () => {
//       isDragging = false;
//     };

//     const handleClick = (e) => {
//       const rect = canvas.getBoundingClientRect();
//       const clientX = e.touches ? e.touches[0].clientX : e.clientX;
//       const clientY = e.touches ? e.touches[0].clientY : e.clientY;
//       const x = (clientX - rect.left) * (800 / rect.width);
//       const y = (clientY - rect.top) * (600 / rect.height);
      
//       let clicked = null;
//       locations.forEach((loc, i) => {
//         const pos = latLongToSphere(loc.lat, loc.long, 210);
//         if (pos.z > 0) {
//           const dist = Math.sqrt((x - pos.x) ** 2 + (y - pos.y) ** 2);
//           if (dist < 15) clicked = i;
//         }
//       });
      
//       setSelectedMarker(clicked !== null ? clicked : null);
//     };

//     canvas.addEventListener('mousedown', handleMouseDown);
//     canvas.addEventListener('mousemove', handleMouseMove);
//     canvas.addEventListener('mouseup', handleMouseUp);
//     canvas.addEventListener('mouseleave', handleMouseUp);
//     canvas.addEventListener('touchstart', handleMouseDown);
//     canvas.addEventListener('touchmove', handleMouseMove);
//     canvas.addEventListener('touchend', handleMouseUp);
//     canvas.addEventListener('click', handleClick);
    
//     draw();

//     return () => {
//       canvas.removeEventListener('mousedown', handleMouseDown);
//       canvas.removeEventListener('mousemove', handleMouseMove);
//       canvas.removeEventListener('mouseup', handleMouseUp);
//       canvas.removeEventListener('mouseleave', handleMouseUp);
//       canvas.removeEventListener('touchstart', handleMouseDown);
//       canvas.removeEventListener('touchmove', handleMouseMove);
//       canvas.removeEventListener('touchend', handleMouseUp);
//       canvas.removeEventListener('click', handleClick);
//     };
//   }, [selectedMarker]);

//   return (
//     <div className="relative w-full h-full">
//       <canvas 
//         ref={canvasRef} 
//         width={800} 
//         height={600}
//         className="w-full h-auto cursor-grab active:cursor-grabbing"
//       />
      
//       {selectedMarker !== null && (
//         <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-6 border-2 border-primary-200 min-w-[240px] animate-fadeIn">
//           <button 
//             onClick={() => setSelectedMarker(null)}
//             className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 text-2xl leading-none"
//           >
//             ×
//           </button>
          
//           <div className="flex items-center gap-2 mb-4">
//             <MapPin className="text-primary-500" size={20} />
//             <h3 className="font-bold text-gray-900 text-lg">
//               {locations[selectedMarker].name}
//             </h3>
//           </div>
          
//           <div className="space-y-3">
//             <div className="flex items-center gap-3">
//               <Users size={18} className="text-primary-500" />
//               <div>
//                 <p className="text-xs text-gray-500">Active Users</p>
//                 <p className="font-semibold text-gray-900">{locations[selectedMarker].users}</p>
//               </div>
//             </div>
            
//             <div className="flex items-center gap-3">
//               <TrendingUp size={18} className="text-secondary-500" />
//               <div>
//                 <p className="text-xs text-gray-500">CO₂ Saved</p>
//                 <p className="font-semibold text-secondary-600">{locations[selectedMarker].co2}</p>
//               </div>
//             </div>
//           </div>
          
//           <div className="mt-4 pt-4 border-t border-gray-100">
//             <span className="inline-block px-3 py-1 bg-gradient-to-r from-primary-500 to-secondary-500 text-white text-xs font-semibold rounded-full">
//               Active Community
//             </span>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// const Landing = () => {
//   const [scrolled, setScrolled] = useState(false);
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       setScrolled(window.scrollY > 50);
//     };
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   const features = [
//     {
//       icon: BarChart3,
//       title: "Carbon Footprint Tracking",
//       description: "Monitor your environmental impact with detailed analytics and personalized insights. Track emissions from energy, transport, diet, and lifestyle.",
//       gradient: "from-primary-500 to-primary-600",
//       iconBg: "bg-primary-50"
//     },
//     {
//       icon: Camera,
//       title: "AI Waste Classification",
//       description: "Use advanced AI to classify waste items instantly. Get proper disposal instructions and earn eco-points for responsible waste management.",
//       gradient: "from-secondary-500 to-secondary-600",
//       iconBg: "bg-secondary-50"
//     },
//     {
//       icon: Zap,
//       title: "Energy Consumption Analysis",
//       description: "Upload electricity bills and get detailed breakdowns. Identify high-consumption appliances and receive energy-saving recommendations.",
//       gradient: "from-accent-500 to-accent-600",
//       iconBg: "bg-accent-50"
//     }
//   ];

//   const stats = [
//     { number: "10,000+", label: "Active Users", icon: Users },
//     { number: "50,000+", label: "Waste Items Classified", icon: Recycle },
//     { number: "2,500", label: "Tons CO₂ Tracked", icon: TrendingUp },
//     { number: "95%", label: "Accuracy Rate", icon: Award }
//   ];

//   const steps = [
//     { icon: Leaf, title: "Sign Up", description: "Create your account in under 60 seconds" },
//     { icon: Camera, title: "Snap & Track", description: "Take photos of waste or upload energy bills" },
//     { icon: BarChart3, title: "Get Insights", description: "View your personalized environmental dashboard" },
//     { icon: Award, title: "Earn Rewards", description: "Collect eco-points and unlock achievements" }
//   ];

//   const testimonials = [
//     {
//       name: "Sarah Johnson",
//       role: "Environmental Scientist",
//       content: "Ecosphere helped me understand my carbon footprint better than any other app. The AI waste classification is incredibly accurate!",
//       rating: 5
//     },
//     {
//       name: "Mike Chen",
//       role: "Sustainability Manager",
//       content: "The energy analysis feature is fantastic. I discovered my AC was consuming way more power than expected and made changes that saved money and emissions.",
//       rating: 5
//     },
//     {
//       name: "Emily Rodriguez",
//       role: "College Student",
//       content: "As a student, I love how easy it is to track my environmental impact. The gamification with eco-points makes sustainability fun!",
//       rating: 5
//     }
//   ];

//   return (
//     <div className="min-h-screen bg-white">
//       <style>{`
//         :root {
//           --primary-50: #f0fdf4;
//           --primary-100: #dcfce7;
//           --primary-200: #bbf7d0;
//           --primary-300: #86efac;
//           --primary-400: #4ade80;
//           --primary-500: #588157;
//           --primary-600: #3a5a40;
//           --primary-700: #344e41;
//           --secondary-50: #f0fdfa;
//           --secondary-100: #ccfbf1;
//           --secondary-200: #99f6e4;
//           --secondary-300: #5eead4;
//           --secondary-400: #2dd4bf;
//           --secondary-500: #14b8a6;
//           --secondary-600: #0d9488;
//           --accent-50: #fffbeb;
//           --accent-100: #fef3c7;
//           --accent-200: #fde68a;
//           --accent-300: #fcd34d;
//           --accent-400: #fbbf24;
//           --accent-500: #f59e0b;
//           --accent-600: #d97706;
//         }
        
//         .text-primary-500 { color: var(--primary-500); }
//         .text-primary-600 { color: var(--primary-600); }
//         .text-primary-700 { color: var(--primary-700); }
//         .text-secondary-500 { color: var(--secondary-500); }
//         .text-secondary-600 { color: var(--secondary-600); }
//         .bg-primary-50 { background-color: var(--primary-50); }
//         .bg-primary-100 { background-color: var(--primary-100); }
//         .bg-primary-200 { background-color: var(--primary-200); }
//         .bg-primary-500 { background-color: var(--primary-500); }
//         .bg-primary-600 { background-color: var(--primary-600); }
//         .bg-primary-700 { background-color: var(--primary-700); }
//         .bg-secondary-50 { background-color: var(--secondary-50); }
//         .bg-secondary-200 { background-color: var(--secondary-200); }
//         .bg-secondary-500 { background-color: var(--secondary-500); }
//         .bg-accent-50 { background-color: var(--accent-50); }
//         .border-primary-200 { border-color: var(--primary-200); }
//         .border-primary-300 { border-color: var(--primary-300); }
//         .border-primary-400 { border-color: var(--primary-400); }
        
//         @keyframes fadeIn {
//           from { opacity: 0; transform: translateY(-10px); }
//           to { opacity: 1; transform: translateY(0); }
//         }
        
//         @keyframes float {
//           0%, 100% { transform: translateY(0px); }
//           50% { transform: translateY(-20px); }
//         }
        
//         @keyframes bounce {
//           0%, 100% { transform: translateY(0); }
//           50% { transform: translateY(-10px); }
//         }
        
//         .animate-fadeIn {
//           animation: fadeIn 0.3s ease-out;
//         }
        
//         .animate-float {
//           animation: float 6s ease-in-out infinite;
//         }
        
//         .animate-bounce {
//           animation: bounce 2s ease-in-out infinite;
//         }
        
//         .gradient-text {
//           background: linear-gradient(135deg, #588157 0%, #3a5a40 100%);
//           -webkit-background-clip: text;
//           -webkit-text-fill-color: transparent;
//           background-clip: text;
//         }
        
//         .hover-scale:hover {
//           transform: scale(1.05);
//         }
//       `}</style>

//       {/* Navigation */}
//       <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-lg shadow-lg' : 'bg-transparent'}`}>
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex justify-between items-center h-20">
//             <div className="flex items-center space-x-3">
//               <Leaf className="h-8 w-8 text-primary-500" />
//               <span className="text-2xl font-bold text-gray-900">Ecosphere</span>
//             </div>
            
//             <div className="hidden md:flex items-center space-x-8">
//               <a href="#features" className="text-gray-600 hover:text-primary-500 font-medium transition-colors">Features</a>
//               <a href="#how-it-works" className="text-gray-600 hover:text-primary-500 font-medium transition-colors">How It Works</a>
//               <a href="#impact" className="text-gray-600 hover:text-primary-500 font-medium transition-colors">Impact</a>
//               <a href="#testimonials" className="text-gray-600 hover:text-primary-500 font-medium transition-colors">Testimonials</a>
//               <button className="px-6 py-2.5 bg-gradient-to-r from-primary-500 to-secondary-500 text-white font-semibold rounded-full hover:shadow-lg transform hover-scale transition-all duration-200">
//                 Get Started
//               </button>
//             </div>
            
//             <button 
//               className="md:hidden text-gray-600"
//               onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//             >
//               {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
//             </button>
//           </div>
          
//           {mobileMenuOpen && (
//             <div className="md:hidden pb-4">
//               <div className="flex flex-col space-y-4">
//                 <a href="#features" className="text-gray-600 hover:text-primary-500 font-medium">Features</a>
//                 <a href="#how-it-works" className="text-gray-600 hover:text-primary-500 font-medium">How It Works</a>
//                 <a href="#impact" className="text-gray-600 hover:text-primary-500 font-medium">Impact</a>
//                 <a href="#testimonials" className="text-gray-600 hover:text-primary-500 font-medium">Testimonials</a>
//                 <button className="px-6 py-2.5 bg-gradient-to-r from-primary-500 to-secondary-500 text-white font-semibold rounded-full">
//                   Get Started
//                 </button>
//               </div>
//             </div>
//           )}
//         </div>
//       </nav>

//       {/* Hero Section */}
//       <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
//         <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-secondary-50"></div>
        
//         {/* Animated background elements */}
//         <div className="absolute top-20 left-10 w-72 h-72 bg-primary-200 rounded-full filter blur-3xl opacity-20 animate-float"></div>
//         <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary-200 rounded-full filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
        
//         <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="grid lg:grid-cols-2 gap-12 items-center">
//             <div className="text-center lg:text-left">
//               <div className="inline-flex items-center px-4 py-2 bg-primary-100 rounded-full mb-6">
//                 <Shield className="h-4 w-4 text-primary-600 mr-2" />
//                 <span className="text-sm font-semibold text-primary-700">Join 10,000+ eco-conscious users</span>
//               </div>
              
//               <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
//                 Track Your Carbon
//                 <span className="gradient-text block">Footprint with AI</span>
//               </h1>
              
//               <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0">
//                 Transform your lifestyle with AI-powered insights. Monitor emissions, classify waste instantly, and make sustainable decisions with confidence.
//               </p>
              
//               <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
//                 <button className="group inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-primary-500 to-secondary-500 text-white font-semibold rounded-xl hover:shadow-2xl transform hover-scale transition-all duration-300">
//                   Start Free Today
//                   <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
//                 </button>
                
//                 <button className="inline-flex items-center justify-center px-8 py-4 bg-white text-gray-700 font-semibold rounded-xl border-2 border-gray-200 hover:border-primary-300 hover:bg-primary-50 transition-all duration-300">
//                   Sign In
//                 </button>
//               </div>
              
//               <div className="flex flex-wrap gap-6 justify-center lg:justify-start text-sm text-gray-600">
//                 <div className="flex items-center">
//                   <CheckCircle className="h-5 w-5 text-primary-500 mr-2" />
//                   <span>Free forever</span>
//                 </div>
//                 <div className="flex items-center">
//                   <CheckCircle className="h-5 w-5 text-primary-500 mr-2" />
//                   <span>No credit card</span>
//                 </div>
//                 <div className="flex items-center">
//                   <CheckCircle className="h-5 w-5 text-primary-500 mr-2" />
//                   <span>Cancel anytime</span>
//                 </div>
//               </div>
//             </div>
            
//             <div className="relative h-[600px]">
//               <InteractiveGlobe />
//             </div>
//           </div>
//         </div>
        
//         <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
//           <ChevronDown className="h-8 w-8 text-gray-400" />
//         </div>
//       </section>

//       {/* Stats Section */}
//       <section id="impact" className="py-20 bg-gradient-to-br from-gray-50 to-white">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
//             {stats.map((stat, index) => {
//               const IconComponent = stat.icon;
//               return (
//                 <div key={index} className="text-center group">
//                   <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300">
//                     <IconComponent className="h-8 w-8 text-white" />
//                   </div>
//                   <div className="text-4xl lg:text-5xl font-bold gradient-text mb-2">
//                     {stat.number}
//                   </div>
//                   <div className="text-gray-600 font-medium">{stat.label}</div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* Features Section */}
//       <section id="features" className="py-32 relative overflow-hidden">
//         <div className="absolute inset-0 bg-gradient-to-br from-white via-primary-50 to-secondary-50"></div>
        
//         <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-20">
//             <h2 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
//               Everything You Need to
//               <span className="gradient-text block">Go Green</span>
//             </h2>
//             <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//               Comprehensive tools powered by AI to understand, track, and reduce your environmental impact
//             </p>
//           </div>
          
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             {features.map((feature, index) => {
//               const IconComponent = feature.icon;
//               return (
//                 <div key={index} className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
//                   <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-secondary-500/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
//                   <div className="relative">
//                     <div className={`${feature.iconBg} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
//                       <IconComponent className="h-8 w-8 text-primary-600" />
//                     </div>
                    
//                     <h3 className="text-2xl font-bold text-gray-900 mb-4">
//                       {feature.title}
//                     </h3>
                    
//                     <p className="text-gray-600 leading-relaxed mb-6">
//                       {feature.description}
//                     </p>
                    
//                     <div className={`inline-block px-4 py-2 bg-gradient-to-r ${feature.gradient} text-white text-sm font-semibold rounded-full`}>
//                       Learn More →
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* How It Works */}
//       <section id="how-it-works" className="py-32 bg-white">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-20">
//             <h2 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
//               Get Started in
//               <span className="gradient-text"> 4 Simple Steps</span>
//             </h2>
//             <p className="text-xl text-gray-600">
//               Your journey to sustainability begins here
//             </p>
//           </div>
          
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
//             {steps.map((step, index) => {
//               const IconComponent = step.icon;
//               return (
//                 <div key={index} className="relative">
//                   {index < steps.length - 1 && (
//                     <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-primary-300 to-secondary-300 transform translate-x-4"></div>
//                   )}
                  
//                   <div className="relative bg-gradient-to-br from-primary-50 to-secondary-50 rounded-2xl p-8 hover:shadow-xl transition-all duration-300">
//                     <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
//                       {index + 1}
//                     </div>
                    
//                     <div className="bg-white w-16 h-16 rounded-xl flex items-center justify-center mb-4 mx-auto">
//                       <IconComponent className="h-8 w-8 text-primary-600" />
//                     </div>
                    
//                     <h3 className="text-xl font-bold text-gray-900 mb-2 text-center">
//                       {step.title}
//                     </h3>
                    
//                     <p className="text-gray-600 text-center text-sm">
//                       {step.description}
//                     </p>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* Testimonials Section */}
//       <section id="testimonials" className="py-32 bg-gradient-to-br from-gray-50 to-white">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-16">
//             <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
//               Loved by Environmentalists
//               <span className="gradient-text block">Worldwide</span>
//             </h2>
//             <p className="text-xl text-gray-600">
//               See what our users are saying about their sustainability journey
//             </p>
//           </div>
          
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             {testimonials.map((testimonial, index) => (
//               <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
//                 <div className="flex mb-4">
//                   {[...Array(testimonial.rating)].map((_, i) => (
//                     <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
//                   ))}
//                 </div>
//                 <p className="text-gray-600 mb-6 italic leading-relaxed">
//                   "{testimonial.content}"
//                 </p>
//                 <div className="flex items-center">
//                   <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
//                     <span className="text-primary-600 font-semibold text-lg">
//                       {testimonial.name.charAt(0)}
//                     </span>
//                   </div>
//                   <div className="ml-4">
//                     <div className="font-semibold text-gray-900">{testimonial.name}</div>
//                     <div className="text-sm text-gray-500">{testimonial.role}</div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="py-32 relative overflow-hidden">
//         <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-primary-500 to-secondary-600"></div>
        
//         <div className="absolute inset-0">
//           <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full filter blur-3xl opacity-10 animate-float"></div>
//           <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full filter blur-3xl opacity-10 animate-float" style={{ animationDelay: '3s' }}></div>
//         </div>
        
//         <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//           <Leaf className="h-16 w-16 text-white mx-auto mb-6 animate-float" />
          
//           <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6">
//             Ready to Make a Difference?
//           </h2>
          
//           <p className="text-xl text-primary-100 mb-12 max-w-2xl mx-auto">
//             Join thousands of users reducing their carbon footprint. Start your sustainability journey today—completely free.
//           </p>
          
//           <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
//             <button className="group inline-flex items-center justify-center px-8 py-4 bg-white text-primary-600 font-semibold rounded-xl hover:bg-gray-50 shadow-xl hover:shadow-2xl transform hover-scale transition-all duration-300">
//               Start Free Trial
//               <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
//             </button>
            
//             <button className="inline-flex items-center justify-center px-8 py-4 bg-primary-600 text-white font-semibold rounded-xl border-2 border-primary-400 hover:bg-primary-700 transition-all duration-300">
//               Sign In
//             </button>
//           </div>
          
//           <div className="flex flex-wrap items-center justify-center gap-8 text-primary-100">
//             <div className="flex items-center">
//               <CheckCircle className="h-5 w-5 mr-2" />
//               <span>Free forever plan</span>
//             </div>
//             <div className="flex items-center">
//               <CheckCircle className="h-5 w-5 mr-2" />
//               <span>No credit card required</span>
//             </div>
//             <div className="flex items-center">
//               <CheckCircle className="h-5 w-5 mr-2" />
//               <span>Cancel anytime</span>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="bg-gray-900 text-white py-16">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
//             <div className="md:col-span-2">
//               <div className="flex items-center space-x-3 mb-6">
//                 <Leaf className="h-10 w-10 text-primary-400" />
//                 <span className="text-3xl font-bold">Ecosphere</span>
//               </div>
//               <p className="text-gray-300 mb-6 max-w-md leading-relaxed">
//                 Empowering individuals to track their carbon footprint and make eco-friendly decisions through AI-powered insights.
//               </p>
//               <div className="flex items-center space-x-6 text-sm text-gray-400">
//                 <div className="flex items-center">
//                   <Users className="h-4 w-4 mr-2" />
//                   <span>10,000+ Users</span>
//                 </div>
//                 <div className="flex items-center">
//                   <TrendingUp className="h-4 w-4 mr-2" />
//                   <span>95% Accuracy</span>
//                 </div>
//               </div>
//             </div>
            
//             <div>
//               <h3 className="text-lg font-semibold mb-4">Product</h3>
//               <ul className="space-y-3 text-gray-300">
//                 <li><a href="#features" className="hover:text-primary-400 transition-colors">Features</a></li>
//                 <li><a href="#how-it-works" className="hover:text-primary-400 transition-colors">How It Works</a></li>
//                 <li><a href="#" className="hover:text-primary-400 transition-colors">Pricing</a></li>
//                 <li><a href="#" className="hover:text-primary-400 transition-colors">Mobile App</a></li>
//               </ul>
//             </div>
            
//             <div>
//               <h3 className="text-lg font-semibold mb-4">Support</h3>
//               <ul className="space-y-3 text-gray-300">
//                 <li><a href="#" className="hover:text-primary-400 transition-colors">Help Center</a></li>
//                 <li><a href="#" className="hover:text-primary-400 transition-colors">Contact Us</a></li>
//                 <li><a href="#" className="hover:text-primary-400 transition-colors">Privacy Policy</a></li>
//                 <li><a href="#" className="hover:text-primary-400 transition-colors">Terms of Service</a></li>
//               </ul>
//             </div>
//           </div>
          
//           <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
//             <p className="mb-2">&copy; {new Date().getFullYear()} Ecosphere. All rights reserved.</p>
//             <p className="flex items-center justify-center">
//               Made with <span className="text-red-500 mx-1">💚</span> for a sustainable future
//             </p>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default Landing;

// src/pages/Landing.jsx
// import React, { useEffect, useRef, useState } from 'react';
// import { Link } from 'react-router-dom';
// import {
//   Leaf,
//   BarChart3,
//   Camera,
//   Zap,
//   Users,
//   TrendingUp,
//   ArrowRight,
//   CheckCircle,
//   Star,
//   MapPin,
//   Recycle
// } from 'lucide-react';

// /*
//   Tailwind-only Landing.jsx
//   - Uses your original InteractiveGlobe code (kept logic intact)
//   - Uses Tailwind classes for layout to match the "second" page structure
//   - Keeps Ecosphere copy, routes and color palette from the original
//   - No Mantine dependency
// */

// const InteractiveGlobe = () => {
//   const canvasRef = useRef(null);
//   const [selectedMarker, setSelectedMarker] = useState(null);

//   const markersData = [
//     { name: 'Bengaluru', lat: 12.9716, long: 77.5946, data: { households: 156, waste: '890 kg', co2Saved: '2.1 tons' } },
//     { name: 'Mumbai', lat: 19.0760, long: 72.8777, data: { households: 98, waste: '645 kg', co2Saved: '1.5 tons' } },
//     { name: 'Delhi', lat: 28.7041, long: 77.1025, data: { households: 127, waste: '780 kg', co2Saved: '1.8 tons' } },
//     { name: 'Chennai', lat: 13.0827, long: 80.2707, data: { households: 34, waste: '210 kg', co2Saved: '0.5 tons' } },
//     { name: 'London', lat: 51.5074, long: -0.1278, data: { households: 142, waste: '760 kg', co2Saved: '1.7 tons' } },
//     { name: 'New York', lat: 40.7128, long: -74.0060, data: { households: 188, waste: '980 kg', co2Saved: '2.3 tons' } },
//     { name: 'Rio de Janeiro', lat: -22.9068, long: -43.1729, data: { households: 96, waste: '520 kg', co2Saved: '1.2 tons' } },
//     { name: 'Nairobi', lat: -1.286389, long: 36.817223, data: { households: 68, waste: '310 kg', co2Saved: '0.8 tons' } },
//     { name: 'Johannesburg', lat: -26.2041, long: 28.0473, data: { households: 77, waste: '420 kg', co2Saved: '1.0 tons' } },
//     { name: 'Sydney', lat: -33.8688, long: 151.2093, data: { households: 132, waste: '680 kg', co2Saved: '1.6 tons' } },
//     { name: 'Tokyo', lat: 35.6762, long: 139.6503, data: { households: 205, waste: '1.1 tons', co2Saved: '2.6 tons' } },
//     { name: 'Jakarta', lat: -6.2088, long: 106.8456, data: { households: 120, waste: '640 kg', co2Saved: '1.5 tons' } },
//     { name: 'Cairo', lat: 30.0444, long: 31.2357, data: { households: 110, waste: '600 kg', co2Saved: '1.4 tons' } },
//     { name: 'Paris', lat: 48.8566, long: 2.3522, data: { households: 130, waste: '700 kg', co2Saved: '1.6 tons' } }
//   ];

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     if (!canvas) return;

//     const $ = {
//       canvas,
//       ctx: canvas.getContext('2d'),
//       vCenter: 820,
//       scroll: { lat: 0, long: 20 },
//       markers: markersData,
//       timing: { speed: 16, delta: 0, last: 0 },
//       drag: { start: { x: 0, y: 0 }, force: 0, prevX: 0, isDragging: false },
//       colors: {
//         pushPinBase: '#969799',
//         pushPin: '#ed5c50',
//         land: '#a3b18a',
//         landShade: '#588157',
//         ocean: '#2A7B96'
//       },
//       complexShapes: {}
//     };

//     const lerp = (norm, min, max) => (max - min) * norm + min;
//     const norm = (value, min, max) => (value - min) / (max - min);
//     const map = (value, sourceMin, sourceMax, destMin, destMax) => lerp(norm(value, sourceMin, sourceMax), destMin, destMax);

//     const dragMove = (e) => {
//       if ($.drag.isDragging) {
//         let long = $.drag.start.long;
//         const clientX = e.targetTouches ? e.targetTouches[0].clientX : e.clientX;
//         const change = clientX - $.drag.start.x;
//         const prevChange = clientX - $.drag.prevX;
//         const canvasWidth = $.canvas.getBoundingClientRect().width;
//         long += map(change, 0, canvasWidth, 0, 200);
//         while (long < 0) long += 360;
//         if (prevChange > 0 && $.drag.force < 0) $.drag.force = 0;
//         else if (prevChange < 0 && $.drag.force > 0) $.drag.force = 0;
//         $.drag.force += prevChange * (600 / canvasWidth);
//         $.drag.prevX = clientX;
//         $.scroll.long = Math.abs(long) % 360;
//       }
//     };

//     const dragStart = (e) => {
//       if (e.targetTouches) {
//         e.preventDefault();
//         $.drag.start = { x: e.targetTouches[0].clientX, y: e.targetTouches[0].clientY, long: $.scroll.long };
//       } else {
//         $.drag.start = { x: e.clientX, y: e.clientY, long: $.scroll.long };
//       }
//       $.timing.speed = 0;
//       $.drag.isDragging = true;
//       $.canvas.classList.add('globe--dragging');
//     };

//     const dragEnd = () => {
//       if ($.drag.isDragging) {
//         $.timing.speed = map($.drag.force, 0, 220, 0, 40);
//         $.drag.isDragging = false;
//         $.canvas.classList.remove('globe--dragging');
//       }
//     };

//     const latLongSphere = (lat, lon, radius) => {
//       let x = 900, y = $.vCenter, z = 0;
//       lon = -lon;
//       let phi = (90 - lat) * (Math.PI / 180),
//           teta = (lon + 180) * (Math.PI / 180);
//       x -= -(radius * Math.sin(phi) * Math.cos(teta));
//       y -= radius * Math.cos(phi);
//       z = radius * Math.sin(phi) * Math.sin(teta);
//       return { x, y, z };
//     };

//     const drawGlobe = (ctx, color) => {
//       ctx.beginPath();
//       ctx.arc(900, $.vCenter, 600, 0, 2 * Math.PI);
//       ctx.closePath();
//       ctx.fillStyle = color;
//       ctx.fill();
//     };

//     const getAngle = (p1, p2) => {
//       let dy = p2.y - p1.y, dx = p2.x - p1.x, theta = Math.atan2(dy, dx);
//       theta *= 180 / Math.PI;
//       return theta;
//     };

//     const closeCurve = (path, curveStart, p, radius) => {
//       let a1 = getAngle({ x: 900, y: $.vCenter }, curveStart),
//           a2 = getAngle({ x: 900, y: $.vCenter }, p),
//           compare = a1 - a2,
//           startAngle = a1 * (Math.PI / 180),
//           endAngle = a2 * (Math.PI / 180);
//       path.arc(900, $.vCenter, radius, startAngle, endAngle, compare > 0 && compare < 180);
//     };

//     const distanceBetween = (p1, p2) => {
//       let a = p1.long - p2.long, b = p1.lat - p2.lat;
//       return Math.hypot(a, b);
//     };

//     const complexify = (landmass, level) => {
//       let complex = [];
//       for (let i = 0; i < (landmass.length - 1); i++) {
//         let p1 = landmass[i], p2 = landmass[i + 1], steps = Math.floor(distanceBetween(p1, p2) / level);
//         p1.edge = true;
//         complex.push(p1);
//         if (steps > 0) {
//           let s = Math.floor(100 / steps);
//           for (let i = 1; i <= steps; i++) {
//             let percentage = i * s;
//             if (percentage <= 100) {
//               let p = { lat: map(percentage, 0, 100, p1.lat, p2.lat), long: map(percentage, 0, 100, p1.long, p2.long) };
//               complex.push(p);
//             }
//           }
//         }
//       }
//       let last = landmass.pop();
//       last.edge = true;
//       complex.push(last);
//       return complex;
//     };

//     const getLandMassPaths = (name, radius, thickness) => {
//       let landmassBasic = continents[name], landmass = null, first = true;
//       let paths = { ground: new Path2D(), top: new Path2D(), sections: [], isVisible: false };
//       let section = { ground: [], top: [] };

//       if ($.complexShapes[name]) landmass = $.complexShapes[name];
//       else {
//         landmass = complexify(landmassBasic, 1);
//         $.complexShapes[name] = landmass;
//       }

//       for (let i = 0; i < landmass.length; i++) {
//         let point = landmass[0];
//         let p = latLongSphere(point.lat + $.scroll.lat, point.long + $.scroll.long, radius);
//         if (p.z < 0) {
//           landmass.splice(0, 0, landmass.pop());
//         } else break;
//       }

//       let drawCurve = false, curveStart = null, sectionIsVisible = false;

//       landmass.forEach((point) => {
//         let p = latLongSphere(point.lat + $.scroll.lat, point.long + $.scroll.long, radius),
//             p2 = latLongSphere(point.lat + $.scroll.lat, point.long + $.scroll.long, radius + thickness);

//         if (!sectionIsVisible && p.z > -200) sectionIsVisible = true;

//         section.ground.push({ x: p.x, y: p.y, z: p.z });
//         section.top.push({ x: p2.x, y: p2.y, z: p2.z });

//         if (point.edge && !first) {
//           if (sectionIsVisible) paths.sections.push(Object.assign({}, section));
//           section = { ground: [{ x: p.x, y: p.y, z: p.z }], top: [{ x: p2.x, y: p2.y, z: p2.z }] };
//           sectionIsVisible = false;
//         }

//         first = false;

//         if (p.z > 0) {
//           if (drawCurve) {
//             drawCurve = false;
//             closeCurve(paths.ground, curveStart, p, radius);
//             closeCurve(paths.top, curveStart, p2, radius + thickness);
//           } else {
//             paths.ground.lineTo(p.x, p.y);
//             paths.top.lineTo(p2.x, p2.y);
//             paths.isVisible = true;
//           }
//         } else {
//           if (!drawCurve) {
//             drawCurve = true;
//             curveStart = { x: p.x, y: p.y, z: p.z };
//           }
//         }
//       });

//       if (drawCurve) {
//         drawCurve = false;
//         let point = landmass.slice(-1)[0];
//         let p = latLongSphere(point.lat + $.scroll.lat, point.long + $.scroll.long, radius);
//         let p2 = latLongSphere(point.lat + $.scroll.lat, point.long + $.scroll.long, radius + thickness);
//         closeCurve(paths.ground, curveStart, p, radius);
//         closeCurve(paths.top, curveStart, p2, radius + thickness);
//       }

//       let p = latLongSphere(landmass[0].lat + $.scroll.lat, landmass[0].long + $.scroll.long, radius);
//       let p2 = latLongSphere(landmass[0].lat + $.scroll.lat, landmass[0].long + $.scroll.long, radius + thickness);

//       section.ground.push({ x: p.x, y: p.y, z: p.z });
//       section.top.push({ x: p2.x, y: p2.y, z: p2.z });
//       if (section) paths.sections.push(Object.assign({}, section));

//       return paths;
//     };

//     const continents = {
//       africa: [{ lat: 35.7, long: -5.8 }, { lat: 37.1, long: 10.9 }, { lat: 30, long: 32.2 }, { lat: 10.6, long: 44 }, { lat: 11.8, long: 51 }, { lat: -27.6, long: 30.5 }, { lat: -33.8, long: 18.6 }, { lat: 4.7, long: 9.2 }, { lat: 4.9, long: -7.7 }, { lat: 14.6, long: -16.8 }, { lat: 35.7, long: -5.8 }],
//       australia: [{ lat: -22, long: 114 }, { lat: -19, long: 121 }, { lat: -12, long: 130 }, { lat: -12, long: 136 }, { lat: -24, long: 153 }, { lat: -37, long: 150 }, { lat: -37, long: 140 }, { lat: -30, long: 131 }, { lat: -34, long: 115 }, { lat: -22, long: 114 }],
//       southamerica: [{ lat: 12, long: -73 }, { lat: 10, long: -61 }, { lat: -6, long: -34 }, { lat: -43, long: -62 }, { lat: -54, long: -67 }, { lat: -51, long: -74 }, { lat: -18, long: -70 }, { lat: -8, long: -77 }, { lat: -5, long: -81 }, { lat: 12, long: -73 }],
//       northamerica: [{ lat: 10, long: -72 }, { lat: 7, long: -75 }, { lat: 19, long: -104 }, { lat: 36, long: -121 }, { lat: 59, long: -140 }, { lat: 54, long: -167 }, { lat: 70, long: -163 }, { lat: 68, long: -137 }, { lat: 65, long: -88 }, { lat: 57, long: -92 }, { lat: 54, long: -80 }, { lat: 62, long: -75 }, { lat: 50, long: -54 }, { lat: 31, long: -80 }, { lat: 25, long: -79 }, { lat: 26, long: -81 }, { lat: 29, long: -84 }, { lat: 28, long: -96 }, { lat: 19, long: -95 }, { lat: 20, long: -87 }, { lat: 14, long: -83 }, { lat: 10, long: -72 }],
//       greenland: [{ lat: 78, long: -68 }, { lat: 81, long: -18 }, { lat: 69, long: -25 }, { lat: 60, long: -42 }, { lat: 67, long: -52 }, { lat: 78, long: -68 }],
//       japan: [{ lat: 45, long: 141 }, { lat: 43, long: 146 }, { lat: 35, long: 140 }, { lat: 31, long: 131 }, { lat: 34, long: 129 }, { lat: 36, long: 136 }, { lat: 39, long: 140 }, { lat: 45, long: 141 }],
//       indonesia: [{ lat: 7, long: 117 }, { lat: 5, long: 119 }, { lat: 0, long: 118 }, { lat: -4, long: 115 }, { lat: -3, long: 111 }, { lat: 2, long: 108 }, { lat: 7, long: 117 }],
//       papua: [{ lat: -1, long: 132 }, { lat: -3, long: 142 }, { lat: -10, long: 146 }, { lat: -7, long: 140 }, { lat: -6, long: 134 }, { lat: -1, long: 132 }],
//       nz: [{ lat: -35, long: 174 }, { lat: -38, long: 178 }, { lat: -46, long: 169 }, { lat: -45, long: 165 }, { lat: -38, long: 175 }, { lat: -35, long: 174 }],
//       asia: [{ lat: 64, long: 37 }, { lat: 73, long: 80 }, { lat: 66, long: 98 }, { lat: 69, long: 175 }, { lat: 60, long: 163 }, { lat: 38, long: 118 }, { lat: 28, long: 119 }, { lat: 23, long: 108 }, { lat: 12, long: 109 }, { lat: 9, long: 102 }, { lat: 23, long: 88 }, { lat: 16, long: 82 }, { lat: 7, long: 79 }, { lat: 25, long: 68 }, { lat: 27, long: 62 }, { lat: 21, long: 58 }, { lat: 13, long: 44 }, { lat: 30, long: 33.5 }, { lat: 64, long: 37 }],
//       europe: [{ lat: 37, long: -9 }, { lat: 43, long: -9 }, { lat: 44, long: 0 }, { lat: 48, long: -4 }, { lat: 53, long: 5 }, { lat: 56, long: 8 }, { lat: 54, long: 11 }, { lat: 55, long: 21 }, { lat: 59, long: 30 }, { lat: 60, long: 23 }, { lat: 61, long: 22 }, { lat: 65, long: 26 }, { lat: 65, long: 22 }, { lat: 60, long: 17 }, { lat: 59, long: 19 }, { lat: 56, long: 16 }, { lat: 56, long: 13 }, { lat: 60, long: 11 }, { lat: 60, long: 5 }, { lat: 69, long: 15 }, { lat: 70, long: 28 }, { lat: 68, long: 48 }, { lat: 36, long: 38 }, { lat: 45, long: 16 }, { lat: 45, long: 12 }, { lat: 40, long: 18 }, { lat: 37, long: 15 }, { lat: 40, long: 14 }, { lat: 44, long: 8 }, { lat: 41, long: 1 }, { lat: 37, long: -2 }, { lat: 37, long: -8 }, { lat: 37, long: -9 }],
//       britain: [{ lat: 50, long: -5 }, { lat: 54, long: -3 }, { lat: 57, long: -6 }, { lat: 57, long: -2 }, { lat: 51, long: 1 }, { lat: 50, long: -5 }],
//       madagaskar: [{ lat: -13, long: 49 }, { lat: -17, long: 43 }, { lat: -24, long: 44 }, { lat: -25, long: 47 }, { lat: -13, long: 49 }]
//     };

//     const updateState = (delta) => {
//       $.drag.force *= 0.8;
//       if ($.timing.speed) {
//         $.scroll.long += ($.timing.speed / 100) * delta;
//         if ($.scroll.long > 360) $.scroll.long = $.scroll.long % 360;
//         else if ($.scroll.long < 0) $.scroll.long += 360;
//       }
//     };

//     const drawSection = (ctx, section, drawBackside) => {
//       let hasStarted = false, limit = -25;
//       section.ground.forEach(p => {
//         if ((drawBackside && p.z < 0) || (!drawBackside && p.z >= limit)) {
//           if (!hasStarted) { ctx.beginPath(); hasStarted = true; }
//           ctx.lineTo(p.x, p.y);
//         }
//       });
//       section.top = drawBackside ? section.top.reverse() : section.top;
//       section.top.forEach(p => {
//         if ((drawBackside && p.z < 0) || (!drawBackside && p.z >= limit)) {
//           ctx.lineTo(p.x, p.y);
//         }
//       });
//       if (hasStarted) { ctx.closePath(); ctx.fill(); }
//     };

//     const drawMapPushPinBase = (ctx, basePos, topPos, color) => {
//       ctx.strokeStyle = color;
//       ctx.lineWidth = 7;
//       ctx.beginPath();
//       ctx.moveTo(basePos.x, basePos.y);
//       ctx.lineTo(topPos.x, topPos.y);
//       ctx.stroke();
//     };

//     const drawMapPushPin = (ctx, pos, color) => {
//       ctx.fillStyle = color;
//       ctx.beginPath();
//       ctx.arc(pos.x, pos.y, 20, 0, 2 * Math.PI);
//       ctx.fill();
//     };

//     const drawMarkers = (ctx, markers, drawFront) => {
//       for (let i = 0; i < markers.length; i++) {
//         const marker = markers[i];
//         let ground = latLongSphere(marker.lat + $.scroll.lat, marker.long + $.scroll.long, 630),
//             needleTop = latLongSphere(marker.lat + $.scroll.lat, marker.long + $.scroll.long, 730),
//             pinTop = latLongSphere(marker.lat + $.scroll.lat, marker.long + $.scroll.long, 750);

//         if (ground.z >= 0 && drawFront) {
//           drawMapPushPinBase(ctx, ground, needleTop, $.colors.pushPinBase);
//           drawMapPushPin(ctx, pinTop, $.colors.pushPin);
//         } else if (!drawFront) {
//           drawMapPushPin(ctx, pinTop, $.colors.pushPin);
//           drawMapPushPinBase(ctx, ground, needleTop, $.colors.pushPinBase);
//         }
//       }
//     };

//     const animateLoop = (time) => {
//       $.timing.delta = Math.abs($.timing.last - time);
//       $.timing.last = time;
//       updateState($.timing.delta);
//       $.ctx.clearRect(0, 0, $.canvas.width, $.canvas.height);
//       drawMarkers($.ctx, $.markers, false);

//       let continentNames = ['southamerica','northamerica','greenland','japan','africa','australia','asia','indonesia','europe','britain','madagaskar','papua','nz'];
//       let landPaths = [], se = [];

//       continentNames.forEach((name) => {
//         let paths = getLandMassPaths(name, 600, 30);
//         if (paths) {
//           $.ctx.fillStyle = $.colors.landShade;
//           paths.sections.forEach((section) => { se.push(section); drawSection($.ctx, section, true); });
//           if (paths.isVisible) landPaths.push(paths.top);
//         }
//       });

//       drawGlobe($.ctx, $.colors.ocean);
//       $.ctx.fillStyle = $.colors.landShade;
//       se.forEach((section) => drawSection($.ctx, section, false));
//       landPaths.forEach((path) => { $.ctx.fillStyle = $.colors.land; $.ctx.fill(path); });
//       drawMarkers($.ctx, $.markers, true);

//       requestAnimationFrame(animateLoop);
//     };

//     const handleClick = (e) => {
//       const rect = canvas.getBoundingClientRect();
//       const scaleX = canvas.width / rect.width;
//       const scaleY = canvas.height / rect.height;
//       const x = (e.clientX - rect.left) * scaleX;
//       const y = (e.clientY - rect.top) * scaleY;

//       for (let i = 0; i < $.markers.length; i++) {
//         const marker = $.markers[i];
//         const pinTop = latLongSphere(marker.lat + $.scroll.lat, marker.long + $.scroll.long, 750);
//         if (pinTop.z >= 0) {
//           const dist = Math.sqrt((x - pinTop.x) ** 2 + (y - pinTop.y) ** 2);
//           if (dist < 30) { setSelectedMarker(selectedMarker === i ? null : i); return; }
//         }
//       }
//     };

//     $.canvas.addEventListener('touchstart', dragStart, false);
//     $.canvas.addEventListener('mousedown', dragStart, false);
//     $.canvas.addEventListener('touchend', dragEnd, false);
//     $.canvas.addEventListener('mouseup', dragEnd, false);
//     $.canvas.addEventListener('touchmove', dragMove, false);
//     $.canvas.addEventListener('mousemove', dragMove, false);
//     $.canvas.addEventListener('mouseleave', dragEnd, false);
//     $.canvas.addEventListener('click', handleClick, false);

//     requestAnimationFrame(animateLoop);

//     return () => {
//       $.canvas.removeEventListener('touchstart', dragStart);
//       $.canvas.removeEventListener('mousedown', dragStart);
//       $.canvas.removeEventListener('touchend', dragEnd);
//       $.canvas.removeEventListener('mouseup', dragEnd);
//       $.canvas.removeEventListener('touchmove', dragMove);
//       $.canvas.removeEventListener('mousemove', dragMove);
//       $.canvas.removeEventListener('mouseleave', dragEnd);
//       $.canvas.removeEventListener('click', handleClick);
//     };
//   }, [selectedMarker]);

//   // Tailwind popup card for marker
//   return (
//     <div className="relative w-full h-full">
//       <style>{`
//         .globe { width:100%; height:auto; cursor:grab; display:block; margin:0 auto; }
//         .globe--dragging { cursor:grabbing; }
//       `}</style>

//       <canvas ref={canvasRef} className="globe" width={1800} height={1600} />

//       {selectedMarker !== null && (
//         <div className="absolute top-4 right-4 z-20 w-64 bg-white bg-opacity-95 rounded-lg border-2 border-[#a3b18a] shadow-lg p-4">
//           <div className="flex items-start justify-between mb-2">
//             <div className="flex items-center gap-2">
//               <MapPin size={18} className="text-[#588157]" />
//               <h4 className="text-[#344e41] font-semibold text-sm">{markersData[selectedMarker].name}</h4>
//             </div>
//             <button className="text-gray-500" onClick={() => setSelectedMarker(null)}>✕</button>
//           </div>

//           <div className="space-y-3 text-sm text-gray-700">
//             <div className="flex items-center gap-2">
//               <Users size={16} className="text-[#588157]" />
//               <div>
//                 <div className="text-xs text-gray-400">Households</div>
//                 <div className="font-semibold text-[#344e41]">{markersData[selectedMarker].data.households}</div>
//               </div>
//             </div>

//             <div className="flex items-center gap-2">
//               <Recycle size={16} className="text-[#588157]" />
//               <div>
//                 <div className="text-xs text-gray-400">Waste Collected</div>
//                 <div className="font-semibold text-[#344e41]">{markersData[selectedMarker].data.waste}</div>
//               </div>
//             </div>

//             <div className="flex items-center gap-2">
//               <TrendingUp size={16} className="text-[#588157]" />
//               <div>
//                 <div className="text-xs text-gray-400">CO₂ Saved</div>
//                 <div className="font-semibold text-[#588157]">{markersData[selectedMarker].data.co2Saved}</div>
//               </div>
//             </div>
//           </div>

//           <div className="mt-3">
//             <div className="w-full text-center py-1 rounded-md text-white font-semibold" style={{ background: 'linear-gradient(135deg,#a3b18a 0%,#588157 100%)' }}>Active Community</div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// const Landing = () => {
//   // original ecosphere palette
//   const palette = {
//     primary: 'text-[#2f855a]',
//     primaryBg: 'bg-[#a3b18a]',
//     primary500: '#2f855a'
//   };

//   const features = [
//     {
//       icon: BarChart3,
//       title: 'Carbon Footprint Tracking',
//       description: 'Monitor your environmental impact with detailed analytics and personalized insights. Track emissions from energy, transport, diet, and lifestyle.'
//     },
//     {
//       icon: Camera,
//       title: 'AI Waste Classification',
//       description: 'Use advanced AI to classify waste items instantly. Get proper disposal instructions and earn eco-points for responsible waste management.'
//     },
//     {
//       icon: Zap,
//       title: 'Energy Consumption Analysis',
//       description: 'Upload electricity bills and get detailed breakdowns. Identify high-consumption appliances and receive energy-saving recommendations.'
//     }
//   ];

//   const stats = [
//     { number: '10,000+', label: 'Active Users' },
//     { number: '50,000+', label: 'Waste Items Classified' },
//     { number: '2,500 tons', label: 'CO2 Tracked' },
//     { number: '95%', label: 'Accuracy Rate' }
//   ];

//   const testimonials = [
//     { name: 'Sarah Johnson', role: 'Environmental Scientist', content: 'Ecosphere helped me understand my carbon footprint better than any other app. The AI waste classification is incredibly accurate!', rating: 5 },
//     { name: 'Mike Chen', role: 'Sustainability Manager', content: 'The energy analysis feature is fantastic. I discovered my AC was consuming way more power than expected and made changes that saved money and emissions.', rating: 5 },
//     { name: 'Emily Rodriguez', role: 'College Student', content: 'As a student, I love how easy it is to track my environmental impact. The gamification with eco-points makes sustainability fun!', rating: 5 }
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-[#dad7cd] via-white to-[#f1f8f4] text-gray-800">
//       {/* Header */}
//       <header className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
//         <div className="flex items-center gap-3">
//           <div className="w-10 h-10 rounded-md flex items-center justify-center bg-[#a3b18a]">
//             <Leaf size={18} className="text-white" />
//           </div>
//           <div className="font-bold text-lg">Ecosphere</div>
//         </div>

//         <nav className="flex items-center gap-4">
//           <Link to="/features" className="text-sm hover:text-[#2f855a]">Features</Link>
//           <Link to="/pricing" className="text-sm hover:text-[#2f855a]">Pricing</Link>
//           <Link to="/api" className="text-sm hover:text-[#2f855a]">API</Link>
//           <Link to="/signup" className="ml-3 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#2f855a] text-white font-semibold hover:opacity-95">
//             Get Started <ArrowRight size={14} />
//           </Link>
//         </nav>
//       </header>

//       {/* Hero */}
//       <main className="max-w-7xl mx-auto px-6">
//         <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-12">
//           <div>
//             <div className="inline-flex items-center gap-2 bg-[#f5f3ea] text-[#2f855a] px-3 py-1 rounded-full text-sm font-semibold">
//               <Star size={14} /> Trusted by 10,000+ users
//             </div>

//             <h1 className="mt-6 text-3xl lg:text-5xl font-extrabold leading-tight text-gray-900">
//               Track Your Carbon Footprint with <span className="text-[#2f855a]">AI-Powered Insights</span>
//             </h1>

//             <p className="mt-4 text-lg text-gray-600 max-w-xl">
//               Join thousands of users making eco-friendly decisions. Monitor your environmental impact, classify waste with AI, and get personalized recommendations to reduce your carbon footprint.
//             </p>

//             <div className="mt-6 flex flex-col sm:flex-row gap-4">
//               <Link to="/signup" className="inline-flex items-center px-6 py-3 bg-[#2f855a] text-white rounded-lg font-semibold shadow hover:opacity-95">
//                 Get Started Free <ArrowRight size={16} className="ml-2" />
//               </Link>
//               <Link to="/login" className="inline-flex items-center px-6 py-3 border border-[#cfe5d1] rounded-lg text-[#2f855a] font-semibold">
//                 Sign In
//               </Link>
//             </div>

//             <div className="mt-6 flex gap-6 text-gray-600">
//               <div className="flex items-center gap-2"><MapPin size={16} className="text-[#2f855a]" /> Doorstep pickups</div>
//               <div className="flex items-center gap-2"><TrendingUp size={16} className="text-[#2f855a]" /> Impact tracking</div>
//               <div className="flex items-center gap-2"><CheckCircle size={16} className="text-[#2f855a]" /> Rewards</div>
//             </div>
//           </div>

//           <div>
//             <div className="rounded-lg overflow-hidden shadow-lg bg-white">
//               <div className="w-full h-80 lg:h-[520px]">
//                 {/* Interactive globe */}
//                 <InteractiveGlobe />
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Stats */}
//         <section className="py-8">
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
//             {stats.map((s, i) => (
//               <div key={i} className="text-center bg-white rounded-lg p-6 shadow-sm">
//                 <div className="text-2xl font-bold text-[#2f855a]">{s.number}</div>
//                 <div className="text-sm text-gray-600 mt-1">{s.label}</div>
//               </div>
//             ))}
//           </div>
//         </section>

//         {/* Features */}
//         <section className="py-12">
//           <h2 className="text-3xl font-bold text-center mb-6">Everything You Need to Go Green</h2>
//           <p className="text-center text-gray-600 max-w-2xl mx-auto mb-8">Our comprehensive platform provides all the tools you need to understand, track, and reduce your environmental impact.</p>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//             {features.map((f, idx) => {
//               const Icon = f.icon;
//               return (
//                 <div key={idx} className="p-6 rounded-xl bg-white shadow hover:shadow-md transition">
//                   <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 bg-[#f7faf6]">
//                     <Icon size={22} className="text-[#2f855a]" />
//                   </div>
//                   <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
//                   <p className="text-gray-600 text-sm">{f.description}</p>
//                 </div>
//               );
//             })}
//           </div>
//         </section>

//         {/* How it works */}
//         <section className="py-12">
//           <h2 className="text-2xl font-bold text-center mb-6">How it works</h2>
//           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
//             {[
//               { icon: Leaf, title: 'Sign up', text: 'Create your account and set a default pickup address.' },
//               { icon: () => <svg className="w-5 h-5" />, title: 'Schedule', text: 'Choose waste types and a preferred time slot.' },
//               { icon: () => <svg className="w-5 h-5" />, title: 'Collect', text: 'Verified recyclers collect and confirm your pickup.' },
//               { icon: BarChart3, title: 'Track & earn', text: 'Track impact and earn rewards for sustainable action.' }
//             ].map((s, idx) => {
//               const Icon = s.icon;
//               return (
//                 <div key={idx} className="p-6 bg-white rounded-lg shadow">
//                   <div className="flex items-center gap-4">
//                     <div className="w-12 h-12 rounded-lg bg-[#f7faf6] flex items-center justify-center">
//                       {typeof Icon === 'function' ? <Icon size={20} className="text-[#2f855a]" /> : null}
//                     </div>
//                     <div>
//                       <h4 className="font-semibold">{s.title}</h4>
//                       <p className="text-sm text-gray-600">{s.text}</p>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </section>

//         {/* Audience */}
//         <section className="py-12">
//           <h2 className="text-2xl font-bold text-center mb-6">Who is Ecosphere for?</h2>
//           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
//             {[
//               { to: '/signup/individual', icon: Leaf, title: 'Individuals', text: 'Pickup from your home, any time.' },
//               { to: '/signup/community', icon: Users, title: 'Communities', text: 'Coordinate society-wide recycling.' },
//               { to: '/signup/corporate', icon: () => <svg className="w-6 h-6" />, title: 'Corporates', text: 'Compliance, reporting, scheduled pickups.' },
//               { to: '/signup/recycler', icon: Recycle, title: 'Recyclers', text: 'Discover service requests in your area.' }
//             ].map((a, i) => {
//               const Icon = a.icon;
//               return (
//                 <Link key={i} to={a.to} className="block p-6 bg-white rounded-lg shadow hover:shadow-md">
//                   <div className="flex items-center gap-4">
//                     <div className="w-14 h-14 rounded-2xl bg-[#f7faf6] flex items-center justify-center">
//                       {typeof Icon === 'function' ? <Icon size={22} className="text-[#2f855a]" /> : null}
//                     </div>
//                     <div>
//                       <h4 className="font-semibold">{a.title}</h4>
//                       <p className="text-sm text-gray-600">{a.text}</p>
//                     </div>
//                   </div>
//                 </Link>
//               );
//             })}
//           </div>
//         </section>

//         {/* Testimonials */}
//         <section className="py-12">
//           <h2 className="text-2xl font-bold text-center mb-6">Loved by Environmentalists Worldwide</h2>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//             {testimonials.map((t, i) => (
//               <div key={i} className="p-6 bg-white rounded-lg shadow">
//                 <div className="mb-3 text-yellow-400">
//                   {Array.from({ length: t.rating }).map((_, idx) => <Star key={idx} size={14} />)}
//                 </div>
//                 <p className="italic text-gray-600">"{t.content}"</p>
//                 <div className="mt-4 flex items-center gap-3">
//                   <div className="w-10 h-10 rounded-full bg-[#a3b18a] text-white flex items-center justify-center font-semibold">{t.name.charAt(0)}</div>
//                   <div>
//                     <div className="font-semibold">{t.name}</div>
//                     <div className="text-sm text-gray-500">{t.role}</div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </section>

//         {/* FAQ */}
//         <section className="py-12">
//           <h2 className="text-2xl font-bold text-center mb-6">Frequently asked questions</h2>
//           <div className="max-w-3xl mx-auto space-y-4">
//             <details className="p-4 bg-white rounded-lg shadow">
//               <summary className="font-semibold cursor-pointer">How do pickups work?</summary>
//               <p className="mt-2 text-gray-600">Schedule a pickup through our platform, prepare your waste according to the selected types, and a verified recycler will collect it at your specified address and time.</p>
//             </details>
//             <details className="p-4 bg-white rounded-lg shadow">
//               <summary className="font-semibold cursor-pointer">Do I need to sort waste?</summary>
//               <p className="mt-2 text-gray-600">Basic sorting helps us process your waste more efficiently. When scheduling, you'll select waste types and receive simple guidelines on preparation.</p>
//             </details>
//             <details className="p-4 bg-white rounded-lg shadow">
//               <summary className="font-semibold cursor-pointer">Is there a fee?</summary>
//               <p className="mt-2 text-gray-600">Fees depend on waste type, quantity, and your location. You'll see transparent pricing details during the scheduling process after logging in.</p>
//             </details>
//           </div>
//         </section>

//         {/* CTA */}
//         <section className="py-12">
//           <div className="bg-[#2f855a] rounded-xl p-8 text-center text-white">
//             <h3 className="text-2xl font-bold">Ready to Make a Difference?</h3>
//             <p className="mt-2">Join thousands of users who are already reducing their carbon footprint. Start your sustainability journey today!</p>
//             <div className="mt-6 flex justify-center gap-4">
//               <Link to="/signup" className="px-6 py-3 rounded-md bg-white text-[#2f855a] font-semibold">Start Free Trial</Link>
//               <Link to="/login" className="px-6 py-3 rounded-md border border-white/40">Sign In</Link>
//             </div>
//             <div className="mt-6 flex justify-center gap-6 text-sm text-white/90">
//               <div className="flex items-center gap-2"><CheckCircle size={16} /> Free forever plan</div>
//               <div className="flex items-center gap-2"><CheckCircle size={16} /> No credit card required</div>
//               <div className="flex items-center gap-2"><CheckCircle size={16} /> Cancel anytime</div>
//             </div>
//           </div>
//         </section>
//       </main>

//       {/* Footer */}
//       <footer className="mt-12 bg-[#0f1720] text-[#cbd5cf]">
//         <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
//           <div>
//             <div className="flex items-center gap-3 mb-3">
//               <div className="w-10 h-10 rounded-md bg-[#a3b18a] flex items-center justify-center">
//                 <Leaf size={18} className="text-white" />
//               </div>
//               <div className="font-bold text-white">Ecosphere</div>
//             </div>
//             <p className="text-sm text-[#cbd5cf] max-w-xs">
//               Empowering individuals to track their carbon footprint and make eco-friendly decisions through AI-powered insights and personalized recommendations.
//             </p>
//             <div className="mt-4 flex gap-4 text-sm">
//               <div className="flex items-center gap-2"><Users size={16} /> 10,000+ Users</div>
//               <div className="flex items-center gap-2"><TrendingUp size={16} /> 95% Accuracy</div>
//             </div>
//           </div>

//           <div>
//             <h4 className="font-semibold text-white mb-3">Product</h4>
//             <ul className="space-y-2 text-sm">
//               <li><Link to="/features" className="hover:text-white">Features</Link></li>
//               <li><Link to="/pricing" className="hover:text-white">Pricing</Link></li>
//               <li><Link to="/api" className="hover:text-white">API</Link></li>
//               <li><Link to="/mobile" className="hover:text-white">Mobile App</Link></li>
//             </ul>
//           </div>

//           <div>
//             <h4 className="font-semibold text-white mb-3">Support</h4>
//             <ul className="space-y-2 text-sm">
//               <li><Link to="/help" className="hover:text-white">Help Center</Link></li>
//               <li><Link to="/contact" className="hover:text-white">Contact Us</Link></li>
//               <li><Link to="/privacy" className="hover:text-white">Privacy Policy</Link></li>
//               <li><Link to="/terms" className="hover:text-white">Terms of Service</Link></li>
//             </ul>
//           </div>
//         </div>

//         <div className="border-t border-[#15311f33] pt-6 pb-8 text-center text-sm text-[#9aa6a0]">
//           <div>&copy; {new Date().getFullYear()} Ecosphere. All rights reserved.</div>
//           <div className="mt-1">Made with 💚 for a sustainable future</div>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default Landing;


// src/pages/Landing.jsx
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Leaf,
  BarChart3,
  Camera,
  Zap,
  Users,
  TrendingUp,
  ArrowRight,
  CheckCircle,
  Star,
  MapPin,
  Recycle,
  Award,
  Shield,
  ChevronDown,
  Menu,
  X
} from 'lucide-react';

/* ============================
   Responsive detailed InteractiveGlobe
   - uses devicePixelRatio for crisp canvas
   - dynamic center & radius (no hardcoded 900/820/600)
   - click mapping fixed
   - preserved landmass drawing, markers & interaction
   ============================ */
const InteractiveGlobe = () => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [selectedMarker, setSelectedMarker] = useState(null);

  // Recycling locations with real data
  const markersData = [
    { name: 'Bengaluru', lat: 12.9716, long: 77.5946, data: { households: 156, waste: '890 kg', co2Saved: '2.1 tons' } },
    { name: 'Mumbai', lat: 19.0760, long: 72.8777, data: { households: 98, waste: '645 kg', co2Saved: '1.5 tons' } },
    { name: 'Delhi', lat: 28.7041, long: 77.1025, data: { households: 127, waste: '780 kg', co2Saved: '1.8 tons' } },
    { name: 'Chennai', lat: 13.0827, long: 80.2707, data: { households: 34, waste: '210 kg', co2Saved: '0.5 tons' } },
    { name: 'London', lat: 51.5074, long: -0.1278, data: { households: 142, waste: '760 kg', co2Saved: '1.7 tons' } },
    { name: 'New York', lat: 40.7128, long: -74.0060, data: { households: 188, waste: '980 kg', co2Saved: '2.3 tons' } },
    { name: 'Rio de Janeiro', lat: -22.9068, long: -43.1729, data: { households: 96, waste: '520 kg', co2Saved: '1.2 tons' } },
    { name: 'Nairobi', lat: -1.286389, long: 36.817223, data: { households: 68, waste: '310 kg', co2Saved: '0.8 tons' } },
    { name: 'Johannesburg', lat: -26.2041, long: 28.0473, data: { households: 77, waste: '420 kg', co2Saved: '1.0 tons' } },
    { name: 'Sydney', lat: -33.8688, long: 151.2093, data: { households: 132, waste: '680 kg', co2Saved: '1.6 tons' } },
    { name: 'Tokyo', lat: 35.6762, long: 139.6503, data: { households: 205, waste: '1.1 tons', co2Saved: '2.6 tons' } },
    { name: 'Jakarta', lat: -6.2088, long: 106.8456, data: { households: 120, waste: '640 kg', co2Saved: '1.5 tons' } },
    { name: 'Cairo', lat: 30.0444, long: 31.2357, data: { households: 110, waste: '600 kg', co2Saved: '1.4 tons' } },
    { name: 'Paris', lat: 48.8566, long: 2.3522, data: { households: 130, waste: '700 kg', co2Saved: '1.6 tons' } }
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');

    // globe state
    const $ = {
      canvas,
      ctx,
      centerX: 0,
      centerY: 0,
      radius: 600, // will be updated at resize
      scroll: { lat: 0, long: 20 },
      markers: markersData,
      timing: { speed: 16, delta: 0, last: 0 },
      drag: { start: { x: 0, y: 0, long: 0 }, force: 0, prevX: 0, isDragging: false },
      colors: {
        pushPinBase: '#969799',
        pushPin: '#ed5c50',
        land: '#a3b18a',
        landShade: '#588157',
        ocean: '#2A7B96'
      },
      complexShapes: {}
    };

    // helpers
    const lerp = (norm, min, max) => (max - min) * norm + min;
    const norm = (value, min, max) => (value - min) / (max - min);
    const map = (value, sourceMin, sourceMax, destMin, destMax) => lerp(norm(value, sourceMin, sourceMax), destMin, destMax);

    // resize to container with devicePixelRatio
    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.style.width = rect.width + 'px';
      canvas.style.height = rect.height + 'px';
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      // draw in CSS pixels by scaling
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // dynamic center and radius based on container
      $.centerX = rect.width / 2;
      $.centerY = rect.height / 2;
      // radius relative to smallest dimension
      $.radius = Math.min(rect.width, rect.height) * 0.45;
    };

    // drag handlers (adapted)
    const dragMove = (e) => {
      if ($.drag.isDragging) {
        let long = $.drag.start.long;
        const clientX = e.targetTouches ? e.targetTouches[0].clientX : e.clientX;
        const change = clientX - $.drag.start.x;
        const prevChange = clientX - $.drag.prevX;
        const canvasWidth = $.canvas.getBoundingClientRect().width;

        long += map(change, 0, canvasWidth, 0, 200);

        while (long < 0) long += 360;

        if (prevChange > 0 && $.drag.force < 0) $.drag.force = 0;
        else if (prevChange < 0 && $.drag.force > 0) $.drag.force = 0;

        $.drag.force += prevChange * (600 / canvasWidth);
        $.drag.prevX = clientX;
        $.scroll.long = Math.abs(long) % 360;
      }
    };

    const dragStart = (e) => {
      if (e.targetTouches) {
        e.preventDefault();
        $.drag.start = { x: e.targetTouches[0].clientX, y: e.targetTouches[0].clientY, long: $.scroll.long };
      } else {
        $.drag.start = { x: e.clientX, y: e.clientY, long: $.scroll.long };
      }
      $.timing.speed = 0;
      $.drag.isDragging = true;
      $.canvas.classList.add('globe--dragging');
    };

    const dragEnd = () => {
      if ($.drag.isDragging) {
        $.timing.speed = map($.drag.force, 0, 220, 0, 40);
        $.drag.isDragging = false;
        $.canvas.classList.remove('globe--dragging');
      }
    };

    // latitude/longitude -> sphere coords (uses dynamic center & radius)
    const latLongSphere = (lat, lon, radius) => {
      const cx = $.centerX;
      const cy = $.centerY;
      let x = cx,
          y = cy,
          z = 0;

      lon = -lon;
      const phi = (90 - lat) * (Math.PI / 180);
      const teta = (lon + 180) * (Math.PI / 180);

      // follow original transformations but relative to center/radius
      x -= -(radius * Math.sin(phi) * Math.cos(teta));
      y -= radius * Math.cos(phi);
      z = radius * Math.sin(phi) * Math.sin(teta);

      return { x, y, z };
    };

    // globe drawing using dynamic center/radius
    const drawGlobe = (ctx, color) => {
      ctx.beginPath();
      ctx.arc($.centerX, $.centerY, $.radius, 0, 2 * Math.PI);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
    };

    const getAngle = (p1, p2) => {
      const dy = p2.y - p1.y;
      const dx = p2.x - p1.x;
      let theta = Math.atan2(dy, dx);
      theta *= 180 / Math.PI;
      return theta;
    };

    const closeCurve = (path, curveStart, p, radius) => {
      const a1 = getAngle({ x: $.centerX, y: $.centerY }, curveStart);
      const a2 = getAngle({ x: $.centerX, y: $.centerY }, p);
      const compare = a1 - a2;
      const startAngle = a1 * (Math.PI / 180);
      const endAngle = a2 * (Math.PI / 180);

      path.arc($.centerX, $.centerY, radius, startAngle, endAngle, compare > 0 && compare < 180);
    };

    const distanceBetween = (p1, p2) => {
      const a = p1.long - p2.long;
      const b = p1.lat - p2.lat;
      return Math.hypot(a, b);
    };

    const complexify = (landmass, level) => {
      const complex = [];

      for (let i = 0; i < landmass.length - 1; i++) {
        const p1 = landmass[i],
              p2 = landmass[i + 1],
              steps = Math.floor(distanceBetween(p1, p2) / level);

        p1.edge = true;
        complex.push(p1);

        if (steps > 0) {
          const s = Math.floor(100 / steps);
          for (let j = 1; j <= steps; j++) {
            const percentage = j * s;
            if (percentage <= 100) {
              const p = {
                lat: map(percentage, 0, 100, p1.lat, p2.lat),
                long: map(percentage, 0, 100, p1.long, p2.long)
              };
              complex.push(p);
            }
          }
        }
      }

      const last = landmass.pop();
      last.edge = true;
      complex.push(last);
      return complex;
    };

    const getLandMassPaths = (name, radius, thickness) => {
      const landmassBasic = continents[name];
      let landmass = null;
      let first = true;
      const paths = { ground: new Path2D(), top: new Path2D(), sections: [], isVisible: false };
      let section = { ground: [], top: [] };

      if ($.complexShapes[name]) landmass = $.complexShapes[name];
      else {
        landmass = complexify(landmassBasic, 1);
        $.complexShapes[name] = landmass;
      }

      // rotate array so visible part is first
      for (let i = 0; i < landmass.length; i++) {
        const point = landmass[0];
        const p = latLongSphere(point.lat + $.scroll.lat, point.long + $.scroll.long, radius);
        if (p.z < 0) landmass.splice(0, 0, landmass.pop());
        else break;
      }

      let drawCurve = false, curveStart = null, sectionIsVisible = false;

      landmass.forEach((point) => {
        const p = latLongSphere(point.lat + $.scroll.lat, point.long + $.scroll.long, radius);
        const p2 = latLongSphere(point.lat + $.scroll.lat, point.long + $.scroll.long, radius + thickness);

        if (!sectionIsVisible && p.z > -radius * 0.33) sectionIsVisible = true;

        section.ground.push({ x: p.x, y: p.y, z: p.z });
        section.top.push({ x: p2.x, y: p2.y, z: p2.z });

        if (point.edge && !first) {
          if (sectionIsVisible) paths.sections.push(Object.assign({}, section));
          section = { ground: [{ x: p.x, y: p.y, z: p.z }], top: [{ x: p2.x, y: p2.y, z: p2.z }] };
          sectionIsVisible = false;
        }

        first = false;

        if (p.z > 0) {
          if (drawCurve) {
            drawCurve = false;
            closeCurve(paths.ground, curveStart, p, radius);
            closeCurve(paths.top, curveStart, p2, radius + thickness);
          } else {
            paths.ground.lineTo(p.x, p.y);
            paths.top.lineTo(p2.x, p2.y);
            paths.isVisible = true;
          }
        } else {
          if (!drawCurve) {
            drawCurve = true;
            curveStart = { x: p.x, y: p.y, z: p.z };
          }
        }
      });

      if (drawCurve) {
        drawCurve = false;
        const point = landmass.slice(-1)[0];
        const p = latLongSphere(point.lat + $.scroll.lat, point.long + $.scroll.long, radius);
        const p2 = latLongSphere(point.lat + $.scroll.lat, point.long + $.scroll.long, radius + thickness);
        closeCurve(paths.ground, curveStart, p, radius);
        closeCurve(paths.top, curveStart, p2, radius + thickness);
      }

      const p0 = latLongSphere(landmass[0].lat + $.scroll.lat, landmass[0].long + $.scroll.long, radius);
      const p02 = latLongSphere(landmass[0].lat + $.scroll.lat, landmass[0].long + $.scroll.long, radius + thickness);

      section.ground.push({ x: p0.x, y: p0.y, z: p0.z });
      section.top.push({ x: p02.x, y: p02.y, z: p02.z });

      if (section) paths.sections.push(Object.assign({}, section));

      return paths;
    };

    // continents data (same as original)
    const continents = {
      africa: [ { lat: 35.7, long: -5.8 }, { lat: 37.1, long: 10.9 }, { lat: 30, long: 32.2 }, { lat: 10.6, long: 44 }, { lat: 11.8, long: 51 }, { lat: -27.6, long: 30.5 }, { lat: -33.8, long: 18.6 }, { lat: 4.7, long: 9.2 }, { lat: 4.9, long: -7.7 }, { lat: 14.6, long: -16.8 }, { lat: 35.7, long: -5.8 } ],
      australia: [ { lat: -22, long: 114 }, { lat: -19, long: 121 }, { lat: -12, long: 130 }, { lat: -12, long: 136 }, { lat: -24, long: 153 }, { lat: -37, long: 150 }, { lat: -37, long: 140 }, { lat: -30, long: 131 }, { lat: -34, long: 115 }, { lat: -22, long: 114 } ],
      southamerica: [ { lat: 12, long: -73 }, { lat: 10, long: -61 }, { lat: -6, long: -34 }, { lat: -43, long: -62 }, { lat: -54, long: -67 }, { lat: -51, long: -74 }, { lat: -18, long: -70 }, { lat: -8, long: -77 }, { lat: -5, long: -81 }, { lat: 12, long: -73 } ],
      northamerica: [ { lat: 10, long: -72 }, { lat: 7, long: -75 }, { lat: 19, long: -104 }, { lat: 36, long: -121 }, { lat: 59, long: -140 }, { lat: 54, long: -167 }, { lat: 70, long: -163 }, { lat: 68, long: -137 }, { lat: 65, long: -88 }, { lat: 57, long: -92 }, { lat: 54, long: -80 }, { lat: 62, long: -75 }, { lat: 50, long: -54 }, { lat: 31, long: -80 }, { lat: 25, long: -79 }, { lat: 26, long: -81 }, { lat: 29, long: -84 }, { lat: 28, long: -96 }, { lat: 19, long: -95 }, { lat: 20, long: -87 }, { lat: 14, long: -83 }, { lat: 10, long: -72 } ],
      greenland: [ { lat: 78, long: -68 }, { lat: 81, long: -18 }, { lat: 69, long: -25 }, { lat: 60, long: -42 }, { lat: 67, long: -52 }, { lat: 78, long: -68 } ],
      japan: [ { lat: 45, long: 141 }, { lat: 43, long: 146 }, { lat: 35, long: 140 }, { lat: 31, long: 131 }, { lat: 34, long: 129 }, { lat: 36, long: 136 }, { lat: 39, long: 140 }, { lat: 45, long: 141 } ],
      indonesia: [ { lat: 7, long: 117 }, { lat: 5, long: 119 }, { lat: 0, long: 118 }, { lat: -4, long: 115 }, { lat: -3, long: 111 }, { lat: 2, long: 108 }, { lat: 7, long: 117 } ],
      papua: [ { lat: -1, long: 132 }, { lat: -3, long: 142 }, { lat: -10, long: 146 }, { lat: -7, long: 140 }, { lat: -6, long: 134 }, { lat: -1, long: 132 } ],
      nz: [ { lat: -35, long: 174 }, { lat: -38, long: 178 }, { lat: -46, long: 169 }, { lat: -45, long: 165 }, { lat: -38, long: 175 }, { lat: -35, long: 174 } ],
      asia: [ { lat: 64, long: 37 }, { lat: 73, long: 80 }, { lat: 66, long: 98 }, { lat: 69, long: 175 }, { lat: 60, long: 163 }, { lat: 38, long: 118 }, { lat: 28, long: 119 }, { lat: 23, long: 108 }, { lat: 12, long: 109 }, { lat: 9, long: 102 }, { lat: 23, long: 88 }, { lat: 16, long: 82 }, { lat: 7, long: 79 }, { lat: 25, long: 68 }, { lat: 27, long: 62 }, { lat: 21, long: 58 }, { lat: 13, long: 44 }, { lat: 30, long: 33.5 }, { lat: 64, long: 37 } ],
      europe: [ { lat: 37, long: -9 }, { lat: 43, long: -9 }, { lat: 44, long: 0 }, { lat: 48, long: -4 }, { lat: 53, long: 5 }, { lat: 56, long: 8 }, { lat: 54, long: 11 }, { lat: 55, long: 21 }, { lat: 59, long: 30 }, { lat: 60, long: 23 }, { lat: 61, long: 22 }, { lat: 65, long: 26 }, { lat: 65, long: 22 }, { lat: 60, long: 17 }, { lat: 59, long: 19 }, { lat: 56, long: 16 }, { lat: 56, long: 13 }, { lat: 60, long: 11 }, { lat: 60, long: 5 }, { lat: 69, long: 15 }, { lat: 70, long: 28 }, { lat: 68, long: 48 }, { lat: 36, long: 38 }, { lat: 45, long: 16 }, { lat: 45, long: 12 }, { lat: 40, long: 18 }, { lat: 37, long: 15 }, { lat: 40, long: 14 }, { lat: 44, long: 8 }, { lat: 41, long: 1 }, { lat: 37, long: -2 }, { lat: 37, long: -8 }, { lat: 37, long: -9 } ],
      britain: [ { lat: 50, long: -5 }, { lat: 54, long: -3 }, { lat: 57, long: -6 }, { lat: 57, long: -2 }, { lat: 51, long: 1 }, { lat: 50, long: -5 } ],
      madagaskar: [ { lat: -13, long: 49 }, { lat: -17, long: 43 }, { lat: -24, long: 44 }, { lat: -25, long: 47 }, { lat: -13, long: 49 } ]
    };

    const updateState = (delta) => {
      $.drag.force *= 0.8;

      if ($.timing.speed) {
        $.scroll.long += ($.timing.speed / 100) * delta;

        if ($.scroll.long > 360) $.scroll.long = $.scroll.long % 360;
        else if ($.scroll.long < 0) $.scroll.long += 360;
      }
    };

    const drawSection = (ctx, section, drawBackside) => {
      let hasStarted = false;
      const limit = -25;

      section.ground.forEach(p => {
        if ((drawBackside && p.z < 0) || (!drawBackside && p.z >= limit)) {
          if (!hasStarted) { ctx.beginPath(); hasStarted = true; }
          ctx.lineTo(p.x, p.y);
        }
      });

      section.top = drawBackside ? section.top.reverse() : section.top;

      section.top.forEach(p => {
        if ((drawBackside && p.z < 0) || (!drawBackside && p.z >= limit)) ctx.lineTo(p.x, p.y);
      });

      if (hasStarted) { ctx.closePath(); ctx.fill(); }
    };

    const drawMapPushPinBase = (ctx, basePos, topPos, color) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = Math.max(3, $.radius * 0.012);
      ctx.beginPath();
      ctx.moveTo(basePos.x, basePos.y);
      ctx.lineTo(topPos.x, topPos.y);
      ctx.stroke();
    };

    const drawMapPushPin = (ctx, pos, color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, Math.max(6, $.radius * 0.03), 0, 2 * Math.PI);
      ctx.fill();
    };

    const drawMarkers = (ctx, markers, drawFront) => {
      for (let i = 0; i < markers.length; i++) {
        const marker = markers[i];
        const ground = latLongSphere(marker.lat + $.scroll.lat, marker.long + $.scroll.long, $.radius * 1.05);
        const needleTop = latLongSphere(marker.lat + $.scroll.lat, marker.long + $.scroll.long, $.radius * 1.22);
        const pinTop = latLongSphere(marker.lat + $.scroll.lat, marker.long + $.scroll.long, $.radius * 1.25);

        if (ground.z >= 0 && drawFront) {
          drawMapPushPinBase(ctx, ground, needleTop, $.colors.pushPinBase);
          drawMapPushPin(ctx, pinTop, $.colors.pushPin);
        } else if (!drawFront) {
          drawMapPushPin(ctx, pinTop, $.colors.pushPin);
          drawMapPushPinBase(ctx, ground, needleTop, $.colors.pushPinBase);
        }
      }
    };

    // animation loop
    let raf = null;
    const animateLoop = (time) => {
      if (!$.timing.last) $.timing.last = time;
      $.timing.delta = Math.abs($.timing.last - time);
      $.timing.last = time;

      updateState($.timing.delta);

      // clear using CSS pixels (ctx is scaled)
      const cssWidth = $.canvas.width / (window.devicePixelRatio || 1);
      const cssHeight = $.canvas.height / (window.devicePixelRatio || 1);
      $.ctx.clearRect(0, 0, cssWidth, cssHeight);

      // draw backside markers then land backside
      drawMarkers($.ctx, $.markers, false);

      const continentNames = ['southamerica', 'northamerica', 'greenland', 'japan', 'africa', 'australia', 'asia', 'indonesia', 'europe', 'britain', 'madagaskar', 'papua', 'nz'];
      const landPaths = [];
      const se = [];

      continentNames.forEach((name) => {
        const paths = getLandMassPaths(name, $.radius, $.radius * 0.05);
        if (paths) {
          $.ctx.fillStyle = $.colors.landShade;
          paths.sections.forEach((section) => { se.push(section); drawSection($.ctx, section, true); });
          if (paths.isVisible) landPaths.push(paths.top);
        }
      });

      drawGlobe($.ctx, $.colors.ocean);

      $.ctx.fillStyle = $.colors.landShade;
      se.forEach(section => drawSection($.ctx, section, false));

      landPaths.forEach(path => { $.ctx.fillStyle = $.colors.land; $.ctx.fill(path); });

      drawMarkers($.ctx, $.markers, true);

      raf = requestAnimationFrame(animateLoop);
    };

    // click handler with correct mapping to CSS pixels
    const handleClick = (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = (e.clientX - rect.left);
      const y = (e.clientY - rect.top);

      for (let i = 0; i < $.markers.length; i++) {
        const marker = $.markers[i];
        const pinTop = latLongSphere(marker.lat + $.scroll.lat, marker.long + $.scroll.long, $.radius * 1.25);
        if (pinTop.z >= 0) {
          const dist = Math.hypot(x - pinTop.x, y - pinTop.y);
          const hitRadius = Math.max(12, $.radius * 0.03); // responsive hit radius
          if (dist < hitRadius) {
            setSelectedMarker(selectedMarker === i ? null : i);
            return;
          }
        }
      }
    };

    // set up listeners & initial sizing
    const onResize = () => resize();
    window.addEventListener('resize', onResize);
    resize();

    $.canvas.addEventListener('touchstart', dragStart, { passive: false });
    $.canvas.addEventListener('mousedown', dragStart, false);
    $.canvas.addEventListener('touchend', dragEnd, false);
    $.canvas.addEventListener('mouseup', dragEnd, false);
    $.canvas.addEventListener('touchmove', dragMove, { passive: true });
    $.canvas.addEventListener('mousemove', dragMove, false);
    $.canvas.addEventListener('mouseleave', dragEnd, false);
    $.canvas.addEventListener('click', handleClick, false);

    raf = requestAnimationFrame(animateLoop);

    // cleanup
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      $.canvas.removeEventListener('touchstart', dragStart);
      $.canvas.removeEventListener('mousedown', dragStart);
      $.canvas.removeEventListener('touchend', dragEnd);
      $.canvas.removeEventListener('mouseup', dragEnd);
      $.canvas.removeEventListener('touchmove', dragMove);
      $.canvas.removeEventListener('mousemove', dragMove);
      $.canvas.removeEventListener('mouseleave', dragEnd);
      $.canvas.removeEventListener('click', handleClick);
    };
  }, [selectedMarker]);

  // Tailwind popup (no Mantine)
  return (
    <div ref={containerRef} style={{ position: 'relative', width: '100%', height: '100%', minHeight: 360 }}>
      <style>{`
        .globe { width: 100%; height: 100%; cursor: grab; display:block; }
        .globe--dragging { cursor: grabbing; }
      `}</style>

      <canvas ref={canvasRef} className="globe" />

      {selectedMarker !== null && (
        <div className="absolute top-4 right-4 bg-white/98 rounded-lg border-2 border-[#a3b18a] shadow-xl p-4 min-w-[220px] z-30">
          <div className="flex justify-between items-start mb-2">
            <div className="flex items-center gap-2">
              <MapPin size={18} className="text-[#588157]" />
              <div className="font-semibold text-[#344e41]">{markersData[selectedMarker].name}</div>
            </div>
            <button onClick={() => setSelectedMarker(null)} className="text-gray-500 hover:text-gray-700">✕</button>
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-3">
              <Users size={16} className="text-[#588157]" />
              <div>
                <div className="text-xs text-gray-500">Households</div>
                <div className="font-semibold text-[#344e41]">{markersData[selectedMarker].data.households}</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Recycle size={16} className="text-[#588157]" />
              <div>
                <div className="text-xs text-gray-500">Waste Collected</div>
                <div className="font-semibold text-[#344e41]">{markersData[selectedMarker].data.waste}</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <TrendingUp size={16} className="text-[#588157]" />
              <div>
                <div className="text-xs text-gray-500">CO₂ Saved</div>
                <div className="font-semibold text-[#588157]">{markersData[selectedMarker].data.co2Saved}</div>
              </div>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-gray-100">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-white" style={{ background: 'linear-gradient(135deg,#a3b18a 0%,#588157 100%)' }}>
              Active Community
            </span>
          </div>
        </div>
      )}
    </div>
  );
};


/* ============================
   Landing page (keeps your layout, links & color palette)
   — I include the InteractiveGlobe component above
   ============================ */
const Landing = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    {
      icon: BarChart3,
      title: "Carbon Footprint Tracking",
      description: "Monitor your environmental impact with detailed analytics and personalized insights. Track emissions from energy, transport, diet, and lifestyle.",
      gradient: "from-primary-500 to-secondary-500",
      iconBg: "bg-primary-50"
    },
    {
      icon: Camera,
      title: "AI Waste Classification",
      description: "Use advanced AI to classify waste items instantly. Get proper disposal instructions and earn eco-points for responsible waste management.",
      gradient: "from-secondary-500 to-secondary-600",
      iconBg: "bg-secondary-50"
    },
    {
      icon: Zap,
      title: "Energy Consumption Analysis",
      description: "Upload electricity bills and get detailed breakdowns. Identify high-consumption appliances and receive energy-saving recommendations.",
      gradient: "from-accent-500 to-accent-600",
      iconBg: "bg-accent-50"
    }
  ];

  const stats = [
    { number: "10,000+", label: "Active Users", icon: Users },
    { number: "50,000+", label: "Waste Items Classified", icon: Recycle },
    { number: "2,500", label: "Tons CO₂ Tracked", icon: TrendingUp },
    { number: "95%", label: "Accuracy Rate", icon: Award }
  ];

  const steps = [
    { icon: Leaf, title: "Sign Up", description: "Create your account in under 60 seconds" },
    { icon: Camera, title: "Snap & Track", description: "Take photos of waste or upload energy bills" },
    { icon: BarChart3, title: "Get Insights", description: "View your personalized environmental dashboard" },
    { icon: Award, title: "Earn Rewards", description: "Collect eco-points and unlock achievements" }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Environmental Scientist",
      content: "Ecosphere helped me understand my carbon footprint better than any other app. The AI waste classification is incredibly accurate!",
      rating: 5
    },
    {
      name: "Mike Chen",
      role: "Sustainability Manager",
      content: "The energy analysis feature is fantastic. I discovered my AC was consuming way more power than expected and made changes that saved money and emissions.",
      rating: 5
    },
    {
      name: "Emily Rodriguez",
      role: "College Student",
      content: "As a student, I love how easy it is to track my environmental impact. The gamification with eco-points makes sustainability fun!",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <style>{`
        :root {
          --primary-50: #f0fdf4;
          --primary-100: #dcfce7;
          --primary-200: #bbf7d0;
          --primary-300: #86efac;
          --primary-400: #4ade80;
          --primary-500: #2f855a;
          --primary-600: #3a5a40;
          --primary-700: #344e41;
          --secondary-50: #f0fdfa;
          --secondary-200: #99f6e4;
          --secondary-500: #14b8a6;
          --accent-50: #fffbeb;
          --accent-500: #f59e0b;
        }
        .gradient-text {
          background: linear-gradient(135deg, var(--primary-500) 0%, var(--primary-600) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
      `}</style>

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-lg shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3">
              <Leaf className="h-8 w-8 text-primary-500" />
              <span className="text-2xl font-bold text-gray-900">Ecosphere</span>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-600 hover:text-primary-500 font-medium transition-colors">Features</a>
              <a href="#how-it-works" className="text-gray-600 hover:text-primary-500 font-medium transition-colors">How It Works</a>
              <a href="#impact" className="text-gray-600 hover:text-primary-500 font-medium transition-colors">Impact</a>
              <a href="#testimonials" className="text-gray-600 hover:text-primary-500 font-medium transition-colors">Testimonials</a>
              <Link to="/signup" className="px-6 py-2.5 bg-gradient-to-r from-[var(--primary-500)] to-[var(--secondary-500)] text-white font-semibold rounded-full hover:shadow-lg">
                Get Started
              </Link>
            </div>

            <button className="md:hidden text-gray-600" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle menu">
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden pb-4">
              <div className="flex flex-col space-y-4">
                <a href="#features" className="text-gray-600 hover:text-primary-500 font-medium">Features</a>
                <a href="#how-it-works" className="text-gray-600 hover:text-primary-500 font-medium">How It Works</a>
                <a href="#impact" className="text-gray-600 hover:text-primary-500 font-medium">Impact</a>
                <a href="#testimonials" className="text-gray-600 hover:text-primary-500 font-medium">Testimonials</a>
                <Link to="/signup" className="px-6 py-2.5 bg-gradient-to-r from-[var(--primary-500)] to-[var(--secondary-500)] text-white font-semibold rounded-full text-center">
                  Get Started
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary-50)] via-white to-[var(--secondary-50)]" />

        <div className="absolute top-20 left-10 w-72 h-72 rounded-full filter blur-3xl opacity-20" style={{ backgroundColor: 'var(--primary-200)' }} />
        <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full filter blur-3xl opacity-20" style={{ backgroundColor: 'var(--secondary-200)' }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center px-4 py-2 bg-primary-100 rounded-full mb-6">
                <Shield className="h-4 w-4 text-primary-600 mr-2" />
                <span className="text-sm font-semibold text-primary-700">Join 10,000+ eco-conscious users</span>
              </div>

              <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
                Track Your Carbon
                <span className="gradient-text block">Footprint with AI</span>
              </h1>

              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0">
                Transform your lifestyle with AI-powered insights. Monitor emissions, classify waste instantly, and make sustainable decisions with confidence.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
                <Link to="/signup" className="group inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-[var(--primary-500)] to-[var(--secondary-500)] text-white font-semibold rounded-xl hover:shadow-2xl transform transition-all duration-300">
                  Start Free Today
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>

                <Link to="/login" className="inline-flex items-center justify-center px-8 py-4 bg-white text-gray-700 font-semibold rounded-xl border-2 border-gray-200 hover:border-primary-300 hover:bg-[var(--primary-50)] transition-all duration-300">
                  Sign In
                </Link>
              </div>

              <div className="flex flex-wrap gap-6 justify-center lg:justify-start text-sm text-gray-600">
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-primary-500 mr-2" />
                  <span>Free forever</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-primary-500 mr-2" />
                  <span>No credit card</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-primary-500 mr-2" />
                  <span>Cancel anytime</span>
                </div>
              </div>
            </div>

            <div className="relative h-[600px]">
              <InteractiveGlobe />
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="h-8 w-8 text-gray-400" />
        </div>
      </section>

      {/* Stats */}
      <section id="impact" className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div key={index} className="text-center group">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[var(--primary-500)] to-[var(--secondary-500)] rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-4xl lg:text-5xl font-bold gradient-text mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-white via-[var(--primary-50)] to-[var(--secondary-50)]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
              Everything You Need to
              <span className="gradient-text block">Go Green</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive tools powered by AI to understand, track, and reduce your environmental impact
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div key={index} className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                  <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary-500)]/5 to-[var(--secondary-500)]/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                  <div className="relative">
                    <div className={`${feature.iconBg} w-16 h-16 rounded-2xl flex items-center justify-center mb-6`}>
                      <IconComponent className="h-8 w-8 text-primary-600" />
                    </div>

                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      {feature.title}
                    </h3>

                    <p className="text-gray-600 leading-relaxed mb-6">
                      {feature.description}
                    </p>

                    <div className={`inline-block px-4 py-2 bg-gradient-to-r ${feature.gradient} text-white text-sm font-semibold rounded-full`}>
                      Learn More →
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
              Get Started in
              <span className="gradient-text"> 4 Simple Steps</span>
            </h2>
            <p className="text-xl text-gray-600">
              Your journey to sustainability begins here
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div key={index} className="relative">
                  <div className="relative bg-gradient-to-br from-[var(--primary-50)] to-[var(--secondary-50)] rounded-2xl p-8 hover:shadow-xl transition-all duration-300">
                    <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-[var(--primary-500)] to-[var(--secondary-500)] rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
                      {index + 1}
                    </div>

                    <div className="bg-white w-16 h-16 rounded-xl flex items-center justify-center mb-4 mx-auto">
                      <IconComponent className="h-8 w-8 text-primary-600" />
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-2 text-center">
                      {step.title}
                    </h3>

                    <p className="text-gray-600 text-center text-sm">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-32 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Loved by Environmentalists
              <span className="gradient-text block">Worldwide</span>
            </h2>
            <p className="text-xl text-gray-600">
              See what our users are saying about their sustainability journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic leading-relaxed">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                    <span className="text-primary-600 font-semibold text-lg">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div className="ml-4">
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary-600)] via-[var(--primary-500)] to-[var(--secondary-500)]" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Leaf className="h-16 w-16 text-white mx-auto mb-6 animate-fadeIn" />

          <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6">
            Ready to Make a Difference?
          </h2>

          <p className="text-xl text-[rgba(255,255,255,0.9)] mb-12 max-w-2xl mx-auto">
            Join thousands of users reducing their carbon footprint. Start your sustainability journey today—completely free.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link to="/signup" className="group inline-flex items-center justify-center px-8 py-4 bg-white text-[var(--primary-600)] font-semibold rounded-xl hover:bg-gray-50 shadow-xl">
              Start Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>

            <Link to="/login" className="inline-flex items-center justify-center px-8 py-4 bg-[var(--primary-600)] text-white font-semibold rounded-xl border-2 border-[rgba(255,255,255,0.15)]">
              Sign In
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-8 text-[rgba(255,255,255,0.95)]">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5" />
              <span>Free forever plan</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5" />
              <span>Cancel anytime</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <Leaf className="h-10 w-10 text-primary-400" />
                <span className="text-3xl font-bold">Ecosphere</span>
              </div>
              <p className="text-gray-300 mb-6 max-w-md leading-relaxed">
                Empowering individuals to track their carbon footprint and make eco-friendly decisions through AI-powered insights.
              </p>
              <div className="flex items-center space-x-6 text-sm text-gray-400">
                <div className="flex items-center">
                  <Users className="h-4 w-4 mr-2" />
                  <span>10,000+ Users</span>
                </div>
                <div className="flex items-center">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  <span>95% Accuracy</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Product</h3>
              <ul className="space-y-3 text-gray-300">
                <li><Link to="/features" className="hover:text-primary-400 transition-colors">Features</Link></li>
                <li><Link to="/pricing" className="hover:text-primary-400 transition-colors">Pricing</Link></li>
                <li><Link to="/api" className="hover:text-primary-400 transition-colors">API</Link></li>
                <li><Link to="/mobile" className="hover:text-primary-400 transition-colors">Mobile App</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Support</h3>
              <ul className="space-y-3 text-gray-300">
                <li><Link to="/help" className="hover:text-primary-400 transition-colors">Help Center</Link></li>
                <li><Link to="/contact" className="hover:text-primary-400 transition-colors">Contact Us</Link></li>
                <li><Link to="/privacy" className="hover:text-primary-400 transition-colors">Privacy Policy</Link></li>
                <li><Link to="/terms" className="hover:text-primary-400 transition-colors">Terms of Service</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p className="mb-2">&copy; {new Date().getFullYear()} Ecosphere. All rights reserved.</p>
            <p className="flex items-center justify-center">
              Made with <span className="text-red-500 mx-1">💚</span> for a sustainable future
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
