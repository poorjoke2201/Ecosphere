// import React, { useEffect, useRef, useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';
// import '../styles/AuthForm.css';

// const Signup = () => {
//     const nameRef = useRef(null);
//     const emailRef = useRef(null);
//     const passwordRef = useRef(null);
//     const confirmPasswordRef = useRef(null);
//     const showPasswordCheckRef = useRef(null);
//     const showConfirmPasswordCheckRef = useRef(null);
//     const navigate = useNavigate();
//     const { signup, error, clearError, isAuthenticated } = useAuth();
//     const [isLoading, setIsLoading] = useState(false);
//     const [signupError, setSignupError] = useState('');

//     // Redirect if already authenticated
//     useEffect(() => {
//         if (isAuthenticated()) {
//             navigate('/dashboard');
//         }
//     }, [isAuthenticated, navigate]);

//     // Clear error on unmount
//     useEffect(() => {
//         return () => {
//             clearError();
//         };
//     }, [clearError]);

//     // Update signup error when auth error changes
//     useEffect(() => {
//         if (error) {
//             setSignupError(error);
//         }
//     }, [error]);

//     useEffect(() => {
//         const loadGSAP = () => {
//             return new Promise((resolve, reject) => {
//                 if (window.TweenMax && window.Expo && window.Power2 && window.Quad) {
//                     resolve();
//                     return;
//                 }

//                 const script = document.createElement('script');
//                 script.src = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/2.1.3/TweenMax.min.js';
//                 script.onload = () => {
//                     const morphScript = document.createElement('script');
//                     morphScript.src = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/2.1.3/plugins/MorphSVGPlugin.min.js';
//                     morphScript.onload = resolve;
//                     morphScript.onerror = () => {
//                         console.warn('MorphSVG plugin not loaded');
//                         resolve(); 
//                     };
//                     document.head.appendChild(morphScript);
//                 };
//                 script.onerror = reject;
//                 document.head.appendChild(script);
//             });
//         };

//         loadGSAP().then(() => {
//             if (!window.TweenMax || !window.Expo || !window.Power2 || !window.Quad) {
//                 console.error("GSAP is required for animations");
//                 return;
//             }

//             const TweenMax = window.TweenMax;
//             const Expo = window.Expo;
//             const Power2 = window.Power2;
//             const Quad = window.Quad;

//             const nameInput = nameRef.current;
//             const email = emailRef.current;
//             const password = passwordRef.current;
//             const confirmPassword = confirmPasswordRef.current;
//             const showPasswordCheck = showPasswordCheckRef.current;
//             const showConfirmPasswordCheck = showConfirmPasswordCheckRef.current;
            
//             const showPasswordToggle = document.querySelector('#showPasswordToggle');
//             const showConfirmPasswordToggle = document.querySelector('#showConfirmPasswordToggle');
            
//             const mySVG = document.querySelector('.svgContainer');
//             const twoFingers = document.querySelector('.armR .twoFingers'); 
//             const armL = document.querySelector('.armL');
//             const armR = document.querySelector('.armR');
//             const eyeL = document.querySelector('.eyeL');
//             const eyeR = document.querySelector('.eyeR');
//             const nose = document.querySelector('.nose');
//             const mouth = document.querySelector('.mouth');
//             const mouthBG = document.querySelector('.mouthBG');
//             const mouthSmallBG = document.querySelector('.mouthSmallBG');
//             const mouthMediumBG = document.querySelector('.mouthMediumBG');
//             const mouthLargeBG = document.querySelector('.mouthLargeBG');
//             const mouthMaskPath = document.querySelector('#mouthMaskPath');
//             const mouthOutline = document.querySelector('.mouthOutline');
//             const tooth = document.querySelector('.tooth');
//             const tongue = document.querySelector('.tongue');
//             const chin = document.querySelector('.chin');
//             const face = document.querySelector('.face');
//             const eyebrow = document.querySelector('.eyebrow');
//             const outerEarL = document.querySelector('.earL .outerEar');
//             const outerEarR = document.querySelector('.earR .outerEar');
//             const earHairL = document.querySelector('.earL .earHair');
//             const earHairR = document.querySelector('.earR .earHair');
//             const hair = document.querySelector('.hair');
//             const bodyBG = document.querySelector('.bodyBGnormal');
//             const bodyBGchanged = document.querySelector('.bodyBGchanged'); 

//             if (!email || !password || !nameInput || !confirmPassword || !mySVG || !showPasswordCheck || !showConfirmPasswordCheck || !showPasswordToggle || !showConfirmPasswordToggle || !twoFingers || !bodyBG || !bodyBGchanged) {
//                 console.error("Missing required DOM elements");
//                 return;
//             }

//             let mouthStatus = "small";
//             let eyesCovered = false; 
//             let activeElement = null; 
//             let showPasswordClicked = false; 
//             let blinking = null; 
//             let eyeScale = 1; 

//             const eyeMaxHorizD = 20;
//             const eyeMaxVertD = 10;
//             const noseMaxHorizD = 23;
//             const noseMaxVertD = 10;
//             const chinMin = 0.5; 
            
//             let svgCoords, emailCoords, screenCenter, emailScrollMax;
//             let eyeLCoords, eyeRCoords, noseCoords, mouthCoords;
            
//             function getRandomInt(max) {
//                 return Math.floor(Math.random() * Math.floor(max));
//             }

//             function getAngle(x1, y1, x2, y2) {
//                 return Math.atan2(y1 - y2, x1 - x2);
//             }

//             function getPosition(el) {
//                 let xPos = 0;
//                 let yPos = 0;

//                 while (el) {
//                     if (el.tagName === "BODY") {
//                         const xScroll = el.scrollLeft || document.documentElement.scrollLeft;
//                         const yScroll = el.scrollTop || document.documentElement.scrollTop;
//                         xPos += (el.offsetLeft - xScroll + el.clientLeft);
//                         yPos += (el.offsetTop - yScroll + el.clientTop);
//                     } else {
//                         xPos += (el.offsetLeft - el.scrollLeft + el.clientLeft);
//                         yPos += (el.offsetTop - el.scrollTop + el.clientTop);
//                     }
//                     el = el.offsetParent;
//                 }
//                 return { x: xPos, y: yPos };
//             }

//             function calculateFaceMove(e) {
//                 let carPos = email.selectionEnd;
//                 if(carPos === null || carPos === 0) {
//                     carPos = email.value.length;
//                 }
                
//                 const div = document.createElement('div');
//                 const span = document.createElement('span');
//                 const copyStyle = getComputedStyle(email);
                
//                 [].forEach.call(copyStyle, function(prop){
//                     div.style[prop] = copyStyle[prop];
//                 });
                
//                 div.style.position = 'absolute';
//                 document.body.appendChild(div);
//                 div.textContent = email.value.substr(0, carPos);
//                 span.textContent = email.value.substr(carPos) || '.';
//                 div.appendChild(span);
                
//                 const caretCoords = getPosition(span);
//                 let dFromC, targetX, targetY;

//                 if(email.scrollWidth <= emailScrollMax) {
//                     targetX = emailCoords.x + caretCoords.x;
//                     dFromC = screenCenter - targetX;
//                 } else {
//                     targetX = emailCoords.x + email.clientWidth - 10; 
//                     dFromC = screenCenter - targetX;
//                 }
                
//                 targetY = emailCoords.y + (email.offsetHeight / 2) - 10;
                
//                 const eyeLAngle = getAngle(eyeLCoords.x, eyeLCoords.y, targetX, targetY);
//                 const eyeRAngle = getAngle(eyeRCoords.x, eyeRCoords.y, targetX, targetY);
//                 const noseAngle = getAngle(noseCoords.x, noseCoords.y, targetX, targetY);
//                 const mouthAngle = getAngle(mouthCoords.x, mouthCoords.y, targetX, targetY);
                
//                 const eyeLX = Math.cos(eyeLAngle) * eyeMaxHorizD;
//                 const eyeLY = Math.sin(eyeLAngle) * eyeMaxVertD;
//                 const eyeRX = Math.cos(eyeRAngle) * eyeMaxHorizD;
//                 const eyeRY = Math.sin(eyeRAngle) * eyeMaxVertD;
//                 const noseX = Math.cos(noseAngle) * noseMaxHorizD;
//                 const noseY = Math.sin(noseAngle) * noseMaxVertD;
//                 const mouthX = Math.cos(mouthAngle) * noseMaxHorizD;
//                 const mouthY = Math.sin(mouthAngle) * noseMaxVertD;
//                 const mouthR = Math.cos(mouthAngle) * 6;
//                 const chinX = mouthX * 0.8;
//                 const chinY = mouthY * 0.5;
//                 let chinS = 1 - ((dFromC * 0.15) / 100);
//                 if(chinS > 1) {
//                     chinS = 1 - (chinS - 1);
//                     if(chinS < chinMin) {
//                         chinS = chinMin;	
//                     }
//                 }
//                 const faceX = mouthX * 0.3;
//                 const faceY = mouthY * 0.4;
//                 const faceSkew = Math.cos(mouthAngle) * 5;
//                 const eyebrowSkew = Math.cos(mouthAngle) * 25;
//                 const outerEarX = Math.cos(mouthAngle) * 4;
//                 const outerEarY = Math.cos(mouthAngle) * 5;
//                 const hairX = Math.cos(mouthAngle) * 6;
//                 const hairS = 1.2;
                
//                 TweenMax.to(eyeL, 1, {x: -eyeLX, y: -eyeLY, ease: Expo.easeOut});
//                 TweenMax.to(eyeR, 1, {x: -eyeRX, y: -eyeRY, ease: Expo.easeOut});
//                 TweenMax.to(nose, 1, {x: -noseX, y: -noseY, rotation: mouthR, transformOrigin: "center center", ease: Expo.easeOut});
//                 TweenMax.to(mouth, 1, {x: -mouthX, y: -mouthY, rotation: mouthR, transformOrigin: "center center", ease: Expo.easeOut});
//                 TweenMax.to(chin, 1, {x: -chinX, y: -chinY, scaleY: chinS, ease: Expo.easeOut});
//                 TweenMax.to(face, 1, {x: -faceX, y: -faceY, skewX: -faceSkew, transformOrigin: "center top", ease: Expo.easeOut});
//                 TweenMax.to(eyebrow, 1, {x: -faceX, y: -faceY, skewX: -eyebrowSkew, transformOrigin: "center top", ease: Expo.easeOut});
//                 TweenMax.to(outerEarL, 1, {x: outerEarX, y: -outerEarY, ease: Expo.easeOut});
//                 TweenMax.to(outerEarR, 1, {x: outerEarX, y: outerEarY, ease: Expo.easeOut});
//                 TweenMax.to(earHairL, 1, {x: -outerEarX, y: -outerEarY, ease: Expo.easeOut});
//                 TweenMax.to(earHairR, 1, {x: -outerEarX, y: outerEarY, ease: Expo.easeOut});
//                 TweenMax.to(hair, 1, {x: hairX, scaleY: hairS, transformOrigin: "center bottom", ease: Expo.easeOut});
                
//                 document.body.removeChild(div);
//             }

//             function onEmailInput(e) {
//                 calculateFaceMove(e);
//                 const value = e.target.value;

