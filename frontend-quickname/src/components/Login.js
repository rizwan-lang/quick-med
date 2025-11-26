// import React, { useState, useEffect } from "react";

// const Login = ({ onSwitchToSignup, onLoginSuccess, onBackToHome }) => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [userType, setUserType] = useState("user");
//   const [showToast, setShowToast] = useState(false);
//   const [toastMessage, setToastMessage] = useState("");
//   const [toastType, setToastType] = useState("success");
//   const [showForgotPassword, setShowForgotPassword] = useState(false);
//   const [forgotEmail, setForgotEmail] = useState("");
//   const [isLoading, setIsLoading] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);
//   const [rememberMe, setRememberMe] = useState(false);
//   const [isMobile, setIsMobile] = useState(false);
//   const [isTablet, setIsTablet] = useState(false);

//   const userTypes = [
//     {
//       type: "user",
//       label: "User",
//       image:
//         "https://media.istockphoto.com/id/1140560047/photo/customer-in-pharmacy-holding-medicine-bottle-woman-reading-the-label-text-about-medical.jpg?s=612x612&w=0&k=20&c=IeZusngtnu-o4olnwAE62nk2Xcsj7xjtA4OopAubsdc=",
//       quote:
//         "Access healthcare services, medicine delivery, and doctor consultations with ease.",
//       title: "Patient & Customer",
//     },
//     {
//       type: "vendor",
//       label: "Vendor",
//       image:
//         "https://plus.unsplash.com/premium_photo-1672759453651-c6834f55c4f6?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEyfHx8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=600",
//       quote:
//         "Manage your medical inventory efficiently and reach more customers through our platform.",
//       title: "Vendor Management",
//     },
//     {
//       type: "delivery",
//       label: "Delivery",
//       image:
//         "https://media.istockphoto.com/id/1325274795/photo/black-delivery-man-in-mask-giving-cardboard-box-to-woman.jpg?s=612x612&w=0&k=20&c=CpkYYHqfz0vt166SMCHXyA0CRdnyOAmyniAcp171ZXw=",
//       quote:
//         "Join our network of healthcare heroes delivering medicines and supplies to those in need.",
//       title: "Medical Delivery",
//     },
//     {
//       type: "doctor",
//       label: "Doctor",
//       image:
//         "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
//       quote:
//         "Expand your practice and provide exceptional care through our telemedicine platform.",
//       title: "Healthcare Professional",
//     },
//   ];

//   const currentUserType = userTypes.find((user) => user.type === userType);

//   // Initialize userType from localStorage and handle responsive layout
//   useEffect(() => {
//     const handleResize = () => {
//       const width = window.innerWidth;
//       setIsMobile(width <= 768);
//       setIsTablet(width > 768 && width <= 1024);
//     };

//     handleResize();
//     window.addEventListener("resize", handleResize);

//     // Check for remembered user type
//     const remembered = localStorage.getItem("rememberMe");
//     if (remembered) {
//       try {
//         const rememberData = JSON.parse(remembered);
//         setEmail(rememberData.email || "");
//         setUserType(rememberData.userType || "user");
//         setRememberMe(true);
//       } catch (error) {
//         console.error("Error parsing remembered user:", error);
//       }
//     }

//     // Check for last selected user type
//     const lastSelected = localStorage.getItem("lastSelectedUserType");
//     if (lastSelected) {
//       setUserType(lastSelected);
//     }

//     // Check for recent signup type
//     const recentSignup = localStorage.getItem("recentSignupType");
//     if (recentSignup) {
//       setUserType(recentSignup);
//     }