//                 if(value.length > 0) {
//                     if(value.includes("@")) {
//                         if(mouthStatus !== "large") {
//                             mouthStatus = "large";
//                             TweenMax.to([mouthBG, mouthOutline, mouthMaskPath], 1, {morphSVG: mouthLargeBG, ease: Expo.easeOut});
//                             TweenMax.to(tooth, 1, {x: 3, y: -2, ease: Expo.easeOut});
//                             TweenMax.to(tongue, 1, {y: 2, ease: Expo.easeOut});
//                             TweenMax.to([eyeL, eyeR], 1, {scaleX: 0.65, scaleY: 0.65, ease: Expo.easeOut, transformOrigin: "center center"});
//                             eyeScale = 0.65;
//                         }
//                     } else {
//                         if(mouthStatus !== "medium") {
//                             mouthStatus = "medium";
//                             TweenMax.to([mouthBG, mouthOutline, mouthMaskPath], 1, {morphSVG: mouthMediumBG, ease: Expo.easeOut});
//                             TweenMax.to(tooth, 1, {x: 0, y: 0, ease: Expo.easeOut});
//                             TweenMax.to(tongue, 1, {x: 0, y: 1, ease: Expo.easeOut});
//                             TweenMax.to([eyeL, eyeR], 1, {scaleX: 0.85, scaleY: 0.85, ease: Expo.easeOut});
//                             eyeScale = 0.85;
//                         }
//                     }
//                 } else {
//                     if(mouthStatus !== "small") {
//                         mouthStatus = "small";
//                         TweenMax.to([mouthBG, mouthOutline, mouthMaskPath], 1, {morphSVG: mouthSmallBG, ease: Expo.easeOut});
//                         TweenMax.to(tooth, 1, {x: 0, y: 0, ease: Expo.easeOut});
//                         TweenMax.to(tongue, 1, {y: 0, ease: Expo.easeOut});
//                         TweenMax.to([eyeL, eyeR], 1, {scaleX: 1, scaleY: 1, ease: Expo.easeOut});
//                         eyeScale = 1;
//                     }
//                 }
//             }

//             function onEmailFocus(e) {
//                 activeElement = "email";
//                 e.target.parentElement.classList.add("focusWithText");
//                 stopBlinking();
//                 calculateFaceMove(e); 
//                 onEmailInput(e);
//             }

//             function onEmailBlur(e) {
//                 activeElement = null;
//                 setTimeout(function() {
//                     if(activeElement !== "email") {
//                         if(e.target.value === "") {
//                             e.target.parentElement.classList.remove("focusWithText");
//                         }
//                         startBlinking(5); 
//                         resetFace();
//                     }
//                 }, 100);
//             }

//             function onNameFocus(e) {
//                 activeElement = "name";
//                 e.target.parentElement.classList.add("focusWithText");
//                 stopBlinking();
//                 resetFace(); 
//             }

//             function onNameBlur(e) {
//                 activeElement = null;
//                 if(e.target.value === "") {
//                     e.target.parentElement.classList.remove("focusWithText");
//                 }
//                 startBlinking(5); 
//                 resetFace();
//             }
            
//             function onPasswordFocus() {
//                 activeElement = "password";
//                 if(!eyesCovered) {
//                     coverEyes();
//                 }
//             }

//             function onPasswordBlur() {
//                 activeElement = null;
//                 setTimeout(function() {
//                     const isToggleOrPassword = activeElement === "toggle-password" || activeElement === "toggle-confirm" || activeElement === "password" || activeElement === "confirm-password";
//                     if (!isToggleOrPassword && !showPasswordCheck.checked && !showConfirmPasswordCheck.checked) {
//                         uncoverEyes();
//                     }
//                 }, 100);
//             }

//             function onConfirmPasswordFocus() {
//                 activeElement = "confirm-password";
//                 if(!eyesCovered) {
//                     coverEyes();
//                 }
//             }

//             function onConfirmPasswordBlur() {
//                 activeElement = null;
//                 setTimeout(function() {
//                     const isToggleOrPassword = activeElement === "toggle-password" || activeElement === "toggle-confirm" || activeElement === "password" || activeElement === "confirm-password";
//                     if (!isToggleOrPassword && !showPasswordCheck.checked && !showConfirmPasswordCheck.checked) {
//                         uncoverEyes();
//                     }
//                 }, 100);
//             }

//             function spreadFingers() {
//                 TweenMax.to(twoFingers, 0.35, {transformOrigin: "bottom left", rotation: 30, x: -9, y: -2, ease: Power2.easeInOut});
//             }

//             function closeFingers() {
//                 TweenMax.to(twoFingers, 0.35, {transformOrigin: "bottom left", rotation: 0, x: 0, y: 0, ease: Power2.easeInOut});
//             }

//             function coverEyes() {
//                 if (eyesCovered) return;
//                 stopBlinking(); 
//                 TweenMax.killTweensOf([armL, armR]);
//                 TweenMax.set([armL, armR], {visibility: "visible"});
                
//                 closeFingers(); 
                
//                 TweenMax.to(armL, 0.45, {x: -93, y: 10, rotation: 0, ease: Quad.easeOut});
//                 TweenMax.to(armR, 0.45, {x: -93, y: 10, rotation: 0, ease: Quad.easeOut, delay: 0.1});
                
//                 TweenMax.to(bodyBG, 0.45, {morphSVG: bodyBGchanged, ease: Quad.easeOut}); 
//                 eyesCovered = true;
//             }

//             function uncoverEyes() {
//                 if (!eyesCovered) return;
                
//                 const isPasswordChecked = showPasswordCheck.checked || showConfirmPasswordCheck.checked;
//                 if (isPasswordChecked) return;

//                 TweenMax.killTweensOf([armL, armR]);
//                 closeFingers();
                
//                 TweenMax.to(armL, 1.35, {y: 220, ease: Quad.easeOut, delay: 0.1});
//                 TweenMax.to(armL, 1.35, {rotation: 105, ease: Quad.easeOut, delay: 0.2});
//                 TweenMax.to(armR, 1.35, {y: 220, ease: Quad.easeOut}); 
//                 TweenMax.to(armR, 1.35, {rotation: -105, ease: Quad.easeOut, delay: 0.1, onComplete: function() {
//                     TweenMax.set([armL, armR], {visibility: "hidden"});
//                     startBlinking(1);
//                 }});
//                 TweenMax.to(bodyBG, 0.45, {morphSVG: bodyBG, ease: Quad.easeOut});
//                 eyesCovered = false;
//             }
            
//             function resetFace() {
//                 TweenMax.to([eyeL, eyeR], 1, {x: 0, y: 0, ease: Expo.easeOut});
//                 TweenMax.to(nose, 1, {x: 0, y: 0, scaleX: 1, scaleY: 1, ease: Expo.easeOut});
//                 TweenMax.to(mouth, 1, {x: 0, y: 0, rotation: 0, ease: Expo.easeOut});
//                 TweenMax.to(chin, 1, {x: 0, y: 0, scaleY: 1, ease: Expo.easeOut});
//                 TweenMax.to([face, eyebrow], 1, {x: 0, y: 0, skewX: 0, ease: Expo.easeOut});
//                 TweenMax.to([outerEarL, outerEarR, earHairL, earHairR, hair], 1, {x: 0, y: 0, scaleY: 1, ease: Expo.easeOut});
//             }

//             function startBlinking(delay) {
//                 if (blinking) return; 
//                 if(delay) {
//                     delay = getRandomInt(delay);
//                 } else {
//                     delay = 1;
//                 }
//                 blinking = TweenMax.to([eyeL, eyeR], .1, {delay: delay, scaleY: 0, yoyo: true, repeat: 1, transformOrigin: "center center", onComplete: function() {
//                     blinking = null; 
//                     startBlinking(12);
//                 }});
//             }

//             function stopBlinking() {
//                 if (blinking) {
//                     blinking.kill();
//                     blinking = null;
//                     TweenMax.set([eyeL, eyeR], {scaleY: eyeScale});
//                 }
//             }
            
//             function onPasswordToggleChange(e) {
//                 const isChecked = e.target.checked;
//                 const targetInput = e.target.id === 'showPasswordCheck' ? password : confirmPassword;
                
//                 setTimeout(function() {
//                     if(isChecked) {
//                         targetInput.type = "text";
//                         spreadFingers();
//                     } else {
//                         targetInput.type = "password";
//                         closeFingers();
//                     }	
//                 }, 100);
//             }
            
//             function onPasswordToggleFocus(e) {
//                 activeElement = e.target.id === 'showPasswordCheck' ? "toggle-password" : "toggle-confirm";
//                 if(!eyesCovered) {
//                     coverEyes();
//                 }
//             }

//             function onPasswordToggleBlur() {
//                 activeElement = null;
//                 if(!showPasswordClicked) {
//                     setTimeout(function() {
//                         const isPasswordFocused = document.activeElement.id === 'signup-password' || document.activeElement.id === 'confirm-password';
//                         const isToggleOrPassword = activeElement === "toggle-password" || activeElement === "toggle-confirm" || isPasswordFocused;
                        
//                         if (!isToggleOrPassword && !showPasswordCheck.checked && !showConfirmPasswordCheck.checked) {
//                             uncoverEyes();
//                         }
//                     }, 100);
//                 }
//             }

//             function onPasswordToggleMouseDown() {
//                 showPasswordClicked = true;
//             }

//             function onPasswordToggleMouseUp() {
//                 showPasswordClicked = false;
//             }

//             function initSignupForm() {
//                 svgCoords = getPosition(mySVG);
//                 emailCoords = getPosition(email);
//                 screenCenter = svgCoords.x + (mySVG.offsetWidth / 2);
//                 eyeLCoords = {x: svgCoords.x + 84, y: svgCoords.y + 76};
//                 eyeRCoords = {x: svgCoords.x + 113, y: svgCoords.y + 76};
//                 noseCoords = {x: svgCoords.x + 97, y: svgCoords.y + 81};
//                 mouthCoords = {x: svgCoords.x + 100, y: svgCoords.y + 100};
                
//                 emailScrollMax = email.scrollWidth;
                
//                 nameInput.addEventListener('focus', onNameFocus);
//                 nameInput.addEventListener('blur', onNameBlur);
//                 email.addEventListener('focus', onEmailFocus);
//                 email.addEventListener('blur', onEmailBlur);
//                 email.addEventListener('input', onEmailInput);
//                 password.addEventListener('focus', onPasswordFocus);
//                 password.addEventListener('blur', onPasswordBlur);
//                 confirmPassword.addEventListener('focus', onConfirmPasswordFocus);
//                 confirmPassword.addEventListener('blur', onConfirmPasswordBlur);

//                 showPasswordCheck.addEventListener('change', onPasswordToggleChange);
//                 showPasswordCheck.addEventListener('focus', onPasswordToggleFocus);
//                 showPasswordCheck.addEventListener('blur', onPasswordToggleBlur);
//                 showPasswordToggle.addEventListener('mouseup', onPasswordToggleMouseUp);
//                 showPasswordToggle.addEventListener('mousedown', onPasswordToggleMouseDown);
                
//                 showConfirmPasswordCheck.addEventListener('change', onPasswordToggleChange);
//                 showConfirmPasswordCheck.addEventListener('focus', onPasswordToggleFocus);
//                 showConfirmPasswordCheck.addEventListener('blur', onPasswordToggleBlur);
//                 showConfirmPasswordToggle.addEventListener('mouseup', onPasswordToggleMouseUp);
//                 showConfirmPasswordToggle.addEventListener('mousedown', onPasswordToggleMouseDown);
                
//                 TweenMax.set(armL, {x: -93, y: 220, rotation: 105, transformOrigin: "top left", visibility: "hidden"});
//                 TweenMax.set(armR, {x: -93, y: 220, rotation: -105, transformOrigin: "top right", visibility: "hidden"});
//                 TweenMax.set(mouth, {transformOrigin: "center center"});
//                 TweenMax.set(twoFingers, {x: 0, y: 0, rotation: 0, transformOrigin: "bottom left"});
                
//                 startBlinking(5);
//             }
            
//             initSignupForm();

//             return () => {
//                 nameInput.removeEventListener('focus', onNameFocus);
//                 nameInput.removeEventListener('blur', onNameBlur);
//                 email.removeEventListener('focus', onEmailFocus);
//                 email.removeEventListener('blur', onEmailBlur);
//                 email.removeEventListener('input', onEmailInput);
//                 password.removeEventListener('focus', onPasswordFocus);
//                 password.removeEventListener('blur', onPasswordBlur);
//                 confirmPassword.removeEventListener('focus', onConfirmPasswordFocus);
//                 confirmPassword.removeEventListener('blur', onConfirmPasswordBlur);

//                 stopBlinking(); 

//                 showPasswordCheck.removeEventListener('change', onPasswordToggleChange);
//                 showPasswordCheck.removeEventListener('focus', onPasswordToggleFocus);
//                 showPasswordCheck.removeEventListener('blur', onPasswordToggleBlur);
//                 showPasswordToggle.removeEventListener('mouseup', onPasswordToggleMouseUp);
//                 showPasswordToggle.removeEventListener('mousedown', onPasswordToggleMouseDown);

//                 showConfirmPasswordCheck.removeEventListener('change', onPasswordToggleChange);
//                 showConfirmPasswordCheck.removeEventListener('focus', onPasswordToggleFocus);
//                 showConfirmPasswordCheck.removeEventListener('blur', onPasswordToggleBlur);
//                 showConfirmPasswordToggle.removeEventListener('mouseup', onPasswordToggleMouseUp);
//                 showConfirmPasswordToggle.removeEventListener('mousedown', onPasswordToggleMouseDown);
//             };
//         }).catch(err => {
//             console.error("Failed to initialize animations:", err);
//         });
//     }, []);

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setSignupError('');
//         setIsLoading(true);

//         const name = nameRef.current?.value;
//         const email = emailRef.current?.value;
//         const password = passwordRef.current?.value;
//         const confirmPassword = confirmPasswordRef.current?.value;

//         if (!name || !email || !password || !confirmPassword) {
//             setSignupError('Please fill in all fields');
//             setIsLoading(false);
//             return;
//         }

//         if (password !== confirmPassword) {
//             setSignupError('Passwords do not match');
//             setIsLoading(false);
//             return;
//         }

//         if (password.length < 6) {
//             setSignupError('Password must be at least 6 characters long');
//             setIsLoading(false);
//             return;
//         }

//         // Check for password complexity: at least one lowercase, one uppercase, and one number
//         const hasLowercase = /[a-z]/.test(password);
//         const hasUppercase = /[A-Z]/.test(password);
//         const hasNumber = /[0-9]/.test(password);
        
//         if (!hasLowercase || !hasUppercase || !hasNumber) {
//             setSignupError('Password must contain at least one lowercase letter, one uppercase letter, and one number');
//             setIsLoading(false);
//             return;
//         }

//         try {
//             const result = await signup(name, email, password);
//             if (result.success) {
//                 navigate('/dashboard');
//             } else {
//                 setSignupError(result.error || 'Signup failed');
//             }
//         } catch (error) {
//             setSignupError('An unexpected error occurred');
//         } finally {
//             setIsLoading(false);
//         }
//     };

//     return (
//         <div className="auth-container">
//             <form onSubmit={handleSubmit}>
//                 {signupError && (
//                     <div className="error-message" style={{
//                         backgroundColor: '#fee',
//                         border: '1px solid #fcc',
//                         color: '#c33',
//                         padding: '10px',
//                         marginBottom: '15px',
//                         borderRadius: '4px',
//                         textAlign: 'center'
//                     }}>
//                         {signupError}
//                     </div>
//                 )}
//                 <div className="svgContainer">
//                     <div>
//                         <svg className="mySVG" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 0 200 200">
//                             <defs>
//                                 <circle id="armMaskPath" cx="100" cy="100" r="100"/>
//                             </defs>
//                             <clipPath id="armMask">
//                                 <use xlinkHref="#armMaskPath" overflow="visible"/>
//                             </clipPath>
//                             <circle cx="100" cy="100" r="100" fill="#a9ddf3"/>
//                             <g className="body">
//                                 <path className="bodyBGchanged" style={{display: 'none'}} fill="#FFFFFF" d="M200,122h-35h-14.9V72c0-27.6-22.4-50-50-50s-50,22.4-50,50v50H35.8H0l0,91h200L200,122z"/>
//                                 <path className="bodyBGnormal" stroke="#3A5E77" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="#FFFFFF" d="M200,158.5c0-20.2-14.8-36.5-35-36.5h-14.9V72.8c0-27.4-21.7-50.4-49.1-50.8c-28-0.5-50.9,22.1-50.9,50v50 H35.8C16,122,0,138,0,157.8L0,213h200L200,158.5z"/>
//                                 <path fill="#DDF1FA" d="M100,156.4c-22.9,0-43,11.1-54.1,27.7c15.6,10,34.2,15.9,54.1,15.9s38.5-5.8,54.1-15.9 C143,167.5,122.9,156.4,100,156.4z"/>
//                             </g>
//                             <g className="earL">
//                                 <g className="outerEar" fill="#ddf1fa" stroke="#3a5e77" strokeWidth="2.5">
//                                     <circle cx="47" cy="83" r="11.5"/>
//                                     <path d="M46.3 78.9c-2.3 0-4.1 1.9-4.1 4.1 0 2.3 1.9 4.1 4.1 4.1" strokeLinecap="round" strokeLinejoin="round"/>
//                                 </g>
//                                 <g className="earHair">
//                                     <rect x="51" y="64" fill="#FFFFFF" width="15" height="35"/>
//                                     <path d="M53.4 62.8C48.5 67.4 45 72.2 42.8 77c3.4-.1 6.8-.1 10.1.1-4 3.7-6.8 7.6-8.2 11.6 2.1 0 4.2 0 6.3.2-2.6 4.1-3.8 8.3-3.7 12.5 1.2-.7 3.4-1.4 5.2-1.9" fill="#fff" stroke="#3a5e77" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
//                                 </g>
//                             </g>
//                             <g className="earR">
//                                 <g className="outerEar">
//                                     <circle fill="#DDF1FA" stroke="#3A5E77" strokeWidth="2.5" cx="153" cy="83" r="11.5"/>
//                                     <path fill="#DDF1FA" stroke="#3A5E77" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" d="M153.7,78.9 c2.3,0,4.1,1.9,4.1,4.1c0,2.3-1.9,4.1-4.1,4.1"/>
//                                 </g>
//                                 <g className="earHair">
//                                     <rect x="134" y="64" fill="#FFFFFF" width="15" height="35"/>
//                                     <path fill="#FFFFFF" stroke="#3A5E77" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" d="M146.6,62.8 c4.9,4.6,8.4,9.4,10.6,14.2c-3.4-0.1-6.8-0.1-10.1,0.1c4,3.7,6.8,7.6,8.2,11.6c-2.1,0-4.2,0-6.3,0.2c2.6,4.1,3.8,8.3,3.7,12.5 c-1.2-0.7-3.4-1.4-5.2-1.9"/>
//                                 </g>
//                             </g>
//                             <path className="chin" d="M84.1 121.6c2.7 2.9 6.1 5.4 9.8 7.5l.9-4.5c2.9 2.5 6.3 4.8 10.2 6.5 0-1.9-.1-3.9-.2-5.8 3 1.2 6.2 2 9.7 2.5-.3-2.1-.7-4.1-1.2-6.1" fill="none" stroke="#3a5e77" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
//                             <path className="face" fill="#DDF1FA" d="M134.5,46v35.5c0,21.815-15.446,39.5-34.5,39.5s-34.5-17.685-34.5-39.5V46"/>
//                             <path className="hair" fill="#FFFFFF" stroke="#3A5E77" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" d="M81.457,27.929 c1.755-4.084,5.51-8.262,11.253-11.77c0.979,2.565,1.883,5.14,2.712,7.723c3.162-4.265,8.626-8.27,16.272-11.235 c-0.737,3.293-1.588,6.573-2.554,9.837c4.857-2.116,11.049-3.64,18.428-4.156c-2.403,3.23-5.021,6.391-7.852,9.474"/>
//                             <g className="eyebrow">
//                                 <path fill="#FFFFFF" d="M138.142,55.064c-4.93,1.259-9.874,2.118-14.787,2.599c-0.336,3.341-0.776,6.689-1.322,10.037 c-4.569-1.465-8.909-3.222-12.996-5.226c-0.98,3.075-2.07,6.137-3.267,9.179c-5.514-3.067-10.559-6.545-15.097-10.329 c-1.806,2.889-3.745,5.73-5.816,8.515c-7.916-4.124-15.053-9.114-21.296-14.738l1.107-11.768h73.475V55.064z"/>
//                                 <path fill="#FFFFFF" stroke="#3A5E77" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" d="M63.56,55.102 c6.243,5.624,13.38,10.614,21.296,14.738c2.071-2.785,4.01-5.626,5.816-8.515c4.537,3.785,9.583,7.263,15.097,10.329 c1.197-3.043,2.287-6.104,3.267-9.179c4.087,2.004,8.427,3.761,12.996,5.226c0.545-3.348,0.986-6.696,1.322-10.037 c4.913-0.481,9.857-1.34,14.787-2.599"/>
//                             </g>
//                             <g className="eyeL">
//                                 <circle cx="85.5" cy="78.5" r="3.5" fill="#3a5e77"/>
//                                 <circle cx="84" cy="76" r="1" fill="#fff"/>
//                             </g>
//                             <g className="eyeR">
//                                 <circle cx="114.5" cy="78.5" r="3.5" fill="#3a5e77"/>
//                                 <circle cx="113" cy="76" r="1" fill="#fff"/>
//                             </g>
//                             <g className="mouth">
//                                 <path className="mouthBG" fill="#617E92" d="M100.2,101c-0.4,0-1.4,0-1.8,0c-2.7-0.3-5.3-1.1-8-2.5c-0.7-0.3-0.9-1.2-0.6-1.8 c0.2-0.5,0.7-0.7,1.2-0.7c0.2,0,0.5,0.1,0.6,0.2c3,1.5,5.8,2.3,8.6,2.3s5.7-0.7,8.6-2.3c0.2-0.1,0.4-0.2,0.6-0.2 c0.5,0,1,0.3,1.2,0.7c0.4,0.7,0.1,1.5-0.6,1.9c-2.6,1.4-5.3,2.2-7.9,2.5C101.7,101,100.5,101,100.2,101z"/>
//                                 <path style={{display: 'none'}} className="mouthSmallBG" fill="#617E92" d="M100.2,101c-0.4,0-1.4,0-1.8,0c-2.7-0.3-5.3-1.1-8-2.5c-0.7-0.3-0.9-1.2-0.6-1.8 c0.2-0.5,0.7-0.7,1.2-0.7c0.2,0,0.5,0.1,0.6,0.2c3,1.5,5.8,2.3,8.6,2.3s5.7-0.7,8.6-2.3c0.2-0.1,0.4-0.2,0.6-0.2 c0.5,0,1,0.3,1.2,0.7c0.4,0.7,0.1,1.5-0.6,1.9c-2.6,1.4-5.3,2.2-7.9,2.5C101.7,101,100.5,101,100.2,101z"/>
//                                 <path style={{display: 'none'}} className="mouthMediumBG" fill="#617E92" d="M95,104.2c-4.5,0-8.2-3.7-8.2-8.2v-2c0-1.2,1-2.2,2.2-2.2h22c1.2,0,2.2,1,2.2,2.2v2 c0,4.5-3.7,8.2-8.2,8.2H95z"/>
//                                 <path style={{display: 'none'}} className="mouthLargeBG" d="M100 110.2c-9 0-16.2-7.3-16.2-16.2 0-2.3 1.9-4.2 4.2-4.2h24c2.3 0 4.2 1.9 4.2 4.2 0 9-7.2 16.2-16.2 16.2z" fill="#617e92" stroke="#3a5e77" strokeLinejoin="round" strokeWidth="2.5"/>
//                                 <defs>
//                                     <path id="mouthMaskPath" d="M100.2,101c-0.4,0-1.4,0-1.8,0c-2.7-0.3-5.3-1.1-8-2.5c-0.7-0.3-0.9-1.2-0.6-1.8 c0.2-0.5,0.7-0.7,1.2-0.7c0.2,0,0.5,0.1,0.6,0.2c3,1.5,5.8,2.3,8.6,2.3s5.7-0.7,8.6-2.3c0.2-0.1,0.4-0.2,0.6-0.2 c0.5,0,1,0.3,1.2,0.7c0.4,0.7,0.1,1.5-0.6,1.9c-2.6,1.4-5.3,2.2-7.9,2.5C101.7,101,100.5,101,100.2,101z"/>
//                                 </defs>
//                                 <clipPath id="mouthMask">
//                                     <use xlinkHref="#mouthMaskPath" overflow="visible"/>
//                                 </clipPath>
//                                 <g clipPath="url(#mouthMask)">
//                                     <g className="tongue">
//                                         <circle cx="100" cy="107" r="8" fill="#cc4a6c"/>
//                                         <ellipse className="tongueHighlight" cx="100" cy="100.5" rx="3" ry="1.5" opacity=".1" fill="#fff"/>
//                                     </g>
//                                 </g>
//                                 <path clipPath="url(#mouthMask)" className="tooth" style={{fill:'#FFFFFF'}} d="M106,97h-4c-1.1,0-2-0.9-2-2v-2h8v2C108,96.1,107.1,97,106,97z"/>
//                                 <path className="mouthOutline" fill="none" stroke="#3A5E77" strokeWidth="2.5" strokeLinejoin="round" d="M100.2,101c-0.4,0-1.4,0-1.8,0c-2.7-0.3-5.3-1.1-8-2.5c-0.7-0.3-0.9-1.2-0.6-1.8 c0.2-0.5,0.7-0.7,1.2-0.7c0.2,0,0.5,0.1,0.6,0.2c3,1.5,5.8,2.3,8.6,2.3s5.7-0.7,8.6-2.3c0.2-0.1,0.4-0.2,0.6-0.2 c0.5,0,1,0.3,1.2,0.7c0.4,0.7,0.1,1.5-0.6,1.9c-2.6,1.4-5.3,2.2-7.9,2.5C101.7,101,100.5,101,100.2,101z"/>
//                             </g>
//                             <path className="nose" d="M97.7 79.9h4.7c1.9 0 3 2.2 1.9 3.7l-2.3 3.3c-.9 1.3-2.9 1.3-3.8 0l-2.3-3.3c-1.3-1.6-.2-3.7 1.8-3.7z" fill="#3a5e77"/>
//                             <g className="arms" clipPath="url(#armMask)">
//                                 <g className="armL">
//                                     <polygon fill="#DDF1FA" stroke="#3A5E77" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" points="121.3,98.4 111,59.7 149.8,49.3 169.8,85.4"/>
//                                     <path fill="#DDF1FA" stroke="#3A5E77" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" d="M134.4,53.5l19.3-5.2c2.7-0.7,5.4,0.9,6.1,3.5v0c0.7,2.7-0.9,5.4-3.5,6.1l-10.3,2.8"/>
//                                     <path fill="#DDF1FA" stroke="#3A5E77" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" d="M150.9,59.4l26-7c2.7-0.7,5.4,0.9,6.1,3.5v0c0.7,2.7-0.9,5.4-3.5,6.1l-21.3,5.7"/>
                                    