//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   // Generate floating elements for bubble animation
//   const floatingElements = Array.from(
//     { length: isMobile ? 8 : 15 },
//     (_, i) => ({
//       id: i,
//       size: Math.random() * (isMobile ? 50 : 100) + (isMobile ? 30 : 50),
//       left: Math.random() * 100,
//       top: Math.random() * 100,
//       animationDelay: Math.random() * 5,
//     })
//   );

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!email.trim() || !password.trim()) {
//       setToastMessage("Please fill in all fields");
//       setToastType("error");
//       setShowToast(true);
//       setTimeout(() => setShowToast(false), 3000);
//       return;
//     }

//     setIsLoading(true);

//     try {
//       const response = await fetch("http://127.0.0.1:8000/users/login/", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           email,
//           password,
//           user_type: userType,
//         }),
//       });

//       const data = await response.json();

//       if (response.ok) {
//         setToastMessage(`Welcome back, ${data.fullName}`);
//         setToastType("success");
//         setShowToast(true);

//         localStorage.setItem("token", data.token);
//         localStorage.setItem("currentUser", JSON.stringify(data));

//         if (rememberMe) {
//           localStorage.setItem(
//             "rememberMe",
//             JSON.stringify({ email, userType })
//           );
//         }

//         setEmail("");
//         setPassword("");

//         if (onLoginSuccess) {
//           onLoginSuccess(data);
//         }
//       } else {
//         const readableError =
//           data.error?.non_field_errors?.[0] ||
//           data.error?.detail ||
//           data.error ||
//           "Invalid login";

//         setToastMessage(readableError);
//         setToastType("error");
//         setShowToast(true);
//       }
//     } catch (error) {
//       setToastMessage("Server error");
//       setToastType("error");
//       setShowToast(true);
//     } finally {
//       setIsLoading(false);
//       setTimeout(() => setShowToast(false), 3000);
//     }
//   };

//   const handleForgotPassword = async (e) => {
//     e.preventDefault();

//     if (!forgotEmail.trim()) {
//       setToastMessage("Please enter your email address");
//       setToastType("error");
//       setShowToast(true);
//       setTimeout(() => setShowToast(false), 3000);
//       return;
//     }

//     setIsLoading(true);

//     try {
//       await new Promise((resolve) => setTimeout(resolve, 1000));

//       setToastMessage(`Password reset link sent to ${forgotEmail}`);
//       setToastType("success");
//       setShowToast(true);
//       setShowForgotPassword(false);
//       setForgotEmail("");
//     } catch (error) {
//       setToastMessage("Failed to send reset link. Please try again.");
//       setToastType("error");
//       setShowToast(true);
//     } finally {
//       setIsLoading(false);
//       setTimeout(() => setShowToast(false), 3000);
//     }
//   };

//   const togglePasswordVisibility = () => {
//     setShowPassword(!showPassword);
//   };

//   const handlePasswordToggleKeyPress = (e) => {
//     if (e.key === "Enter" || e.key === " ") {
//       e.preventDefault();
//       togglePasswordVisibility();
//     }
//   };

//   // Update user type and store it
//   const handleUserTypeChange = (newUserType) => {
//     if (!isLoading) {
//       setUserType(newUserType);
//       // Store the selected user type for persistence
//       localStorage.setItem("lastSelectedUserType", newUserType);
//     }
//   };

//   const EyeIcon = () => (
//     <svg
//       width="20"
//       height="20"
//       viewBox="0 0 24 24"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2"
//     >
//       <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
//       <circle cx="12" cy="12" r="3"></circle>
//     </svg>
//   );

//   const EyeOffIcon = () => (
//     <svg
//       width="20"
//       height="20"
//       viewBox="0 0 24 24"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2"
//     >
//       <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
//       <line x1="1" y1="1" x2="23" y2="23"></line>
//     </svg>
//   );

//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
//         background:
//           "linear-gradient(135deg, #F7D9EB 0%, #ffffff 50%, #F7D9EB 100%)",
//         padding: isMobile ? "10px" : "20px",
//         position: "relative",
//         overflow: "hidden",
//       }}
//     >
//       {/* Bubble Animation Background */}
//       <div
//         style={{
//           position: "absolute",
//           top: 0,
//           left: 0,
//           width: "100%",
//           height: "100%",
//           pointerEvents: "none",
//           zIndex: 1,
//         }}
//       >
//         {floatingElements.map((element) => (
//           <div
//             key={element.id}
//             style={{
//               position: "absolute",
//               background: "rgba(124, 42, 98, 0.1)",
//               borderRadius: "50%",
//               animation: "float 6s ease-in-out infinite",
//               width: element.size,
//               height: element.size,
//               left: `${element.left}%`,
//               top: `${element.top}%`,
//               animationDelay: `${element.animationDelay}s`,
//             }}
//           />
//         ))}
//       </div>

//       {/* Back to Home Button */}
//       <button
//         onClick={onBackToHome}
//         style={{
//           position: isMobile ? "fixed" : "absolute",
//           top: isMobile ? "16px" : "20px",
//           left: isMobile ? "16px" : "20px",
//           padding: isMobile ? "8px 16px" : "10px 20px",
//           backgroundColor: "white",
//           color: "#7C2A62",
//           border: "2px solid #7C2A62",
//           borderRadius: "8px",
//           fontSize: isMobile ? "12px" : "14px",
//           fontWeight: "500",
//           cursor: "pointer",
//           transition: "all 0.3s ease",
//           boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
//           zIndex: 10,
//           opacity: isLoading ? 0.7 : 1,
//         }}
//         disabled={isLoading}
//         onMouseOver={(e) =>
//           !isLoading &&
//           ((e.target.style.backgroundColor = "#7C2A62"),
//           (e.target.style.color = "white"))
//         }
//         onMouseOut={(e) =>
//           !isLoading &&
//           ((e.target.style.backgroundColor = "white"),
//           (e.target.style.color = "#7C2A62"))
//         }
//       >
//         ← Back to Home
//       </button>

//       {/* Toast Message */}
//       {showToast && (
//         <div
//           style={{
//             position: "fixed",
//             top: isMobile ? "10px" : "20px",
//             right: isMobile ? "10px" : "20px",
//             left: isMobile ? "10px" : "auto",
//             backgroundColor: toastType === "success" ? "#10B981" : "#EF4444",
//             color: "white",
//             padding: "12px 20px",
//             borderRadius: "8px",
//             boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
//             zIndex: 1000,
//             animation: "slideInRight 0.3s ease-out",
//             fontSize: isMobile ? "12px" : "14px",
//             fontWeight: "500",
//             textAlign: "center",
//           }}
//         >
//           {toastType === "success" ? "✅ " : "❌ "}
//           {toastMessage}
//         </div>
//       )}

//       {/* Forgot Password Modal */}
//       {showForgotPassword && (
//         <div
//           style={{
//             position: "fixed",
//             top: 0,
//             left: 0,
//             right: 0,
//             bottom: 0,
//             backgroundColor: "rgba(0,0,0,0.5)",
//             display: "flex",
//             justifyContent: "center",
//             alignItems: "center",
//             zIndex: 1001,
//             padding: "20px",
//           }}
//         >
//           <div
//             style={{
//               backgroundColor: "white",
//               padding: "30px",
//               borderRadius: "12px",
//               boxShadow: "0 10px 40px rgba(0,0,0,0.2)",
//               width: "100%",
//               maxWidth: "380px",
//               textAlign: "center",
//             }}
//           >
//             <h3
//               style={{
//                 color: "#333333",
//                 marginBottom: "10px",
//                 fontSize: "20px",
//                 fontWeight: "600",
//               }}
//             >
//               Reset Password
//             </h3>
//             <p
//               style={{
//                 color: "#666666",
//                 marginBottom: "20px",
//                 fontSize: "14px",
//               }}
//             >
//               Enter your email to receive a reset link
//             </p>

//             <form onSubmit={handleForgotPassword}>
//               <div style={{ marginBottom: "20px", textAlign: "left" }}>
//                 <input
//                   type="email"
//                   value={forgotEmail}
//                   onChange={(e) => setForgotEmail(e.target.value)}
//                   required
//                   placeholder="Enter your email"
//                   disabled={isLoading}
//                   style={{
//                     width: "100%",
//                     padding: "14px 16px",
//                     border: "1px solid #D1D5DB",
//                     borderRadius: "8px",
//                     fontSize: "14px",
//                     boxSizing: "border-box",
//                     outline: "none",
//                     transition: "border-color 0.2s ease",
//                     color: "#333333",
//                   }}
//                 />
//               </div>

//               <div
//                 style={{
//                   display: "flex",
//                   gap: "10px",
//                   justifyContent: "space-between",
//                 }}
//               >
//                 <button
//                   type="button"
//                   onClick={() => setShowForgotPassword(false)}
//                   disabled={isLoading}
//                   style={{
//                     padding: "12px 20px",
//                     backgroundColor: "#F3F4F6",
//                     color: "#333333",
//                     border: "none",
//                     borderRadius: "8px",
//                     fontSize: "14px",
//                     fontWeight: "500",
//                     cursor: "pointer",
//                     flex: 1,
//                     opacity: isLoading ? 0.7 : 1,
//                   }}
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={isLoading}
//                   style={{
//                     padding: "12px 20px",
//                     backgroundColor: "#7C2A62",
//                     color: "white",
//                     border: "none",
//                     borderRadius: "8px",
//                     fontSize: "14px",
//                     fontWeight: "500",
//                     cursor: "pointer",
//                     flex: 1,
//                     opacity: isLoading ? 0.7 : 1,
//                   }}
//                 >
//                   {isLoading ? "Sending..." : "Send Link"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* Main Card Container */}
//       <div
//         style={{
//           display: "flex",
//           width: "100%",
//           maxWidth: isMobile ? "100%" : isTablet ? "95%" : "1100px",
//           backgroundColor: "white",
//           borderRadius: "16px",
//           boxShadow: "0 10px 40px rgba(0, 0, 0, 0.1)",
//           overflow: "hidden",
//           minHeight: isMobile ? "auto" : "600px",
//           flexDirection: isMobile ? "column" : "row",
//           marginTop: isMobile ? "60px" : "0",
//           position: "relative",
//           zIndex: 2,
//         }}
//       >
//         {/* Left Side - Dynamic Content */}
//         <div
//           style={{
//             flex: isMobile ? "0 0 auto" : 1,
//             background: `linear-gradient(135deg, #7C2A62 0%, #5a1a4a 100%)`,
//             color: "white",
//             padding: isMobile ? "30px 20px" : isTablet ? "30px" : "40px",
//             display: "flex",
//             flexDirection: "column",
//             justifyContent: "center",
//             position: "relative",
//             overflow: "hidden",
//             minHeight: isMobile ? "250px" : "auto",
//           }}
//         >
//           <div
//             style={{
//               position: "absolute",
//               top: 0,
//               left: 0,
//               right: 0,
//               bottom: 0,
//               backgroundImage: `url(${currentUserType.image})`,
//               backgroundSize: "cover",
//               backgroundPosition: "center",
//               opacity: 0.15,
//             }}
//           />

//           <div
//             style={{
//               position: "relative",
//               zIndex: 2,
//               textAlign: "center",
//             }}
//           >
//             <div
//               style={{
//                 fontSize: isMobile ? "36px" : "48px",
//                 marginBottom: isMobile ? "15px" : "20px",
//                 opacity: 0.9,
//               }}
//             >
//               {userType === "user" && "👤"}
//               {userType === "vendor" && "🏪"}
//               {userType === "delivery" && "🚚"}
//               {userType === "doctor" && "👨‍⚕️"}
//             </div>

//             <h2
//               style={{
//                 fontSize: isMobile ? "20px" : isTablet ? "24px" : "28px",
//                 fontWeight: "700",
//                 marginBottom: isMobile ? "12px" : "16px",
//                 lineHeight: "1.3",
//               }}
//             >
//               {currentUserType.title}
//             </h2>

//             <p
//               style={{
//                 fontSize: isMobile ? "13px" : "16px",
//                 lineHeight: "1.6",
//                 opacity: 0.9,
//                 marginBottom: isMobile ? "20px" : "30px",
//                 maxWidth: isMobile ? "100%" : "400px",
//                 marginLeft: "auto",
//                 marginRight: "auto",
//                 padding: isMobile ? "0 10px" : "0",
//               }}
//             >
//               {currentUserType.quote}
//             </p>

//             <div
//               style={{
//                 display: "flex",
//                 justifyContent: "center",
//                 gap: "6px",
//                 flexWrap: "wrap",
//                 flexDirection: isMobile ? "row" : "row",
//               }}
//             >
//               {userTypes.map((user) => (
//                 <button
//                   key={user.type}
//                   type="button"
//                   onClick={() => handleUserTypeChange(user.type)}
//                   style={{
//                     padding: isMobile ? "8px 12px" : "10px 16px",
//                     border: `2px solid ${
//                       userType === user.type ? "white" : "rgba(255,255,255,0.3)"
//                     }`,
//                     borderRadius: "8px",
//                     backgroundColor:
//                       userType === user.type
//                         ? "rgba(255,255,255,0.2)"
//                         : "transparent",
//                     color: "white",
//                     fontWeight: "500",
//                     cursor: "pointer",
//                     fontSize: isMobile ? "11px" : "12px",
//                     display: "flex",
//                     alignItems: "center",
//                     gap: "6px",
//                     transition: "all 0.3s ease",
//                     minWidth: isMobile ? "70px" : "auto",
//                     opacity: isLoading ? 0.7 : 1,
//                   }}
//                   disabled={isLoading}
//                 >
//                   <span style={{ fontSize: isMobile ? "14px" : "16px" }}>
//                     {user.type === "user" && "👤"}
//                     {user.type === "vendor" && "🏪"}
//                     {user.type === "delivery" && "🚚"}
//                     {user.type === "doctor" && "👨‍⚕️"}
//                   </span>
//                   <span>{user.label}</span>
//                 </button>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Right Side - Login Form */}
//         <div
//           style={{
//             flex: isMobile ? "1 1 auto" : 1,
//             padding: isMobile ? "25px 20px" : isTablet ? "35px 30px" : "40px",
//             display: "flex",
//             flexDirection: "column",
//             justifyContent: "center",
//             overflowY: "auto",
//           }}
//         >
//           <div
//             style={{
//               textAlign: "center",
//               marginBottom: isMobile ? "20px" : "30px",
//             }}
//           >
//             <h1
//               style={{
//                 fontSize: isMobile ? "24px" : isTablet ? "28px" : "32px",
//                 fontWeight: "700",
//                 marginBottom: "6px",
//                 color: "#7C2A62",
//                 letterSpacing: "0.5px",
//               }}
//             >
//               QUICKMED
//             </h1>
//             <h2
//               style={{
//                 color: "#333333",
//                 fontSize: isMobile ? "18px" : isTablet ? "22px" : "24px",
//                 fontWeight: "600",
//                 marginBottom: "4px",
//               }}
//             >
//               Login
//             </h2>
//           </div>

//           <form onSubmit={handleSubmit}>
//             <div
//               style={{
//                 marginBottom: isMobile ? "14px" : "16px",
//                 textAlign: "left",
//               }}
//             >
//               <label
//                 style={{
//                   display: "block",
//                   marginBottom: "6px",
//                   fontWeight: "500",
//                   color: "#333333",
//                   fontSize: isMobile ? "12px" : "13px",
//                 }}
//               >
//                 Email or Phone
//               </label>
//               <input
//                 type="text"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 required
//                 placeholder={`Enter your ${
//                   userType === "vendor" ? "business email" : "email or phone"
//                 }`}
//                 disabled={isLoading}
//                 style={{
//                   width: "100%",
//                   padding: isMobile ? "12px 14px" : "12px 14px",
//                   border: "1px solid #D1D5DB",
//                   borderRadius: "8px",
//                   fontSize: isMobile ? "14px" : "14px",
//                   boxSizing: "border-box",
//                   outline: "none",
//                   transition: "border-color 0.2s ease",
//                   color: "#333333",
//                 }}
//                 onFocus={(e) => (e.target.style.borderColor = "#7C2A62")}
//                 onBlur={(e) => (e.target.style.borderColor = "#D1D5DB")}
//               />
//             </div>

//             <div
//               style={{
//                 marginBottom: isMobile ? "14px" : "16px",
//                 textAlign: "left",
//               }}
//             >
//               <label
//                 style={{
//                   display: "block",
//                   marginBottom: "6px",
//                   fontWeight: "500",
//                   color: "#333333",
//                   fontSize: isMobile ? "12px" : "13px",
//                 }}
//               >
//                 Password
//               </label>
//               <div style={{ position: "relative" }}>
//                 <input
//                   type={showPassword ? "text" : "password"}
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   required
//                   placeholder="Enter your password"
//                   disabled={isLoading}
//                   style={{
//                     width: "100%",
//                     padding: isMobile
//                       ? "12px 45px 12px 14px"
//                       : "12px 45px 12px 14px",
//                     border: "1px solid #D1D5DB",
//                     borderRadius: "8px",
//                     fontSize: isMobile ? "14px" : "14px",
//                     boxSizing: "border-box",
//                     outline: "none",
//                     transition: "border-color 0.2s ease",
//                     color: "#333333",
//                   }}
//                   onFocus={(e) => (e.target.style.borderColor = "#7C2A62")}
//                   onBlur={(e) => (e.target.style.borderColor = "#D1D5DB")}
//                 />
//                 <button
//                   type="button"
//                   onClick={togglePasswordVisibility}
//                   onKeyDown={handlePasswordToggleKeyPress}
//                   style={{
//                     position: "absolute",
//                     right: "12px",
//                     top: "50%",
//                     transform: "translateY(-50%)",
//                     background: "none",
//                     border: "none",
//                     cursor: "pointer",
//                     color: "#666",
//                     padding: "4px",
//                     borderRadius: "4px",
//                     display: "flex",
//                     alignItems: "center",
//                     justifyContent: "center",
//                     width: "30px",
//                     height: "30px",
//                     opacity: isLoading ? 0.7 : 1,
//                   }}
//                   disabled={isLoading}
//                 >
//                   {showPassword ? <EyeOffIcon /> : <EyeIcon />}
//                 </button>
//               </div>
//             </div>

//             {/* Remember Me and Forgot Password Row */}
//             <div
//               style={{
//                 display: "flex",
//                 justifyContent: "space-between",
//                 alignItems: "center",
//                 marginBottom: isMobile ? "18px" : "20px",
//               }}
//             >
//               <label
//                 style={{
//                   display: "flex",
//                   alignItems: "center",
//                   gap: "8px",
//                   cursor: "pointer",
//                   fontSize: isMobile ? "12px" : "13px",
//                   color: "#333333",
//                 }}
//               >
//                 <input
//                   type="checkbox"
//                   checked={rememberMe}
//                   onChange={(e) => setRememberMe(e.target.checked)}
//                   style={{
//                     width: isMobile ? "14px" : "16px",
//                     height: isMobile ? "14px" : "16px",
//                   }}
//                   disabled={isLoading}
//                 />
//                 <span>Remember me</span>
//               </label>

//               <span
//                 onClick={() => !isLoading && setShowForgotPassword(true)}
//                 onKeyDown={(e) =>
//                   !isLoading &&
//                   (e.key === "Enter" || e.key === " ") &&
//                   setShowForgotPassword(true)
//                 }
//                 style={{
//                   color: "#7C2A62",
//                   fontSize: isMobile ? "12px" : "13px",
//                   fontWeight: "500",
//                   cursor: "pointer",
//                   transition: "all 0.2s ease",
//                   padding: "4px 8px",
//                   borderRadius: "4px",
//                 }}
//                 tabIndex={0}
//                 role="button"
//                 onMouseOver={(e) =>
//                   !isLoading &&
//                   ((e.target.style.color = "#5a1a4a"),
//                   (e.target.style.backgroundColor = "#F7D9EB"))
//                 }
//                 onMouseOut={(e) =>
//                   !isLoading &&
//                   ((e.target.style.color = "#7C2A62"),
//                   (e.target.style.backgroundColor = "transparent"))
//                 }
//               >
//                 Forgot Password?
//               </span>
//             </div>

//             <button
//               type="submit"
//               disabled={isLoading}
//               style={{
//                 width: "100%",
//                 padding: isMobile ? "12px" : "14px",
//                 backgroundColor: "#7C2A62",
//                 color: "white",
//                 border: "none",
//                 borderRadius: "8px",
//                 fontSize: isMobile ? "14px" : "16px",
//                 fontWeight: "600",
//                 cursor: "pointer",
//                 transition: "all 0.3s ease",
//                 opacity: isLoading ? 0.7 : 1,
//                 marginBottom: isMobile ? "18px" : "20px",
//                 boxShadow: "0 4px 12px rgba(124, 42, 98, 0.3)",
//               }}
//               onMouseOver={(e) =>
//                 !isLoading && (e.target.style.backgroundColor = "#5a1a4a")
//               }
//               onMouseOut={(e) =>
//                 !isLoading && (e.target.style.backgroundColor = "#7C2A62")
//               }
//             >
//               {isLoading
//                 ? "Signing In..."
//                 : `Login as ${currentUserType.label}`}
//             </button>
//           </form>

//           <div
//             style={{
//               display: "flex",
//               justifyContent: "center",
//               alignItems: "center",
//             }}
//           >
//             <p
//               style={{
//                 color: "#666666",
//                 fontSize: isMobile ? "12px" : "14px",
//                 textAlign: "center",
//                 margin: 0,
//               }}
//             >
//               Don't have an account?{" "}
//               <span
//                 onClick={() => !isLoading && onSwitchToSignup()}
//                 onKeyDown={(e) =>
//                   !isLoading &&
//                   (e.key === "Enter" || e.key === " ") &&
//                   onSwitchToSignup()
//                 }
//                 style={{
//                   color: "#7C2A62",
//                   fontWeight: "600",
//                   cursor: "pointer",
//                   padding: "2px 6px",
//                   borderRadius: "4px",
//                   transition: "all 0.2s ease",
//                   marginLeft: "4px",
//                 }}
//                 tabIndex={0}
//                 role="button"
//                 onMouseOver={(e) =>
//                   !isLoading &&
//                   ((e.target.style.color = "#5a1a4a"),
//                   (e.target.style.backgroundColor = "#F7D9EB"))
//                 }
//                 onMouseOut={(e) =>
//                   !isLoading &&
//                   ((e.target.style.color = "#7C2A62"),
//                   (e.target.style.backgroundColor = "transparent"))
//                 }
//               >
//                 Sign up
//               </span>
//             </p>
//           </div>
//         </div>
//       </div>

//       <style>
//         {`
//           @keyframes float {
//             0%, 100% {
//               transform: translateY(0) rotate(0deg);
//             }
//             33% {
//               transform: translateY(-20px) rotate(120deg);
//             }
//             66% {
//               transform: translateY(20px) rotate(240deg);
//             }
//           }

//           @keyframes slideInRight {
//             from {
//               transform: translateX(100%);
//               opacity: 0;
//             }
//             to {
//               transform: translateX(0);
//               opacity: 1;
//             }
//           }
          
//           @keyframes pulse {
//             0% { opacity: 1; }
//             50% { opacity: 0.7; }
//             100% { opacity: 1; }
//           }

//           button:disabled {
//             animation: pulse 1.5s ease-in-out infinite;
//             cursor: not-allowed;
//           }

//           /* Mobile-specific improvements */
//           @media (max-width: 768px) {
//             input, button {
//               font-size: 16px; /* Prevents zoom on iOS */
//             }
            
//             button, [role="button"] {
//               min-height: 44px;
//               min-width: 44px;
//             }
//           }

//           /* Tablet optimizations */
//           @media (min-width: 769px) and (max-width: 1024px) {
//             .login-container {
//               max-width: 95%;
//               margin: 20px auto;
//             }
//           }

//           /* Large desktop enhancements */
//           @media (min-width: 1200px) {
//             .login-container {
//               max-width: 1100px;
//             }
//           }
//         `}
//       </style>
//     </div>
//   );
// };

// export default Login;





import React, { useState, useEffect } from "react";

const Login = ({ onSwitchToSignup, onLoginSuccess, onBackToHome }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState("user");
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState("success");
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);

  const userTypes = [
    {
      type: "user",
      label: "User",
      image:
        "https://media.istockphoto.com/id/1140560047/photo/customer-in-pharmacy-holding-medicine-bottle-woman-reading-the-label-text-about-medical.jpg?s=612x612&w=0&k=20&c=IeZusngtnu-o4olnwAE62nk2Xcsj7xjtA4OopAubsdc=",
      quote:
        "Access healthcare services, medicine delivery, and doctor consultations with ease.",
      title: "Patient & Customer",
    },
    {
      type: "vendor",
      label: "Vendor",
      image:
        "https://plus.unsplash.com/premium_photo-1672759453651-c6834f55c4f6?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEyfHx8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=600",
      quote:
        "Manage your medical inventory efficiently and reach more customers through our platform.",
      title: "Vendor Management",
    },
    {
      type: "delivery",
      label: "Delivery",
      image:
        "https://media.istockphoto.com/id/1325274795/photo/black-delivery-man-in-mask-giving-cardboard-box-to-woman.jpg?s=612x612&w=0&k=20&c=CpkYYHqfz0vt166SMCHXyA0CRdnyOAmyniAcp171ZXw=",
      quote:
        "Join our network of healthcare heroes delivering medicines and supplies to those in need.",
      title: "Medical Delivery",
    },
    {
      type: "doctor",
      label: "Doctor",
      image:
        "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      quote:
        "Expand your practice and provide exceptional care through our telemedicine platform.",
      title: "Healthcare Professional",
    },
  ];

  const currentUserType = userTypes.find((user) => user.type === userType);

  // Initialize userType from localStorage and handle responsive layout
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      setIsMobile(width <= 768);
      setIsTablet(width > 768 && width <= 1024);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    // Check for remembered user type
    const remembered = localStorage.getItem("rememberMe");
    if (remembered) {
      try {
        const rememberData = JSON.parse(remembered);
        setEmail(rememberData.email || "");
        setUserType(rememberData.userType || "user");
        setRememberMe(true);
      } catch (error) {
        console.error("Error parsing remembered user:", error);
      }
    }

    // Check for last selected user type
    const lastSelected = localStorage.getItem("lastSelectedUserType");
    if (lastSelected) {
      setUserType(lastSelected);
    }

    // Check for recent signup type
    const recentSignup = localStorage.getItem("recentSignupType");
    if (recentSignup) {
      setUserType(recentSignup);
    }

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Generate floating elements for bubble animation
  const floatingElements = Array.from(
    { length: isMobile ? 8 : 15 },
    (_, i) => ({
      id: i,
      size: Math.random() * (isMobile ? 50 : 100) + (isMobile ? 30 : 50),
      left: Math.random() * 100,
      top: Math.random() * 100,
      animationDelay: Math.random() * 5,
    })
  );

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      setToastMessage("Please fill in all fields");
      setToastType("error");
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
      return;
    }

    setIsLoading(true);

    try {
      // Try the first endpoint
      const response = await fetch("http://127.0.0.1:8000/users/login/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          password,
          user_type: userType,
        }),
      });

      let data;
      
      if (response.ok) {
        data = await response.json();
      } else {
        // If first endpoint fails, try the second endpoint
        const altResponse = await fetch("http://127.0.0.1:8000/api/login/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email,
            password,
            user_type: userType,
          }),
        });

        if (altResponse.ok) {
          data = await altResponse.json();
        } else {
          const altError = await altResponse.json();
          throw new Error(altError.error || "Invalid login");
        }
      }

      // Handle successful login
      setToastMessage(`Welcome back, ${data.fullName || data.name || 'User'}`);
      setToastType("success");
      setShowToast(true);

      // Store token and user data
      localStorage.setItem("token", data.token);
      
      // Store user data in both formats for compatibility
      if (data.fullName || data.name) {
        localStorage.setItem("currentUser", JSON.stringify(data));
        localStorage.setItem("user", JSON.stringify(data));
      }

      if (rememberMe) {
        localStorage.setItem(
          "rememberMe",
          JSON.stringify({ email, userType })
        );
      }

      setEmail("");
      setPassword("");

      if (onLoginSuccess) {
        onLoginSuccess(data);
      }

    } catch (error) {
      const readableError = error.message || "Invalid login credentials";
      setToastMessage(readableError);
      setToastType("error");
      setShowToast(true);
    } finally {
      setIsLoading(false);
      setTimeout(() => setShowToast(false), 3000);
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();

    if (!forgotEmail.trim()) {
      setToastMessage("Please enter your email address");
      setToastType("error");
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
      return;
    }

    setIsLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      setToastMessage(`Password reset link sent to ${forgotEmail}`);
      setToastType("success");
      setShowToast(true);
      setShowForgotPassword(false);
      setForgotEmail("");
    } catch (error) {
      setToastMessage("Failed to send reset link. Please try again.");
      setToastType("error");
      setShowToast(true);
    } finally {
      setIsLoading(false);
      setTimeout(() => setShowToast(false), 3000);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handlePasswordToggleKeyPress = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      togglePasswordVisibility();
    }
  };

  // Update user type and store it
  const handleUserTypeChange = (newUserType) => {
    if (!isLoading) {
      setUserType(newUserType);
      // Store the selected user type for persistence
      localStorage.setItem("lastSelectedUserType", newUserType);
    }
  };

  const EyeIcon = () => (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
      <circle cx="12" cy="12" r="3"></circle>
    </svg>
  );

  const EyeOffIcon = () => (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
      <line x1="1" y1="1" x2="23" y2="23"></line>
    </svg>
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
        background:
          "linear-gradient(135deg, #F7D9EB 0%, #ffffff 50%, #F7D9EB 100%)",
        padding: isMobile ? "10px" : "20px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Bubble Animation Background */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          zIndex: 1,
        }}
      >
        {floatingElements.map((element) => (
          <div
            key={element.id}
            style={{
              position: "absolute",
              background: "rgba(124, 42, 98, 0.1)",
              borderRadius: "50%",
              animation: "float 6s ease-in-out infinite",
              width: element.size,
              height: element.size,
              left: `${element.left}%`,
              top: `${element.top}%`,
              animationDelay: `${element.animationDelay}s`,
            }}
          />
        ))}
      </div>

      {/* Back to Home Button */}
      <button
        onClick={onBackToHome}
        style={{
          position: isMobile ? "fixed" : "absolute",
          top: isMobile ? "16px" : "20px",
          left: isMobile ? "16px" : "20px",
          padding: isMobile ? "8px 16px" : "10px 20px",
          backgroundColor: "white",
          color: "#7C2A62",
          border: "2px solid #7C2A62",
          borderRadius: "8px",
          fontSize: isMobile ? "12px" : "14px",
          fontWeight: "500",
          cursor: "pointer",
          transition: "all 0.3s ease",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          zIndex: 10,
          opacity: isLoading ? 0.7 : 1,
        }}
        disabled={isLoading}
        onMouseOver={(e) =>
          !isLoading &&
          ((e.target.style.backgroundColor = "#7C2A62"),
          (e.target.style.color = "white"))
        }
        onMouseOut={(e) =>
          !isLoading &&
          ((e.target.style.backgroundColor = "white"),
          (e.target.style.color = "#7C2A62"))
        }
      >
        ← Back to Home
      </button>

      {/* Toast Message */}
      {showToast && (
        <div
          style={{
            position: "fixed",
            top: isMobile ? "10px" : "20px",
            right: isMobile ? "10px" : "20px",
            left: isMobile ? "10px" : "auto",
            backgroundColor: toastType === "success" ? "#10B981" : "#EF4444",
            color: "white",
            padding: "12px 20px",
            borderRadius: "8px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            zIndex: 1000,
            animation: "slideInRight 0.3s ease-out",
            fontSize: isMobile ? "12px" : "14px",
            fontWeight: "500",
            textAlign: "center",
          }}
        >
          {toastType === "success" ? "✅ " : "❌ "}
          {toastMessage}
        </div>
      )}

      {/* Forgot Password Modal */}
      {showForgotPassword && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1001,
            padding: "20px",
          }}
        >
          <div
            style={{
              backgroundColor: "white",
              padding: "30px",
              borderRadius: "12px",
              boxShadow: "0 10px 40px rgba(0,0,0,0.2)",
              width: "100%",
              maxWidth: "380px",
              textAlign: "center",
            }}
          >
            <h3
              style={{
                color: "#333333",
                marginBottom: "10px",
                fontSize: "20px",
                fontWeight: "600",
              }}
            >
              Reset Password
            </h3>
            <p
              style={{
                color: "#666666",
                marginBottom: "20px",
                fontSize: "14px",
              }}
            >
              Enter your email to receive a reset link
            </p>

            <form onSubmit={handleForgotPassword}>
              <div style={{ marginBottom: "20px", textAlign: "left" }}>
                <input
                  type="email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  required
                  placeholder="Enter your email"
                  disabled={isLoading}
                  style={{
                    width: "100%",
                    padding: "14px 16px",
                    border: "1px solid #D1D5DB",
                    borderRadius: "8px",
                    fontSize: "14px",
                    boxSizing: "border-box",
                    outline: "none",
                    transition: "border-color 0.2s ease",
                    color: "#333333",
                  }}
                />
              </div>

              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  justifyContent: "space-between",
                }}
              >
                <button
                  type="button"
                  onClick={() => setShowForgotPassword(false)}
                  disabled={isLoading}
                  style={{
                    padding: "12px 20px",
                    backgroundColor: "#F3F4F6",
                    color: "#333333",
                    border: "none",
                    borderRadius: "8px",
                    fontSize: "14px",
                    fontWeight: "500",
                    cursor: "pointer",
                    flex: 1,
                    opacity: isLoading ? 0.7 : 1,
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  style={{
                    padding: "12px 20px",
                    backgroundColor: "#7C2A62",
                    color: "white",
                    border: "none",
                    borderRadius: "8px",
                    fontSize: "14px",
                    fontWeight: "500",
                    cursor: "pointer",
                    flex: 1,
                    opacity: isLoading ? 0.7 : 1,
                  }}
                >
                  {isLoading ? "Sending..." : "Send Link"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Main Card Container */}
      <div
        style={{
          display: "flex",
          width: "100%",
          maxWidth: isMobile ? "100%" : isTablet ? "95%" : "1100px",
          backgroundColor: "white",
          borderRadius: "16px",
          boxShadow: "0 10px 40px rgba(0, 0, 0, 0.1)",
          overflow: "hidden",
          minHeight: isMobile ? "auto" : "600px",
          flexDirection: isMobile ? "column" : "row",
          marginTop: isMobile ? "60px" : "0",
          position: "relative",
          zIndex: 2,
        }}
      >
        {/* Left Side - Dynamic Content */}
        <div
          style={{
            flex: isMobile ? "0 0 auto" : 1,
            background: `linear-gradient(135deg, #7C2A62 0%, #5a1a4a 100%)`,
            color: "white",
            padding: isMobile ? "30px 20px" : isTablet ? "30px" : "40px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            position: "relative",
            overflow: "hidden",
            minHeight: isMobile ? "250px" : "auto",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundImage: `url(${currentUserType.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              opacity: 0.15,
            }}
          />

          <div
            style={{
              position: "relative",
              zIndex: 2,
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: isMobile ? "36px" : "48px",
                marginBottom: isMobile ? "15px" : "20px",
                opacity: 0.9,
              }}
            >
              {userType === "user" && "👤"}
              {userType === "vendor" && "🏪"}
              {userType === "delivery" && "🚚"}
              {userType === "doctor" && "👨‍⚕️"}
            </div>

            <h2
              style={{
                fontSize: isMobile ? "20px" : isTablet ? "24px" : "28px",
                fontWeight: "700",
                marginBottom: isMobile ? "12px" : "16px",
                lineHeight: "1.3",
              }}
            >
              {currentUserType.title}
            </h2>

            <p
              style={{
                fontSize: isMobile ? "13px" : "16px",
                lineHeight: "1.6",
                opacity: 0.9,
                marginBottom: isMobile ? "20px" : "30px",
                maxWidth: isMobile ? "100%" : "400px",
                marginLeft: "auto",
                marginRight: "auto",
                padding: isMobile ? "0 10px" : "0",
              }}
            >
              {currentUserType.quote}
            </p>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "6px",
                flexWrap: "wrap",
                flexDirection: isMobile ? "row" : "row",
              }}
            >
              {userTypes.map((user) => (
                <button
                  key={user.type}
                  type="button"
                  onClick={() => handleUserTypeChange(user.type)}
                  style={{
                    padding: isMobile ? "8px 12px" : "10px 16px",
                    border: `2px solid ${
                      userType === user.type ? "white" : "rgba(255,255,255,0.3)"
                    }`,
                    borderRadius: "8px",
                    backgroundColor:
                      userType === user.type
                        ? "rgba(255,255,255,0.2)"
                        : "transparent",
                    color: "white",
                    fontWeight: "500",
                    cursor: "pointer",
                    fontSize: isMobile ? "11px" : "12px",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    transition: "all 0.3s ease",
                    minWidth: isMobile ? "70px" : "auto",
                    opacity: isLoading ? 0.7 : 1,
                  }}
                  disabled={isLoading}
                >
                  <span style={{ fontSize: isMobile ? "14px" : "16px" }}>
                    {user.type === "user" && "👤"}
                    {user.type === "vendor" && "🏪"}
                    {user.type === "delivery" && "🚚"}
                    {user.type === "doctor" && "👨‍⚕️"}
                  </span>
                  <span>{user.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div
          style={{
            flex: isMobile ? "1 1 auto" : 1,
            padding: isMobile ? "25px 20px" : isTablet ? "35px 30px" : "40px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            overflowY: "auto",
          }}
        >
          <div
            style={{
              textAlign: "center",
              marginBottom: isMobile ? "20px" : "30px",
            }}
          >
            <h1
              style={{
                fontSize: isMobile ? "24px" : isTablet ? "28px" : "32px",
                fontWeight: "700",
                marginBottom: "6px",
                color: "#7C2A62",
                letterSpacing: "0.5px",
              }}
            >
              QUICKMED
            </h1>
            <h2
              style={{
                color: "#333333",
                fontSize: isMobile ? "18px" : isTablet ? "22px" : "24px",
                fontWeight: "600",
                marginBottom: "4px",
              }}
            >
              Login
            </h2>
          </div>

          <form onSubmit={handleSubmit}>
            <div
              style={{
                marginBottom: isMobile ? "14px" : "16px",
                textAlign: "left",
              }}
            >
              <label
                style={{
                  display: "block",
                  marginBottom: "6px",
                  fontWeight: "500",
                  color: "#333333",
                  fontSize: isMobile ? "12px" : "13px",
                }}
              >
                Email or Phone
              </label>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder={`Enter your ${
                  userType === "vendor" ? "business email" : "email or phone"
                }`}
                disabled={isLoading}
                style={{
                  width: "100%",
                  padding: isMobile ? "12px 14px" : "12px 14px",
                  border: "1px solid #D1D5DB",
                  borderRadius: "8px",
                  fontSize: isMobile ? "14px" : "14px",
                  boxSizing: "border-box",
                  outline: "none",
                  transition: "border-color 0.2s ease",
                  color: "#333333",
                }}
                onFocus={(e) => (e.target.style.borderColor = "#7C2A62")}
                onBlur={(e) => (e.target.style.borderColor = "#D1D5DB")}
              />
            </div>

            <div
              style={{
                marginBottom: isMobile ? "14px" : "16px",
                textAlign: "left",
              }}
            >
              <label
                style={{
                  display: "block",
                  marginBottom: "6px",
                  fontWeight: "500",
                  color: "#333333",
                  fontSize: isMobile ? "12px" : "13px",
                }}
              >
                Password
              </label>
              <div style={{ position: "relative" }}>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="Enter your password"
                  disabled={isLoading}
                  style={{
                    width: "100%",
                    padding: isMobile
                      ? "12px 45px 12px 14px"
                      : "12px 45px 12px 14px",
                    border: "1px solid #D1D5DB",
                    borderRadius: "8px",
                    fontSize: isMobile ? "14px" : "14px",
                    boxSizing: "border-box",
                    outline: "none",
                    transition: "border-color 0.2s ease",
                    color: "#333333",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "#7C2A62")}
                  onBlur={(e) => (e.target.style.borderColor = "#D1D5DB")}
                />
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  onKeyDown={handlePasswordToggleKeyPress}
                  style={{
                    position: "absolute",
                    right: "12px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: "#666",
                    padding: "4px",
                    borderRadius: "4px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "30px",
                    height: "30px",
                    opacity: isLoading ? 0.7 : 1,
                  }}
                  disabled={isLoading}
                >
                  {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </div>
            </div>

            {/* Remember Me and Forgot Password Row */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: isMobile ? "18px" : "20px",
              }}
            >
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  cursor: "pointer",
                  fontSize: isMobile ? "12px" : "13px",
                  color: "#333333",
                }}
              >
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  style={{
                    width: isMobile ? "14px" : "16px",
                    height: isMobile ? "14px" : "16px",
                  }}
                  disabled={isLoading}
                />
                <span>Remember me</span>
              </label>

              <span
                onClick={() => !isLoading && setShowForgotPassword(true)}
                onKeyDown={(e) =>
                  !isLoading &&
                  (e.key === "Enter" || e.key === " ") &&
                  setShowForgotPassword(true)
                }
                style={{
                  color: "#7C2A62",
                  fontSize: isMobile ? "12px" : "13px",
                  fontWeight: "500",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  padding: "4px 8px",
                  borderRadius: "4px",
                }}
                tabIndex={0}
                role="button"
                onMouseOver={(e) =>
                  !isLoading &&
                  ((e.target.style.color = "#5a1a4a"),
                  (e.target.style.backgroundColor = "#F7D9EB"))
                }
                onMouseOut={(e) =>
                  !isLoading &&
                  ((e.target.style.color = "#7C2A62"),
                  (e.target.style.backgroundColor = "transparent"))
                }
              >
                Forgot Password?
              </span>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              style={{
                width: "100%",
                padding: isMobile ? "12px" : "14px",
                backgroundColor: "#7C2A62",
                color: "white",
                border: "none",
                borderRadius: "8px",
                fontSize: isMobile ? "14px" : "16px",
                fontWeight: "600",
                cursor: "pointer",
                transition: "all 0.3s ease",
                opacity: isLoading ? 0.7 : 1,
                marginBottom: isMobile ? "18px" : "20px",
                boxShadow: "0 4px 12px rgba(124, 42, 98, 0.3)",
              }}
              onMouseOver={(e) =>
                !isLoading && (e.target.style.backgroundColor = "#5a1a4a")
              }
              onMouseOut={(e) =>
                !isLoading && (e.target.style.backgroundColor = "#7C2A62")
              }
            >
              {isLoading
                ? "Signing In..."
                : `Login as ${currentUserType.label}`}
            </button>
          </form>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <p
              style={{
                color: "#666666",
                fontSize: isMobile ? "12px" : "14px",
                textAlign: "center",
                margin: 0,
              }}
            >
              Don't have an account?{" "}
              <span
                onClick={() => !isLoading && onSwitchToSignup()}
                onKeyDown={(e) =>
                  !isLoading &&
                  (e.key === "Enter" || e.key === " ") &&
                  onSwitchToSignup()
                }
                style={{
                  color: "#7C2A62",
                  fontWeight: "600",
                  cursor: "pointer",
                  padding: "2px 6px",
                  borderRadius: "4px",
                  transition: "all 0.2s ease",
                  marginLeft: "4px",
                }}
                tabIndex={0}
                role="button"
                onMouseOver={(e) =>
                  !isLoading &&
                  ((e.target.style.color = "#5a1a4a"),
                  (e.target.style.backgroundColor = "#F7D9EB"))
                }
                onMouseOut={(e) =>
                  !isLoading &&
                  ((e.target.style.color = "#7C2A62"),
                  (e.target.style.backgroundColor = "transparent"))
                }
              >
                Sign up
              </span>
            </p>
          </div>
        </div>
      </div>

      <style>
        {`
          @keyframes float {
            0%, 100% {
              transform: translateY(0) rotate(0deg);
            }
            33% {
              transform: translateY(-20px) rotate(120deg);
            }
            66% {
              transform: translateY(20px) rotate(240deg);
            }
          }

          @keyframes slideInRight {
            from {
              transform: translateX(100%);
              opacity: 0;
            }
            to {
              transform: translateX(0);
              opacity: 1;
            }
          }
          
          @keyframes pulse {
            0% { opacity: 1; }
            50% { opacity: 0.7; }
            100% { opacity: 1; }
          }

          button:disabled {
            animation: pulse 1.5s ease-in-out infinite;
            cursor: not-allowed;
          }

          /* Mobile-specific improvements */
          @media (max-width: 768px) {
            input, button {
              font-size: 16px; /* Prevents zoom on iOS */
            }
            
            button, [role="button"] {
              min-height: 44px;
              min-width: 44px;
            }
          }

          /* Tablet optimizations */
          @media (min-width: 769px) and (max-width: 1024px) {
            .login-container {
              max-width: 95%;
              margin: 20px auto;
            }
          }

          /* Large desktop enhancements */
          @media (min-width: 1200px) {
            .login-container {
              max-width: 1100px;
            }
          }
        `}
      </style>
    </div>
  );
};

export default Login;