//                                     <path fill="#A9DDF3" d="M175.5,55.9l2.2-0.6c1.1-0.3,2.2,0.3,2.4,1.4v0c0.3,1.1-0.3,2.2-1.4,2.4l-2.2,0.6L175.5,55.9z"/>
//                                     <path fill="#A9DDF3" d="M152.1,50.4l2.2-0.6c1.1-0.3,2.2,0.3,2.4,1.4v0c0.3,1.1-0.3,2.2-1.4,2.4l-2.2,0.6L152.1,50.4z"/>
                                    
//                                     <path fill="#FFFFFF" stroke="#3A5E77" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" d="M123.5,97.8 c-41.4,14.9-84.1,30.7-108.2,35.5L1.2,81c33.5-9.9,71.9-16.5,111.9-21.8"/>
//                                     <path fill="#FFFFFF" stroke="#3A5E77" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" d="M108.5,60.4 c7.7-5.3,14.3-8.4,22.8-13.2c-2.4,5.3-4.7,10.3-6.7,15.1c4.3,0.3,8.4,0.7,12.3,1.3c-4.2,5-8.1,9.6-11.5,13.9 c3.1,1.1,6,2.4,8.7,3.8c-1.4,2.9-2.7,5.8-3.9,8.5c2.5,3.5,4.6,7.2,6.3,11c-4.9-0.8-9-0.7-16.2-2.7"/>
//                                     <path fill="#FFFFFF" stroke="#3A5E77" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" d="M94.5,103.8 c-0.6,4-3.8,8.9-9.4,14.7c-2.6-1.8-5-3.7-7.2-5.7c-2.5,4.1-6.6,8.8-12.2,14c-1.9-2.2-3.4-4.5-4.5-6.9c-4.4,3.3-9.5,6.9-15.4,10.8 c-0.2-3.4,0.1-7.1,1.1-10.9"/>
//                                     <path fill="#FFFFFF" stroke="#3A5E77" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" d="M97.5,63.9 c-1.7-2.4-5.9-4.1-12.4-5.2c-0.9,2.2-1.8,4.3-2.5,6.5c-3.8-1.8-9.4-3.1-17-3.8c0.5,2.3,1.2,4.5,1.9,6.8c-5-0.6-11.2-0.9-18.4-1 c2,2.9,0.9,3.5,3.9,6.2"/>
//                                 </g>
//                                 <g className="armR">
//                                     <path fill="#ddf1fa" stroke="#3a5e77" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="2.5" d="M265.4 97.3l10.4-38.6-38.9-10.5-20 36.1z"/>
//                                     <path fill="#ddf1fa" stroke="#3a5e77" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="2.5" d="M252.4 52.4L233 47.2c-2.7-.7-5.4.9-6.1 3.5-.7 2.7.9 5.4 3.5 6.1l10.3 2.8M226 76.4l-19.4-5.2c-2.7-.7-5.4.9-6.1 3.5-.7 2.7.9 5.4 3.5 6.1l18.3 4.9M228.4 66.7l-23.1-6.2c-2.7-.7-5.4.9-6.1 3.5-.7 2.7.9 5.4 3.5 6.1l23.1 6.2M235.8 58.3l-26-7c-2.7-.7-5.4.9-6.1 3.5-.7 2.7.9 5.4 3.5 6.1l21.3 5.7"/>
//                                     <path fill="#a9ddf3" d="M207.9 74.7l-2.2-.6c-1.1-.3-2.2.3-2.4 1.4-.3 1.1.3 2.2 1.4 2.4l2.2.6 1-3.8zM206.7 64l-2.2-.6c-1.1-.3-2.2.3-2.4 1.4-.3 1.1.3 2.2 1.4 2.4l2.2.6 1-3.8zM211.2 54.8l-2.2-.6c-1.1-.3-2.2.3-2.4 1.4-.3 1.1.3 2.2 1.4 2.4l2.2.6 1-3.8zM234.6 49.4l-2.2-.6c-1.1-.3-2.2.3-2.4 1.4-.3 1.1.3 2.2 1.4 2.4l2.2.6 1-3.8z"/>
//                                     <path fill="#fff" stroke="#3a5e77" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M263.3 96.7c41.4 14.9 84.1 30.7 108.2 35.5l14-52.3C352 70 313.6 63.5 273.6 58.1"/>
//                                     <path fill="#fff" stroke="#3a5e77" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M278.2 59.3l-18.6-10 2.5 11.9-10.7 6.5 9.9 8.7-13.9 6.4 9.1 5.9-13.2 9.2 23.1-.9M284.5 100.1c-.4 4 1.8 8.9 6.7 14.8 3.5-1.8 6.7-3.6 9.7-5.5 1.8 4.2 5.1 8.9 10.1 14.1 2.7-2.1 5.1-4.4 7.1-6.8 4.1 3.4 9 7 14.7 11 1.2-3.4 1.8-7 1.7-10.9M314 66.7s5.4-5.7 12.6-7.4c1.7 2.9 3.3 5.7 4.9 8.6 3.8-2.5 9.8-4.4 18.2-5.7.1 3.1.1 6.1 0 9.2 5.5-1 12.5-1.6 20.8-1.9-1.4 3.9-2.5 8.4-2.5 8.4"/>
//                                     <g className="twoFingers">			
//                                         <path fill="#DDF1FA" stroke="#3A5E77" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" d="M158.3,67.8l23.1-6.2c2.7-0.7,5.4,0.9,6.1,3.5v0c0.7,2.7-0.9,5.4-3.5,6.1l-23.1,6.2"/>
//                                         <path fill="#A9DDF3" d="M180.1,65l2.2-0.6c1.1-0.3,2.2,0.3,2.4,1.4v0c0.3,1.1-0.3,2.2-1.4,2.4l-2.2,0.6L180.1,65z"/>
//                                         <path fill="#DDF1FA" stroke="#3A5E77" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" d="M160.8,77.5l19.4-5.2c2.7-0.7,5.4,0.9,6.1,3.5v0c0.7,2.7-0.9,5.4-3.5,6.1l-18.3,4.9"/>
//                                         <path fill="#A9DDF3" d="M178.8,75.7l2.2-0.6c1.1-0.3,2.2,0.3,2.4,1.4v0c0.3,1.1-0.3,2.2-1.4,2.4l-2.2,0.6L178.8,75.7z"/>
//                                     </g>
//                                 </g>
//                             </g>
//                         </svg>
//                     </div>
//                 </div>
                
//                 <div className="inputGroup inputGroup1">
//                     <label htmlFor="signup-name">Name</label>
//                     <input type="text" id="signup-name" maxLength="256" ref={nameRef} />
                 
//                 </div>

//                 <div className="inputGroup inputGroup1"> 
//                     <label htmlFor="signup-email">Email</label>
//                     <input type="text" id="signup-email" maxLength="256" ref={emailRef} />
                  
//                 </div>

//                 <div className="inputGroup inputGroup2">
//                     <label htmlFor="signup-password">Password</label>
//                     <input type="password" id="signup-password" ref={passwordRef} placeholder="At least 6 chars with uppercase, lowercase & numbers" />
//                     <label id="showPasswordToggle" htmlFor="showPasswordCheck">Show
//                         <input id="showPasswordCheck" type="checkbox" ref={showPasswordCheckRef} />
//                         <div className="indicator"></div>
//                     </label>
//                 </div>

//                 <div className="inputGroup inputGroup2">
//                     <label htmlFor="confirm-password">Confirm Password</label>
//                     <input type="password" id="confirm-password" ref={confirmPasswordRef} />
//                     <label id="showConfirmPasswordToggle" htmlFor="showConfirmPasswordCheck">Show
//                         <input id="showConfirmPasswordCheck" type="checkbox" ref={showConfirmPasswordCheckRef} />
//                         <div className="indicator"></div>
//                     </label>
//                 </div>

//                 <div className="inputGroup inputGroup3">
//                     <button type="submit" disabled={isLoading}>
//                         {isLoading ? 'Signing up...' : 'Sign Up'}
//                     </button>
//                 </div>

//                 <div style={{textAlign: 'center', marginTop: '1em'}}>
//                     <Link to="/login" style={{color: '#217093', textDecoration: 'none', fontSize: '1em'}}>Already a user? Log In</Link>
//                 </div>
//             </form>
//         </div>
//     );
// };

// export default Signup;

import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/AuthForm.css';

const Signup = () => {
    const nameRef = useRef(null);
    const emailRef = useRef(null);
    const passwordRef = useRef(null);
    const confirmPasswordRef = useRef(null);
    const showPasswordCheckRef = useRef(null);
    const showConfirmPasswordCheckRef = useRef(null);
    const navigate = useNavigate();
    const { signup, error, clearError, isAuthenticated } = useAuth();
    const [isLoading, setIsLoading] = useState(false);
    const [signupError, setSignupError] = useState('');

    // Redirect if already authenticated
    useEffect(() => {
        if (isAuthenticated()) {
            navigate('/dashboard');
        }
    }, [isAuthenticated, navigate]);

    // Clear error on unmount
    useEffect(() => {
        return () => {
            clearError();
        };
    }, [clearError]);

    // Update signup error when auth error changes
    useEffect(() => {
        if (error) {
            setSignupError(error);
        }
    }, [error]);

    useEffect(() => {
        const loadGSAP = () => {
            return new Promise((resolve, reject) => {
                if (window.TweenMax && window.Expo && window.Power2 && window.Quad) {
                    resolve();
                    return;
                }

                const script = document.createElement('script');
                script.src = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/2.1.3/TweenMax.min.js';
                script.onload = () => {
                    const morphScript = document.createElement('script');
                    morphScript.src = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/2.1.3/plugins/MorphSVGPlugin.min.js';
                    morphScript.onload = resolve;
                    morphScript.onerror = () => {
                        console.warn('MorphSVG plugin not loaded');
                        resolve(); 
                    };
                    document.head.appendChild(morphScript);
                };
                script.onerror = reject;
                document.head.appendChild(script);
            });
        };

        loadGSAP().then(() => {
            if (!window.TweenMax || !window.Expo || !window.Power2 || !window.Quad) {
                console.error("GSAP is required for animations");
                return;
            }

            const TweenMax = window.TweenMax;
            const Expo = window.Expo;
            const Power2 = window.Power2;
            const Quad = window.Quad;

            const nameInput = nameRef.current;
            const email = emailRef.current;
            const password = passwordRef.current;
            const confirmPassword = confirmPasswordRef.current;
            const showPasswordCheck = showPasswordCheckRef.current;
            const showConfirmPasswordCheck = showConfirmPasswordCheckRef.current;
            
            const showPasswordToggle = document.querySelector('#showPasswordToggle');
            const showConfirmPasswordToggle = document.querySelector('#showConfirmPasswordToggle');
            
            const mySVG = document.querySelector('.svgContainer');
            const twoFingers = document.querySelector('.armR .twoFingers'); 
            const armL = document.querySelector('.armL');
            const armR = document.querySelector('.armR');
            const eyeL = document.querySelector('.eyeL');
            const eyeR = document.querySelector('.eyeR');
            const nose = document.querySelector('.nose');
            const mouth = document.querySelector('.mouth');
            const mouthBG = document.querySelector('.mouthBG');
            const mouthSmallBG = document.querySelector('.mouthSmallBG');
            const mouthMediumBG = document.querySelector('.mouthMediumBG');
            const mouthLargeBG = document.querySelector('.mouthLargeBG');
            const mouthMaskPath = document.querySelector('#mouthMaskPath');
            const mouthOutline = document.querySelector('.mouthOutline');
            const tooth = document.querySelector('.tooth');
            const tongue = document.querySelector('.tongue');
            const chin = document.querySelector('.chin');
            const face = document.querySelector('.face');
            const eyebrow = document.querySelector('.eyebrow');
            const outerEarL = document.querySelector('.earL .outerEar');
            const outerEarR = document.querySelector('.earR .outerEar');
            const earHairL = document.querySelector('.earL .earHair');
            const earHairR = document.querySelector('.earR .earHair');
            const hair = document.querySelector('.hair');
            const bodyBG = document.querySelector('.bodyBGnormal');
            const bodyBGchanged = document.querySelector('.bodyBGchanged'); 

            if (!email || !password || !nameInput || !confirmPassword || !mySVG || !showPasswordCheck || !showConfirmPasswordCheck || !showPasswordToggle || !showConfirmPasswordToggle || !twoFingers || !bodyBG || !bodyBGchanged) {
                console.error("Missing required DOM elements");
                return;
            }

            let mouthStatus = "small";
            let eyesCovered = false; 
            let activeElement = null; 
            let showPasswordClicked = false; 
            let blinking = null; 
            let eyeScale = 1; 

            const eyeMaxHorizD = 20;
            const eyeMaxVertD = 10;
            const noseMaxHorizD = 23;
            const noseMaxVertD = 10;
            const chinMin = 0.5; 
            
            let svgCoords, emailCoords, screenCenter, emailScrollMax;
            let eyeLCoords, eyeRCoords, noseCoords, mouthCoords;
            
            function getRandomInt(max) {
                return Math.floor(Math.random() * Math.floor(max));
            }

            function getAngle(x1, y1, x2, y2) {
                return Math.atan2(y1 - y2, x1 - x2);
            }

            function getPosition(el) {
                let xPos = 0;
                let yPos = 0;

                while (el) {
                    if (el.tagName === "BODY") {
                        const xScroll = el.scrollLeft || document.documentElement.scrollLeft;
                        const yScroll = el.scrollTop || document.documentElement.scrollTop;
                        xPos += (el.offsetLeft - xScroll + el.clientLeft);
                        yPos += (el.offsetTop - yScroll + el.clientTop);
                    } else {
                        xPos += (el.offsetLeft - el.scrollLeft + el.clientLeft);
                        yPos += (el.offsetTop - el.scrollTop + el.clientTop);
                    }
                    el = el.offsetParent;
                }
                return { x: xPos, y: yPos };
            }

            function calculateFaceMove(e) {
                let carPos = email.selectionEnd;
                if(carPos === null || carPos === 0) {
                    carPos = email.value.length;
                }
                
                const div = document.createElement('div');
                const span = document.createElement('span');
                const copyStyle = getComputedStyle(email);
                
                [].forEach.call(copyStyle, function(prop){
                    div.style[prop] = copyStyle[prop];
                });
                
                div.style.position = 'absolute';
                document.body.appendChild(div);
                div.textContent = email.value.substr(0, carPos);
                span.textContent = email.value.substr(carPos) || '.';
                div.appendChild(span);
                
                const caretCoords = getPosition(span);
                let dFromC, targetX, targetY;

                if(email.scrollWidth <= emailScrollMax) {
                    targetX = emailCoords.x + caretCoords.x;
                    dFromC = screenCenter - targetX;
                } else {
                    targetX = emailCoords.x + email.clientWidth - 10; 
                    dFromC = screenCenter - targetX;
                }
                
                targetY = emailCoords.y + (email.offsetHeight / 2) - 10;
                
                const eyeLAngle = getAngle(eyeLCoords.x, eyeLCoords.y, targetX, targetY);
                const eyeRAngle = getAngle(eyeRCoords.x, eyeRCoords.y, targetX, targetY);
                const noseAngle = getAngle(noseCoords.x, noseCoords.y, targetX, targetY);
                const mouthAngle = getAngle(mouthCoords.x, mouthCoords.y, targetX, targetY);
                
                const eyeLX = Math.cos(eyeLAngle) * eyeMaxHorizD;
                const eyeLY = Math.sin(eyeLAngle) * eyeMaxVertD;
                const eyeRX = Math.cos(eyeRAngle) * eyeMaxHorizD;
                const eyeRY = Math.sin(eyeRAngle) * eyeMaxVertD;
                const noseX = Math.cos(noseAngle) * noseMaxHorizD;
                const noseY = Math.sin(noseAngle) * noseMaxVertD;
                const mouthX = Math.cos(mouthAngle) * noseMaxHorizD;
                const mouthY = Math.sin(mouthAngle) * noseMaxVertD;
                const mouthR = Math.cos(mouthAngle) * 6;
                const chinX = mouthX * 0.8;
                const chinY = mouthY * 0.5;
                let chinS = 1 - ((dFromC * 0.15) / 100);
                if(chinS > 1) {
                    chinS = 1 - (chinS - 1);
                    if(chinS < chinMin) {
                        chinS = chinMin;	
                    }
                }
                const faceX = mouthX * 0.3;
                const faceY = mouthY * 0.4;
                const faceSkew = Math.cos(mouthAngle) * 5;
                const eyebrowSkew = Math.cos(mouthAngle) * 25;
                const outerEarX = Math.cos(mouthAngle) * 4;
                const outerEarY = Math.cos(mouthAngle) * 5;
                const hairX = Math.cos(mouthAngle) * 6;
                const hairS = 1.2;
                
                TweenMax.to(eyeL, 1, {x: -eyeLX, y: -eyeLY, ease: Expo.easeOut});
                TweenMax.to(eyeR, 1, {x: -eyeRX, y: -eyeRY, ease: Expo.easeOut});
                TweenMax.to(nose, 1, {x: -noseX, y: -noseY, rotation: mouthR, transformOrigin: "center center", ease: Expo.easeOut});
                TweenMax.to(mouth, 1, {x: -mouthX, y: -mouthY, rotation: mouthR, transformOrigin: "center center", ease: Expo.easeOut});
                TweenMax.to(chin, 1, {x: -chinX, y: -chinY, scaleY: chinS, ease: Expo.easeOut});
                TweenMax.to(face, 1, {x: -faceX, y: -faceY, skewX: -faceSkew, transformOrigin: "center top", ease: Expo.easeOut});
                TweenMax.to(eyebrow, 1, {x: -faceX, y: -faceY, skewX: -eyebrowSkew, transformOrigin: "center top", ease: Expo.easeOut});
                TweenMax.to(outerEarL, 1, {x: outerEarX, y: -outerEarY, ease: Expo.easeOut});
                TweenMax.to(outerEarR, 1, {x: outerEarX, y: outerEarY, ease: Expo.easeOut});
                TweenMax.to(earHairL, 1, {x: -outerEarX, y: -outerEarY, ease: Expo.easeOut});
                TweenMax.to(earHairR, 1, {x: -outerEarX, y: outerEarY, ease: Expo.easeOut});
                TweenMax.to(hair, 1, {x: hairX, scaleY: hairS, transformOrigin: "center bottom", ease: Expo.easeOut});
                
                document.body.removeChild(div);
            }

            function onEmailInput(e) {
                calculateFaceMove(e);
                const value = e.target.value;

                if(value.length > 0) {
                    if(value.includes("@")) {
                        if(mouthStatus !== "large") {
                            mouthStatus = "large";
                            if (window.MorphSVGPlugin) {
                                TweenMax.to([mouthBG, mouthOutline, mouthMaskPath], 1, {morphSVG: mouthLargeBG, ease: Expo.easeOut});
                            }
                            TweenMax.to(tooth, 1, {x: 3, y: -2, ease: Expo.easeOut});
                            TweenMax.to(tongue, 1, {y: 2, ease: Expo.easeOut});
                            TweenMax.to([eyeL, eyeR], 1, {scaleX: 0.65, scaleY: 0.65, ease: Expo.easeOut, transformOrigin: "center center"});
                            eyeScale = 0.65;
                        }
                    } else {
                        if(mouthStatus !== "medium") {
                            mouthStatus = "medium";
                            if (window.MorphSVGPlugin) {
                                TweenMax.to([mouthBG, mouthOutline, mouthMaskPath], 1, {morphSVG: mouthMediumBG, ease: Expo.easeOut});
                            }
                            TweenMax.to(tooth, 1, {x: 0, y: 0, ease: Expo.easeOut});
                            TweenMax.to(tongue, 1, {x: 0, y: 1, ease: Expo.easeOut});
                            TweenMax.to([eyeL, eyeR], 1, {scaleX: 0.85, scaleY: 0.85, ease: Expo.easeOut});
                            eyeScale = 0.85;
                        }
                    }
                } else {
                    if(mouthStatus !== "small") {
                        mouthStatus = "small";
                        if (window.MorphSVGPlugin) {
                            TweenMax.to([mouthBG, mouthOutline, mouthMaskPath], 1, {morphSVG: mouthSmallBG, ease: Expo.easeOut});
                        }
                        TweenMax.to(tooth, 1, {x: 0, y: 0, ease: Expo.easeOut});
                        TweenMax.to(tongue, 1, {y: 0, ease: Expo.easeOut});
                        TweenMax.to([eyeL, eyeR], 1, {scaleX: 1, scaleY: 1, ease: Expo.easeOut});
                        eyeScale = 1;
                    }
                }
            }

            function onEmailFocus(e) {
                activeElement = "email";
                e.target.parentElement.classList.add("focusWithText");
                stopBlinking();
                calculateFaceMove(e); 
                onEmailInput(e);
            }

            function onEmailBlur(e) {
                activeElement = null;
                setTimeout(function() {
                    if(activeElement !== "email") {
                        if(e.target.value === "") {
                            e.target.parentElement.classList.remove("focusWithText");
                        }
                        startBlinking(5); 
                        resetFace();
                    }
                }, 100);
            }

            function onNameFocus(e) {
                activeElement = "name";
                e.target.parentElement.classList.add("focusWithText");
                stopBlinking();
                resetFace(); 
            }

            function onNameBlur(e) {
                activeElement = null;
                if(e.target.value === "") {
                    e.target.parentElement.classList.remove("focusWithText");
                }
                startBlinking(5); 
                resetFace();
            }
            
            function onPasswordFocus() {
                activeElement = "password";
                if(!eyesCovered) {
                    coverEyes();
                }
            }

            function onPasswordBlur() {
                activeElement = null;
                setTimeout(function() {
                    const isToggleOrPassword = activeElement === "toggle-password" || activeElement === "toggle-confirm" || activeElement === "password" || activeElement === "confirm-password";
                    if (!isToggleOrPassword && !showPasswordCheck.checked && !showConfirmPasswordCheck.checked) {
                        uncoverEyes();
                    }
                }, 100);
            }

            function onConfirmPasswordFocus() {
                activeElement = "confirm-password";
                if(!eyesCovered) {
                    coverEyes();
                }
            }

            function onConfirmPasswordBlur() {
                activeElement = null;
                setTimeout(function() {
                    const isToggleOrPassword = activeElement === "toggle-password" || activeElement === "toggle-confirm" || activeElement === "password" || activeElement === "confirm-password";
                    if (!isToggleOrPassword && !showPasswordCheck.checked && !showConfirmPasswordCheck.checked) {
                        uncoverEyes();
                    }
                }, 100);
            }

            function spreadFingers() {
                TweenMax.to(twoFingers, 0.35, {transformOrigin: "bottom left", rotation: 30, x: -9, y: -2, ease: Power2.easeInOut});
            }

            function closeFingers() {
                TweenMax.to(twoFingers, 0.35, {transformOrigin: "bottom left", rotation: 0, x: 0, y: 0, ease: Power2.easeInOut});
            }

            function coverEyes() {
                if (eyesCovered) return;
                stopBlinking(); 
                TweenMax.killTweensOf([armL, armR]);
                TweenMax.set([armL, armR], {visibility: "visible"});
                
                closeFingers(); 
                
                TweenMax.to(armL, 0.45, {x: -93, y: 10, rotation: 0, ease: Quad.easeOut});
                TweenMax.to(armR, 0.45, {x: -93, y: 10, rotation: 0, ease: Quad.easeOut, delay: 0.1});
                
                if (window.MorphSVGPlugin) {
                    TweenMax.to(bodyBG, 0.45, {morphSVG: bodyBGchanged, ease: Quad.easeOut});
                }
                eyesCovered = true;
            }

            function uncoverEyes() {
                if (!eyesCovered) return;
                
                const isPasswordChecked = showPasswordCheck.checked || showConfirmPasswordCheck.checked;
                if (isPasswordChecked) return;

                TweenMax.killTweensOf([armL, armR]);
                closeFingers();
                
                TweenMax.to(armL, 1.35, {y: 220, ease: Quad.easeOut, delay: 0.1});
                TweenMax.to(armL, 1.35, {rotation: 105, ease: Quad.easeOut, delay: 0.2});
                TweenMax.to(armR, 1.35, {y: 220, ease: Quad.easeOut}); 
                TweenMax.to(armR, 1.35, {rotation: -105, ease: Quad.easeOut, delay: 0.1, onComplete: function() {
                    TweenMax.set([armL, armR], {visibility: "hidden"});
                    startBlinking(1);
                }});
                if (window.MorphSVGPlugin) {
                    TweenMax.to(bodyBG, 0.45, {morphSVG: bodyBG, ease: Quad.easeOut});
                }
                eyesCovered = false;
            }
            
            function resetFace() {
                TweenMax.to([eyeL, eyeR], 1, {x: 0, y: 0, ease: Expo.easeOut});
                TweenMax.to(nose, 1, {x: 0, y: 0, scaleX: 1, scaleY: 1, ease: Expo.easeOut});
                TweenMax.to(mouth, 1, {x: 0, y: 0, rotation: 0, ease: Expo.easeOut});
                TweenMax.to(chin, 1, {x: 0, y: 0, scaleY: 1, ease: Expo.easeOut});
                TweenMax.to([face, eyebrow], 1, {x: 0, y: 0, skewX: 0, ease: Expo.easeOut});
                TweenMax.to([outerEarL, outerEarR, earHairL, earHairR, hair], 1, {x: 0, y: 0, scaleY: 1, ease: Expo.easeOut});
            }

            function startBlinking(delay) {
                if (blinking) return; 
                if(delay) {
                    delay = getRandomInt(delay);
                } else {
                    delay = 1;
                }
                blinking = TweenMax.to([eyeL, eyeR], .1, {delay: delay, scaleY: 0, yoyo: true, repeat: 1, transformOrigin: "center center", onComplete: function() {
                    blinking = null; 
                    startBlinking(12);
                }});
            }

            function stopBlinking() {
                if (blinking) {
                    blinking.kill();
                    blinking = null;
                    TweenMax.set([eyeL, eyeR], {scaleY: eyeScale});
                }
            }
            
            function onPasswordToggleChange(e) {
                const isChecked = e.target.checked;
                const targetInput = e.target.id === 'showPasswordCheck' ? password : confirmPassword;
                
                setTimeout(function() {
                    if(isChecked) {
                        targetInput.type = "text";
                        spreadFingers();
                    } else {
                        targetInput.type = "password";
                        closeFingers();
                    }	
                }, 100);
            }
            
            function onPasswordToggleFocus(e) {
                activeElement = e.target.id === 'showPasswordCheck' ? "toggle-password" : "toggle-confirm";
                if(!eyesCovered) {
                    coverEyes();
                }
            }

            function onPasswordToggleBlur() {
                activeElement = null;
                if(!showPasswordClicked) {
                    setTimeout(function() {
                        const isPasswordFocused = document.activeElement.id === 'signup-password' || document.activeElement.id === 'confirm-password';
                        const isToggleOrPassword = activeElement === "toggle-password" || activeElement === "toggle-confirm" || isPasswordFocused;
                        
                        if (!isToggleOrPassword && !showPasswordCheck.checked && !showConfirmPasswordCheck.checked) {
                            uncoverEyes();
                        }
                    }, 100);
                }
            }

            function onPasswordToggleMouseDown() {
                showPasswordClicked = true;
            }

            function onPasswordToggleMouseUp() {
                showPasswordClicked = false;
            }

            function initSignupForm() {
                svgCoords = getPosition(mySVG);
                emailCoords = getPosition(email);
                screenCenter = svgCoords.x + (mySVG.offsetWidth / 2);
                eyeLCoords = {x: svgCoords.x + 84, y: svgCoords.y + 76};
                eyeRCoords = {x: svgCoords.x + 113, y: svgCoords.y + 76};
                noseCoords = {x: svgCoords.x + 97, y: svgCoords.y + 81};
                mouthCoords = {x: svgCoords.x + 100, y: svgCoords.y + 100};
                
                emailScrollMax = email.scrollWidth;
                
                nameInput.addEventListener('focus', onNameFocus);
                nameInput.addEventListener('blur', onNameBlur);
                email.addEventListener('focus', onEmailFocus);
                email.addEventListener('blur', onEmailBlur);
                email.addEventListener('input', onEmailInput);
                password.addEventListener('focus', onPasswordFocus);
                password.addEventListener('blur', onPasswordBlur);
                confirmPassword.addEventListener('focus', onConfirmPasswordFocus);
                confirmPassword.addEventListener('blur', onConfirmPasswordBlur);

                showPasswordCheck.addEventListener('change', onPasswordToggleChange);
                showPasswordCheck.addEventListener('focus', onPasswordToggleFocus);
                showPasswordCheck.addEventListener('blur', onPasswordToggleBlur);
                showPasswordToggle.addEventListener('mouseup', onPasswordToggleMouseUp);
                showPasswordToggle.addEventListener('mousedown', onPasswordToggleMouseDown);
                
                showConfirmPasswordCheck.addEventListener('change', onPasswordToggleChange);
                showConfirmPasswordCheck.addEventListener('focus', onPasswordToggleFocus);
                showConfirmPasswordCheck.addEventListener('blur', onPasswordToggleBlur);
                showConfirmPasswordToggle.addEventListener('mouseup', onPasswordToggleMouseUp);
                showConfirmPasswordToggle.addEventListener('mousedown', onPasswordToggleMouseDown);
                
                TweenMax.set(armL, {x: -93, y: 220, rotation: 105, transformOrigin: "top left", visibility: "hidden"});
                TweenMax.set(armR, {x: -93, y: 220, rotation: -105, transformOrigin: "top right", visibility: "hidden"});
                TweenMax.set(mouth, {transformOrigin: "center center"});
                TweenMax.set(twoFingers, {x: 0, y: 0, rotation: 0, transformOrigin: "bottom left"});
                
                startBlinking(5);
            }
            
            initSignupForm();

            return () => {
                nameInput.removeEventListener('focus', onNameFocus);
                nameInput.removeEventListener('blur', onNameBlur);
                email.removeEventListener('focus', onEmailFocus);
                email.removeEventListener('blur', onEmailBlur);
                email.removeEventListener('input', onEmailInput);
                password.removeEventListener('focus', onPasswordFocus);
                password.removeEventListener('blur', onPasswordBlur);
                confirmPassword.removeEventListener('focus', onConfirmPasswordFocus);
                confirmPassword.removeEventListener('blur', onConfirmPasswordBlur);

                stopBlinking(); 

                showPasswordCheck.removeEventListener('change', onPasswordToggleChange);
                showPasswordCheck.removeEventListener('focus', onPasswordToggleFocus);
                showPasswordCheck.removeEventListener('blur', onPasswordToggleBlur);
                showPasswordToggle.removeEventListener('mouseup', onPasswordToggleMouseUp);
                showPasswordToggle.removeEventListener('mousedown', onPasswordToggleMouseDown);

                showConfirmPasswordCheck.removeEventListener('change', onPasswordToggleChange);
                showConfirmPasswordCheck.removeEventListener('focus', onPasswordToggleFocus);
                showConfirmPasswordCheck.removeEventListener('blur', onPasswordToggleBlur);
                showConfirmPasswordToggle.removeEventListener('mouseup', onPasswordToggleMouseUp);
                showConfirmPasswordToggle.removeEventListener('mousedown', onPasswordToggleMouseDown);
            };
        }).catch(err => {
            console.error("Failed to initialize animations:", err);
        });
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSignupError('');
        setIsLoading(true);

        const name = nameRef.current?.value;
        const email = emailRef.current?.value;
        const password = passwordRef.current?.value;
        const confirmPassword = confirmPasswordRef.current?.value;

        if (!name || !email || !password || !confirmPassword) {
            setSignupError('Please fill in all fields');
            setIsLoading(false);
            return;
        }

        if (password !== confirmPassword) {
            setSignupError('Passwords do not match');
            setIsLoading(false);
            return;
        }

        if (password.length < 6) {
            setSignupError('Password must be at least 6 characters long');
            setIsLoading(false);
            return;
        }

        // Check for password complexity: at least one lowercase, one uppercase, and one number
        const hasLowercase = /[a-z]/.test(password);
        const hasUppercase = /[A-Z]/.test(password);
        const hasNumber = /[0-9]/.test(password);
        
        if (!hasLowercase || !hasUppercase || !hasNumber) {
            setSignupError('Password must contain at least one lowercase letter, one uppercase letter, and one number');
            setIsLoading(false);
            return;
        }

        try {
            const result = await signup(name, email, password);
            if (result.success) {
                navigate('/dashboard');
            } else {
                setSignupError(result.error || 'Signup failed');
            }
        } catch (error) {
            setSignupError('An unexpected error occurred');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <form onSubmit={handleSubmit}>
                {signupError && (
                    <div className="error-message" style={{
                        backgroundColor: '#f0fbf0',   /* light cream/green */
                        border: '1px solid #d6eed6',
                        color: '#2f5a36',
                        padding: '10px',
                        marginBottom: '15px',
                        borderRadius: '4px',
                        textAlign: 'center'
                    }}>
                        {signupError}
                    </div>
                )}
                <div className="svgContainer">
                    <div>
                        <svg className="mySVG" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 0 200 200">
                            <defs>
                                <circle id="armMaskPath" cx="100" cy="100" r="100"/>
                            </defs>
                            <clipPath id="armMask">
                                <use xlinkHref="#armMaskPath" overflow="visible"/>
                            </clipPath>

                            {/* background circle - soft cream/green */}
                            <circle cx="100" cy="100" r="100" fill="#eaf8e6"/>

                            <g className="body">
                                <path className="bodyBGchanged" style={{display: 'none'}} fill="#FFFFFF" d="M200,122h-35h-14.9V72c0-27.6-22.4-50-50-50s-50,22.4-50,50v50H35.8H0l0,91h200L200,122z"/>
                                <path className="bodyBGnormal" stroke="#3a5a40" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="#FFFFFF" d="M200,158.5c0-20.2-14.8-36.5-35-36.5h-14.9V72.8c0-27.4-21.7-50.4-49.1-50.8c-28-0.5-50.9,22.1-50.9,50v50 H35.8C16,122,0,138,0,157.8L0,213h200L200,158.5z"/>
                                <path fill="#e7f4e4" d="M100,156.4c-22.9,0-43,11.1-54.1,27.7c15.6,10,34.2,15.9,54.1,15.9s38.5-5.8,54.1-15.9 C143,167.5,122.9,156.4,100,156.4z"/>
                            </g>

                            <g className="earL">
                                <g className="outerEar" fill="#e7f4e4" stroke="#3a5a40" strokeWidth="2.5">
                                    <circle cx="47" cy="83" r="11.5"/>
                                    <path d="M46.3 78.9c-2.3 0-4.1 1.9-4.1 4.1 0 2.3 1.9 4.1 4.1 4.1" strokeLinecap="round" strokeLinejoin="round"/>
                                </g>
                                <g className="earHair">
                                    <rect x="51" y="64" fill="#FFFFFF" width="15" height="35"/>
                                    <path d="M53.4 62.8C48.5 67.4 45 72.2 42.8 77c3.4-.1 6.8-.1 10.1.1-4 3.7-6.8 7.6-8.2 11.6 2.1 0 4.2 0 6.3.2-2.6 4.1-3.8 8.3-3.7 12.5 1.2-.7 3.4-1.4 5.2-1.9" fill="#fff" stroke="#3a5a40" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                                </g>
                            </g>

                            <g className="earR">
                                <g className="outerEar">
                                    <circle fill="#e7f4e4" stroke="#3a5a40" strokeWidth="2.5" cx="153" cy="83" r="11.5"/>
                                    <path fill="#e7f4e4" stroke="#3a5a40" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" d="M153.7,78.9 c2.3,0,4.1,1.9,4.1,4.1c0,2.3-1.9,4.1-4.1,4.1"/>
                                </g>
                                <g className="earHair">
                                    <rect x="134" y="64" fill="#FFFFFF" width="15" height="35"/>
                                    <path fill="#FFFFFF" stroke="#3a5a40" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" d="M146.6,62.8 c4.9,4.6,8.4,9.4,10.6,14.2c-3.4-0.1-6.8-0.1-10.1,0.1c4,3.7,6.8,7.6,8.2,11.6c-2.1,0-4.2,0-6.3,0.2c2.6,4.1,3.8,8.3,3.7,12.5 c-1.2-0.7-3.4-1.4-5.2-1.9"/>
                                </g>
                            </g>

                            <path className="chin" d="M84.1 121.6c2.7 2.9 6.1 5.4 9.8 7.5l.9-4.5c2.9 2.5 6.3 4.8 10.2 6.5 0-1.9-.1-3.9-.2-5.8 3 1.2 6.2 2 9.7 2.5-.3-2.1-.7-4.1-1.2-6.1" fill="none" stroke="#3a5a40" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                            <path className="face" fill="#e7f4e4" d="M134.5,46v35.5c0,21.815-15.446,39.5-34.5,39.5s-34.5-17.685-34.5-39.5V46"/>
                            <path className="hair" fill="#FFFFFF" stroke="#3a5a40" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" d="M81.457,27.929 c1.755-4.084,5.51-8.262,11.253-11.77c0.979,2.565,1.883,5.14,2.712,7.723c3.162-4.265,8.626-8.27,16.272-11.235 c-0.737,3.293-1.588,6.573-2.554,9.837c4.857-2.116,11.049-3.64,18.428-4.156c-2.403,3.23-5.021,6.391-7.852,9.474"/>
                            
                            <g className="eyebrow">
                                <path fill="#FFFFFF" d="M138.142,55.064c-4.93,1.259-9.874,2.118-14.787,2.599c-0.336,3.341-0.776,6.689-1.322,10.037 c-4.569-1.465-8.909-3.222-12.996-5.226c-0.98,3.075-2.07,6.137-3.267,9.179c-5.514-3.067-10.559-6.545-15.097-10.329 c-1.806,2.889-3.745,5.73-5.816,8.515c-7.916-4.124-15.053-9.114-21.296-14.738l1.107-11.768h73.475V55.064z"/>
                                <path fill="#FFFFFF" stroke="#3a5a40" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" d="M63.56,55.102 c6.243,5.624,13.38,10.614,21.296,14.738c2.071-2.785,4.01-5.626,5.816-8.515c4.537,3.785,9.583,7.263,15.097,10.329 c1.197-3.043,2.287-6.104,3.267-9.179c4.087,2.004,8.427,3.761,12.996,5.226c0.545-3.348,0.986-6.696,1.322-10.037 c4.913-0.481,9.857-1.34,14.787-2.599"/>
                            </g>

                            <g className="eyeL">
                                <circle cx="85.5" cy="78.5" r="3.5" fill="#3a5a40"/>
                                <circle cx="84" cy="76" r="1" fill="#fff"/>
                            </g>
                            <g className="eyeR">
                                <circle cx="114.5" cy="78.5" r="3.5" fill="#3a5a40"/>
                                <circle cx="113" cy="76" r="1" fill="#fff"/>
                            </g>

                            <g className="mouth">
                                <path className="mouthBG" fill="#6c8e6b" d="M100.2,101c-0.4,0-1.4,0-1.8,0c-2.7-0.3-5.3-1.1-8-2.5c-0.7-0.3-0.9-1.2-0.6-1.8 c0.2-0.5,0.7-0.7,1.2-0.7c0.2,0,0.5,0.1,0.6,0.2c3,1.5,5.8,2.3,8.6,2.3s5.7-0.7,8.6-2.3c0.2-0.1,0.4-0.2,0.6-0.2 c0.5,0,1,0.3,1.2,0.7c0.4,0.7,0.1,1.5-0.6,1.9c-2.6,1.4-5.3,2.2-7.9,2.5C101.7,101,100.5,101,100.2,101z"/>
                                <path style={{display: 'none'}} className="mouthSmallBG" fill="#6c8e6b" d="M100.2,101c-0.4,0-1.4,0-1.8,0c-2.7-0.3-5.3-1.1-8-2.5c-0.7-0.3-0.9-1.2-0.6-1.8 c0.2-0.5,0.7-0.7,1.2-0.7c0.2,0,0.5,0.1,0.6,0.2c3,1.5,5.8,2.3,8.6,2.3s5.7-0.7,8.6-2.3c0.2-0.1,0.4-0.2,0.6-0.2 c0.5,0,1,0.3,1.2,0.7c0.4,0.7,0.1,1.5-0.6,1.9c-2.6,1.4-5.3,2.2-7.9,2.5C101.7,101,100.5,101,100.2,101z"/>
                                <path style={{display: 'none'}} className="mouthMediumBG" fill="#6c8e6b" d="M95,104.2c-4.5,0-8.2-3.7-8.2-8.2v-2c0-1.2,1-2.2,2.2-2.2h22c1.2,0,2.2,1,2.2,2.2v2 c0,4.5-3.7,8.2-8.2,8.2H95z"/>
                                <path style={{display: 'none'}} className="mouthLargeBG" d="M100 110.2c-9 0-16.2-7.3-16.2-16.2 0-2.3 1.9-4.2 4.2-4.2h24c2.3 0 4.2 1.9 4.2 4.2 0 9-7.2 16.2-16.2 16.2z" fill="#6c8e6b" stroke="#3a5a40" strokeLinejoin="round" strokeWidth="2.5"/>
                                <defs>
                                    <path id="mouthMaskPath" d="M100.2,101c-0.4,0-1.4,0-1.8,0c-2.7-0.3-5.3-1.1-8-2.5c-0.7-0.3-0.9-1.2-0.6-1.8 c0.2-0.5,0.7-0.7,1.2-0.7c0.2,0,0.5,0.1,0.6,0.2c3,1.5,5.8,2.3,8.6,2.3s5.7-0.7,8.6-2.3c0.2-0.1,0.4-0.2,0.6-0.2 c0.5,0,1,0.3,1.2,0.7c0.4,0.7,0.1,1.5-0.6,1.9c-2.6,1.4-5.3,2.2-7.9,2.5C101.7,101,100.5,101,100.2,101z"/>
                                </defs>
                                <clipPath id="mouthMask">
                                    <use xlinkHref="#mouthMaskPath" overflow="visible"/>
                                </clipPath>
                                <g clipPath="url(#mouthMask)">
                                    <g className="tongue">
                                        <circle cx="100" cy="107" r="8" fill="#cc4a6c"/>
                                        <ellipse className="tongueHighlight" cx="100" cy="100.5" rx="3" ry="1.5" opacity=".1" fill="#fff"/>
                                    </g>
                                </g>
                                <path clipPath="url(#mouthMask)" className="tooth" style={{fill:'#FFFFFF'}} d="M106,97h-4c-1.1,0-2-0.9-2-2v-2h8v2C108,96.1,107.1,97,106,97z"/>
                                <path className="mouthOutline" fill="none" stroke="#3a5a40" strokeWidth="2.5" strokeLinejoin="round" d="M100.2,101c-0.4,0-1.4,0-1.8,0c-2.7-0.3-5.3-1.1-8-2.5c-0.7-0.3-0.9-1.2-0.6-1.8 c0.2-0.5,0.7-0.7,1.2-0.7c0.2,0,0.5,0.1,0.6,0.2c3,1.5,5.8,2.3,8.6,2.3s5.7-0.7,8.6-2.3c0.2-0.1,0.4-0.2,0.6-0.2 c0.5,0,1,0.3,1.2,0.7c0.4,0.7,0.1,1.5-0.6,1.9c-2.6,1.4-5.3,2.2-7.9,2.5C101.7,101,100.5,101,100.2,101z"/>
                            </g>

                            <path className="nose" d="M97.7 79.9h4.7c1.9 0 3 2.2 1.9 3.7l-2.3 3.3c-.9 1.3-2.9 1.3-3.8 0l-2.3-3.3c-1.3-1.6-.2-3.7 1.8-3.7z" fill="#3a5a40"/>

                            <g className="arms" clipPath="url(#armMask)">
                                <g className="armL">
                                    <polygon fill="#e7f4e4" stroke="#3a5a40" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" points="121.3,98.4 111,59.7 149.8,49.3 169.8,85.4"/>
                                    <path fill="#e7f4e4" stroke="#3a5a40" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" d="M134.4,53.5l19.3-5.2c2.7-0.7,5.4,0.9,6.1,3.5v0c0.7,2.7-0.9,5.4-3.5,6.1l-10.3,2.8"/>
                                    <path fill="#e7f4e4" stroke="#3a5a40" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" d="M150.9,59.4l26-7c2.7-0.7,5.4,0.9,6.1,3.5v0c0.7,2.7-0.9,5.4-3.5,6.1l-21.3,5.7"/>
                                    
                                    <path fill="#e6f3df" d="M175.5,55.9l2.2-0.6c1.1-0.3,2.2,0.3,2.4,1.4v0c0.3,1.1-0.3,2.2-1.4,2.4l-2.2,0.6L175.5,55.9z"/>
                                    <path fill="#e6f3df" d="M152.1,50.4l2.2-0.6c1.1-0.3,2.2,0.3,2.4,1.4v0c0.3,1.1-0.3,2.2-1.4,2.4l-2.2,0.6L152.1,50.4z"/>
                                    
                                    <path fill="#FFFFFF" stroke="#3a5a40" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" d="M123.5,97.8 c-41.4,14.9-84.1,30.7-108.2,35.5L1.2,81c33.5-9.9,71.9-16.5,111.9-21.8"/>
                                    <path fill="#FFFFFF" stroke="#3a5a40" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" d="M108.5,60.4 c7.7-5.3,14.3-8.4,22.8-13.2c-2.4,5.3-4.7,10.3-6.7,15.1c4.3,0.3,8.4,0.7,12.3,1.3c-4.2,5-8.1,9.6-11.5,13.9 c3.1,1.1,6,2.4,8.7,3.8c-1.4,2.9-2.7,5.8-3.9,8.5c2.5,3.5,4.6,7.2,6.3,11c-4.9-0.8-9-0.7-16.2-2.7"/>
                                    <path fill="#FFFFFF" stroke="#3a5a40" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" d="M94.5,103.8 c-0.6,4-3.8,8.9-9.4,14.7c-2.6-1.8-5-3.7-7.2-5.7c-2.5,4.1-6.6,8.8-12.2,14c-1.9-2.2-3.4-4.5-4.5-6.9c-4.4,3.3-9.5,6.9-15.4,10.8 c-0.2-3.4,0.1-7.1,1.1-10.9"/>
                                    <path fill="#FFFFFF" stroke="#3a5a40" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" d="M97.5,63.9 c-1.7-2.4-5.9-4.1-12.4-5.2c-0.9,2.2-1.8,4.3-2.5,6.5c-3.8-1.8-9.4-3.1-17-3.8c0.5,2.3,1.2,4.5,1.9,6.8c-5-0.6-11.2-0.9-18.4-1 c2,2.9,0.9,3.5,3.9,6.2"/>
                                </g>
                                <g className="armR">
                                    <path fill="#e7f4e4" stroke="#3a5a40" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="2.5" d="M265.4 97.3l10.4-38.6-38.9-10.5-20 36.1z"/>
                                    <path fill="#e7f4e4" stroke="#3a5a40" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="2.5" d="M252.4 52.4L233 47.2c-2.7-.7-5.4.9-6.1 3.5-.7 2.7.9 5.4 3.5 6.1l10.3 2.8M226 76.4l-19.4-5.2c-2.7-.7-5.4.9-6.1 3.5-.7 2.7.9 5.4 3.5 6.1l18.3 4.9M228.4 66.7l-23.1-6.2c-2.7-.7-5.4.9-6.1 3.5-.7 2.7.9 5.4 3.5 6.1l23.1 6.2M235.8 58.3l-26-7c-2.7-0.7-5.4.9-6.1 3.5v0c0.7 2.7 0.9 5.4 3.5 6.1l21.3 5.7"/>
                                    <path fill="#e6f3df" d="M207.9 74.7l-2.2-.6c-1.1-.3-2.2.3-2.4 1.4-.3 1.1.3 2.2 1.4 2.4l2.2.6 1-3.8zM206.7 64l-2.2-.6c-1.1-.3-2.2.3-2.4 1.4-.3 1.1.3 2.2 1.4 2.4l2.2.6 1-3.8zM211.2 54.8l-2.2-.6c-1.1-.3-2.2.3-2.4 1.4-.3 1.1.3 2.2 1.4 2.4l2.2.6 1-3.8zM234.6 49.4l-2.2-.6c-1.1-.3-2.2.3-2.4 1.4-.3 1.1.3 2.2 1.4 2.4l2.2.6 1-3.8z"/>
                                    <path fill="#fff" stroke="#3a5a40" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M263.3 96.7c41.4 14.9 84.1 30.7 108.2 35.5l14-52.3C352 70 313.6 63.5 273.6 58.1"/>
                                    <path fill="#fff" stroke="#3a5a40" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M278.2 59.3l-18.6-10 2.5 11.9-10.7 6.5 9.9 8.7-13.9 6.4 9.1 5.9-13.2 9.2 23.1-.9M284.5 100.1c-.4 4 1.8 8.9 6.7 14.8 3.5-1.8 6.7-3.6 9.7-5.5 1.8 4.2 5.1 8.9 10.1 14.1 2.7-2.1 5.1-4.4 7.1-6.8 4.1 3.4 9 7 14.7 11 1.2-3.4 1.8-7 1.7-10.9M314 66.7s5.4-5.7 12.6-7.4c1.7 2.9 3.3 5.7 4.9 8.6 3.8-2.5 9.8-4.4 18.2-5.7.1 3.1.1 6.1 0 9.2 5.5-1 12.5-1.6 20.8-1.9-1.4 3.9-2.5 8.4-2.5 8.4"/>
                                    <g className="twoFingers">			
                                        <path fill="#DDF1FA" stroke="#3A5E77" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" d="M158.3,67.8l23.1-6.2c2.7-0.7,5.4,0.9,6.1,3.5v0c0.7,2.7-0.9,5.4-3.5,6.1l-23.1,6.2"/>
                                        <path fill="#A9DDF3" d="M180.1,65l2.2-0.6c1.1-0.3,2.2,0.3,2.4,1.4v0c0.3,1.1-0.3,2.2-1.4,2.4l-2.2,0.6L180.1,65z"/>
                                        <path fill="#DDF1FA" stroke="#3A5E77" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" d="M160.8,77.5l19.4-5.2c2.7-0.7,5.4,0.9,6.1,3.5v0c0.7,2.7-0.9,5.4-3.5,6.1l-18.3,4.9"/>
                                        <path fill="#A9DDF3" d="M178.8,75.7l2.2-0.6c1.1-0.3,2.2,0.3,2.4,1.4v0c0.3,1.1-0.3,2.2-1.4,2.4l-2.2,0.6L178.8,75.7z"/>
                                    </g>
                                </g>
                            </g>
                        </svg>
                    </div>
                </div>
                
                <div className="inputGroup inputGroup1">
                    <label htmlFor="signup-name">Name</label>
                    <input type="text" id="signup-name" maxLength="256" ref={nameRef} />
                 
                </div>

                <div className="inputGroup inputGroup1"> 
                    <label htmlFor="signup-email">Email</label>
                    <input type="text" id="signup-email" maxLength="256" ref={emailRef} />
                  
                </div>

                <div className="inputGroup inputGroup2">
                    <label htmlFor="signup-password">Password</label>
                    <input type="password" id="signup-password" ref={passwordRef} placeholder="At least 6 chars with uppercase, lowercase & numbers" />
                    <label id="showPasswordToggle" htmlFor="showPasswordCheck">Show
                        <input id="showPasswordCheck" type="checkbox" ref={showPasswordCheckRef} />
                        <div className="indicator"></div>
                    </label>
                </div>

                <div className="inputGroup inputGroup2">
                    <label htmlFor="confirm-password">Confirm Password</label>
                    <input type="password" id="confirm-password" ref={confirmPasswordRef} />
                    <label id="showConfirmPasswordToggle" htmlFor="showConfirmPasswordCheck">Show
                        <input id="showConfirmPasswordCheck" type="checkbox" ref={showConfirmPasswordCheckRef} />
                        <div className="indicator"></div>
                    </label>
                </div>

                <div className="inputGroup inputGroup3">
                    <button type="submit" disabled={isLoading} style={{
                        backgroundColor: '#588157',
                        color: '#fff',
                        border: 'none',
                        padding: '10px 18px',
                        borderRadius: '6px',
                        cursor: isLoading ? 'not-allowed' : 'pointer'
                    }}>
                        {isLoading ? 'Signing up...' : 'Sign Up'}
                    </button>
                </div>

                <div style={{textAlign: 'center', marginTop: '1em'}}>
                    <Link to="/login" style={{color: '#588157', textDecoration: 'none', fontSize: '1em'}}>Already a user? Log In</Link>
                </div>
            </form>
        </div>
    );
};

export default Signup;
