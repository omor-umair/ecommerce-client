// "use client";

// import React, { useMemo, useRef, useState } from "react";
// import { allCountries } from "country-telephone-data";
// import * as Flags from "country-flag-icons/react/3x2";
// import AccountSidebar from "@/app/components/AccountSidebar";
// import { LuEye, LuEyeOff, LuCheck } from "react-icons/lu";

// const CountryFlag = ({
//   iso2 = "",
//   className = "w-5 h-3.5 rounded-[2px] object-cover shrink-0",
// }) => {
//   const code = String(iso2 || "").trim().toUpperCase();
//   const FlagComponent = Flags[code];

//   if (!FlagComponent) {
//     return (
//       <span className="text-[11px] font-bold text-gray-500 px-0.5 select-none">
//         {code || "🌐"}
//       </span>
//     );
//   }

//   return <FlagComponent title={code} className={className} />;
// };

// const COUNTRY_CODES = allCountries
//   .map((c) => {
//     const iso2 = String(c.iso2 || "").toUpperCase();
//     const dial = `+${String(c.dialCode || "").replace(/^\+/, "")}`;
//     return {
//       iso2,
//       dial,
//       name: c.name || iso2,
//     };
//   })
//   .filter((c) => c.iso2 && c.dial !== "+");

// const DEFAULT_COUNTRY =
//   COUNTRY_CODES.find((c) => c.iso2 === "BD") ||
//   COUNTRY_CODES.find((c) => c.iso2 === "IN") ||
//   COUNTRY_CODES[0];

// export default function MyAccountPage() {
//   const passwordSectionRef = useRef(null);
//   const oldPasswordInputRef = useRef(null);

//   const [profile, setProfile] = useState({
//     fullName: "RINKU VERMA",
//     email: "rinkuv37@gmail.com",
//     countryIso: DEFAULT_COUNTRY?.iso2 || "BD",
//     phone: "98737-98202",
//     avatar: "",
//   });

//   const [profileStatus, setProfileStatus] = useState({ type: "", message: "" });
//   const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);

//   const [passwordForm, setPasswordForm] = useState({
//     oldPassword: "",
//     newPassword: "",
//     confirmPassword: "",
//   });
//   const [showPasswords, setShowPasswords] = useState({
//     old: false,
//     new: false,
//     confirm: false,
//   });
//   const [passwordStatus, setPasswordStatus] = useState({
//     type: "",
//     message: "",
//   });
//   const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);

//   const selectedCountryObj = useMemo(() => {
//     return (
//       COUNTRY_CODES.find((c) => c.iso2 === profile.countryIso) ||
//       DEFAULT_COUNTRY
//     );
//   }, [profile.countryIso]);

//   const currentDial = selectedCountryObj?.dial || "+880";

//   const handleProfileChange = (e) => {
//     const { name, value } = e.target;
//     setProfile((prev) => ({ ...prev, [name]: value }));
//     if (profileStatus.message) {
//       setProfileStatus({ type: "", message: "" });
//     }
//   };

//   const handleAvatarChange = (previewUrl) => {
//     setProfile((prev) => ({ ...prev, avatar: previewUrl }));
//   };

//   const handleScrollToPassword = () => {
//     passwordSectionRef.current?.scrollIntoView({
//       behavior: "smooth",
//       block: "nearest",
//     });
//     setTimeout(() => {
//       oldPasswordInputRef.current?.focus();
//     }, 350);
//   };

//   const handleProfileSubmit = async (e) => {
//     e.preventDefault();
//     if (!profile.fullName.trim()) {
//       setProfileStatus({ type: "error", message: "Full Name is required." });
//       return;
//     }
//     if (!profile.email.trim()) {
//       setProfileStatus({ type: "error", message: "Email is required." });
//       return;
//     }

//     setIsUpdatingProfile(true);
//     try {
//       // এখানে আপনার Update Profile API কল যুক্ত করতে পারেন
//       setProfileStatus({
//         type: "success",
//         message: "Profile information updated successfully.",
//       });
//     } catch {
//       setProfileStatus({
//         type: "error",
//         message: "Could not update profile. Please try again.",
//       });
//     } finally {
//       setIsUpdatingProfile(false);
//     }
//   };

//   const handlePasswordChange = (e) => {
//     const { name, value } = e.target;
//     setPasswordForm((prev) => ({ ...prev, [name]: value }));
//     if (passwordStatus.message) {
//       setPasswordStatus({ type: "", message: "" });
//     }
//   };

//   const togglePasswordVisibility = (field) => {
//     setShowPasswords((prev) => ({ ...prev, [field]: !prev[field] }));
//   };

//   const handlePasswordSubmit = async (e) => {
//     e.preventDefault();

//     if (!passwordForm.oldPassword) {
//       setPasswordStatus({
//         type: "error",
//         message: "Please enter your old password.",
//       });
//       return;
//     }
//     if (passwordForm.newPassword.length < 6) {
//       setPasswordStatus({
//         type: "error",
//         message: "New password must be at least 6 characters.",
//       });
//       return;
//     }
//     if (passwordForm.newPassword !== passwordForm.confirmPassword) {
//       setPasswordStatus({
//         type: "error",
//         message: "New password and confirm password do not match.",
//       });
//       return;
//     }

//     setIsUpdatingPassword(true);
//     try {
//       // এখানে আপনার Change Password API কল যুক্ত করতে পারেন
//       setPasswordStatus({
//         type: "success",
//         message: "Password changed successfully.",
//       });
//       setPasswordForm({
//         oldPassword: "",
//         newPassword: "",
//         confirmPassword: "",
//       });
//     } catch {
//       setPasswordStatus({
//         type: "error",
//         message: "Failed to change password. Please try again.",
//       });
//     } finally {
//       setIsUpdatingPassword(false);
//     }
//   };

//   return (
//     <section className="min-h-[calc(100vh-140px)] bg-[#f7f9f8] py-7 sm:py-10 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row gap-6 items-start">
//         {/* বাম পাশ: Account Sidebar */}
//         <AccountSidebar
//           user={{
//             name: profile.fullName,
//             email: profile.email,
//             avatar: profile.avatar,
//           }}
//           onAvatarChange={handleAvatarChange}
//         />

//         {/* ডান পাশ: My Profile + Change Password */}
//         <div className="flex-1 w-full min-w-0 space-y-6">
//           {/* My Profile Card */}
//           <div className="bg-white border border-gray-200/90 rounded-md p-5 sm:p-7 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
//             <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 mb-6 border-b border-gray-100">
//               <div>
//                 <h1 className="text-lg sm:text-xl font-bold text-gray-800">
//                   My Profile
//                 </h1>
//                 <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
//                   All your account information in one place
//                 </p>
//               </div>

//               <button
//                 type="button"
//                 onClick={handleScrollToPassword}
//                 className="self-start sm:self-auto px-3.5 py-2 rounded border border-[#9be0cb] text-[#00a878] hover:bg-[#00a878] hover:text-white text-xs font-semibold transition-colors cursor-pointer"
//               >
//                 Change Password
//               </button>
//             </div>

//             {profileStatus.message && (
//               <div
//                 className={`mb-4 flex items-center gap-2 rounded border px-3.5 py-2.5 text-xs sm:text-sm ${
//                   profileStatus.type === "success"
//                     ? "border-emerald-200 bg-emerald-50 text-emerald-800"
//                     : "border-red-200 bg-red-50 text-red-600"
//                 }`}
//               >
//                 {profileStatus.type === "success" && (
//                   <LuCheck className="w-4 h-4 shrink-0 text-[#00a878]" />
//                 )}
//                 <span>{profileStatus.message}</span>
//               </div>
//             )}

//             <form onSubmit={handleProfileSubmit} noValidate>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
//                 {/* Full Name */}
//                 <div className="relative">
//                   <label
//                     htmlFor="fullName"
//                     className="block text-[11px] font-medium text-gray-500 mb-1"
//                   >
//                     Full Name
//                   </label>
//                   <input
//                     id="fullName"
//                     name="fullName"
//                     type="text"
//                     value={profile.fullName}
//                     onChange={handleProfileChange}
//                     placeholder="Full Name"
//                     className="w-full h-11 px-3.5 text-sm font-medium text-gray-800 bg-[#edf2f7]/60 focus:bg-white border border-gray-200 rounded focus:outline-none focus:border-[#00a878] transition-colors"
//                   />
//                 </div>

//                 {/* Email */}
//                 <div className="relative">
//                   <label
//                     htmlFor="email"
//                     className="block text-[11px] font-medium text-gray-500 mb-1"
//                   >
//                     Email
//                   </label>
//                   <input
//                     id="email"
//                     name="email"
//                     type="email"
//                     value={profile.email}
//                     onChange={handleProfileChange}
//                     placeholder="Email"
//                     className="w-full h-11 px-3.5 text-sm text-gray-800 bg-white border border-gray-200 rounded focus:outline-none focus:border-[#00a878] transition-colors"
//                   />
//                 </div>

//                 {/* Phone Number with Country Flag & Code */}
//                 <div className="md:col-span-1">
//                   <label htmlFor="phone" className="sr-only">
//                     Phone Number
//                   </label>
//                   <div className="flex items-center h-11 border border-gray-200 rounded bg-white focus-within:border-[#00a878] transition-colors overflow-hidden">
//                     <div className="flex items-center h-full px-2.5 bg-gray-50/70 border-r border-gray-200 shrink-0 gap-1.5">
//                       <CountryFlag iso2={selectedCountryObj?.iso2} />
//                       <select
//                         aria-label="Country dialing code"
//                         name="countryIso"
//                         value={profile.countryIso}
//                         onChange={handleProfileChange}
//                         className="max-w-[95px] bg-transparent text-xs font-medium text-gray-700 focus:outline-none cursor-pointer"
//                       >
//                         {COUNTRY_CODES.map((c) => (
//                           <option key={c.iso2} value={c.iso2}>
//                             {c.dial} ({c.iso2})
//                           </option>
//                         ))}
//                       </select>
//                     </div>

//                     <span className="pl-2.5 pr-1 text-xs sm:text-sm text-gray-600 select-none shrink-0">
//                       {currentDial}
//                     </span>

//                     <input
//                       id="phone"
//                       name="phone"
//                       type="tel"
//                       value={profile.phone}
//                       onChange={handleProfileChange}
//                       placeholder="Phone number"
//                       className="w-full h-full pr-3 pl-1 text-xs sm:text-sm text-gray-800 placeholder:text-gray-400 bg-transparent focus:outline-none"
//                     />
//                   </div>
//                 </div>
//               </div>

//               <div className="mt-6">
//                 <button
//                   type="submit"
//                   disabled={isUpdatingProfile}
//                   className="px-5 py-2.5 rounded bg-[#00a878] hover:bg-[#009268] disabled:opacity-60 text-white text-xs sm:text-sm font-semibold transition-colors shadow-2xs cursor-pointer"
//                 >
//                   {isUpdatingProfile ? "Updating..." : "Update Profile"}
//                 </button>
//               </div>
//             </form>
//           </div>

//           {/* Change Password Card */}
//           <div
//             ref={passwordSectionRef}
//             className="bg-white border border-gray-200/90 rounded-md p-5 sm:p-7 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
//           >
//             <div className="pb-5 mb-6 border-b border-gray-100">
//               <h2 className="text-lg sm:text-xl font-bold text-gray-800">
//                 Change Password
//               </h2>
//               <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
//                 Update Your Password
//               </p>
//             </div>

//             {passwordStatus.message && (
//               <div
//                 className={`mb-4 flex items-center gap-2 rounded border px-3.5 py-2.5 text-xs sm:text-sm ${
//                   passwordStatus.type === "success"
//                     ? "border-emerald-200 bg-emerald-50 text-emerald-800"
//                     : "border-red-200 bg-red-50 text-red-600"
//                 }`}
//               >
//                 {passwordStatus.type === "success" && (
//                   <LuCheck className="w-4 h-4 shrink-0 text-[#00a878]" />
//                 )}
//                 <span>{passwordStatus.message}</span>
//               </div>
//             )}

//             <form onSubmit={handlePasswordSubmit} noValidate>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
//                 {/* Old Password */}
//                 <div className="relative">
//                   <label htmlFor="oldPassword" className="sr-only">
//                     Old Password
//                   </label>
//                   <input
//                     ref={oldPasswordInputRef}
//                     id="oldPassword"
//                     name="oldPassword"
//                     type={showPasswords.old ? "text" : "password"}
//                     value={passwordForm.oldPassword}
//                     onChange={handlePasswordChange}
//                     placeholder="Old Password"
//                     className="w-full h-11 pl-3.5 pr-10 text-sm text-gray-800 placeholder:text-gray-400 bg-white border border-gray-200 rounded focus:outline-none focus:border-[#00a878] transition-colors"
//                   />
//                   <button
//                     type="button"
//                     onClick={() => togglePasswordVisibility("old")}
//                     aria-label={
//                       showPasswords.old ? "Hide old password" : "Show old password"
//                     }
//                     className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-700 cursor-pointer"
//                   >
//                     {showPasswords.old ? (
//                       <LuEyeOff className="w-4 h-4" />
//                     ) : (
//                       <LuEye className="w-4 h-4" />
//                     )}
//                   </button>
//                 </div>

//                 {/* New Password */}
//                 <div className="relative">
//                   <label htmlFor="newPassword" className="sr-only">
//                     New Password
//                   </label>
//                   <input
//                     id="newPassword"
//                     name="newPassword"
//                     type={showPasswords.new ? "text" : "password"}
//                     value={passwordForm.newPassword}
//                     onChange={handlePasswordChange}
//                     placeholder="New Password"
//                     className="w-full h-11 pl-3.5 pr-10 text-sm text-gray-800 placeholder:text-gray-400 bg-white border border-gray-200 rounded focus:outline-none focus:border-[#00a878] transition-colors"
//                   />
//                   <button
//                     type="button"
//                     onClick={() => togglePasswordVisibility("new")}
//                     aria-label={
//                       showPasswords.new ? "Hide new password" : "Show new password"
//                     }
//                     className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-700 cursor-pointer"
//                   >
//                     {showPasswords.new ? (
//                       <LuEyeOff className="w-4 h-4" />
//                     ) : (
//                       <LuEye className="w-4 h-4" />
//                     )}
//                   </button>
//                 </div>

//                 {/* Confirm Password */}
//                 <div className="relative md:col-span-1">
//                   <label htmlFor="confirmPassword" className="sr-only">
//                     Confirm Password
//                   </label>
//                   <input
//                     id="confirmPassword"
//                     name="confirmPassword"
//                     type={showPasswords.confirm ? "text" : "password"}
//                     value={passwordForm.confirmPassword}
//                     onChange={handlePasswordChange}
//                     placeholder="Confirm Password"
//                     className="w-full h-11 pl-3.5 pr-10 text-sm text-gray-800 placeholder:text-gray-400 bg-white border border-gray-200 rounded focus:outline-none focus:border-[#00a878] transition-colors"
//                   />
//                   <button
//                     type="button"
//                     onClick={() => togglePasswordVisibility("confirm")}
//                     aria-label={
//                       showPasswords.confirm
//                         ? "Hide confirm password"
//                         : "Show confirm password"
//                     }
//                     className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-700 cursor-pointer"
//                   >
//                     {showPasswords.confirm ? (
//                       <LuEyeOff className="w-4 h-4" />
//                     ) : (
//                       <LuEye className="w-4 h-4" />
//                     )}
//                   </button>
//                 </div>
//               </div>

//               <div className="mt-6">
//                 <button
//                   type="submit"
//                   disabled={isUpdatingPassword}
//                   className="px-5 py-2.5 rounded bg-[#00a878] hover:bg-[#009268] disabled:opacity-60 text-white text-xs sm:text-sm font-semibold transition-colors shadow-2xs cursor-pointer"
//                 >
//                   {isUpdatingPassword ? "Updating..." : "Change Password"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }




























// "use client";

// import React, { useMemo, useRef, useState } from "react";
// import { allCountries } from "country-telephone-data";
// import * as Flags from "country-flag-icons/react/3x2";
// import { LuEye, LuEyeOff, LuCheck } from "react-icons/lu";

// const CountryFlag = ({
//   iso2 = "",
//   className = "w-5 h-3.5 rounded-[2px] object-cover shrink-0",
// }) => {
//   const code = String(iso2 || "").trim().toUpperCase();
//   const FlagComponent = Flags[code];

//   if (!FlagComponent) {
//     return (
//       <span className="text-[11px] font-bold text-gray-500 px-0.5 select-none">
//         {code || "🌐"}
//       </span>
//     );
//   }

//   return <FlagComponent title={code} className={className} />;
// };

// const COUNTRY_CODES = allCountries
//   .map((c) => {
//     const iso2 = String(c.iso2 || "").toUpperCase();
//     const dial = `+${String(c.dialCode || "").replace(/^\+/, "")}`;
//     return {
//       iso2,
//       dial,
//       name: c.name || iso2,
//     };
//   })
//   .filter((c) => c.iso2 && c.dial !== "+");

// const DEFAULT_COUNTRY =
//   COUNTRY_CODES.find((c) => c.iso2 === "BD") ||
//   COUNTRY_CODES.find((c) => c.iso2 === "IN") ||
//   COUNTRY_CODES[0];

// const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

// export default function MyAccountPage() {
//   const passwordSectionRef = useRef(null);
//   const oldPasswordInputRef = useRef(null);

//   const [profile, setProfile] = useState({
//     fullName: "Shara Wilson",
//     email: "sharawilson@gmail.com",
//     countryIso: DEFAULT_COUNTRY?.iso2 || "AU",
//     phone: "737-98290",
//   });

//   const [profileStatus, setProfileStatus] = useState({ type: "", message: "" });
//   const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);

//   const [passwordForm, setPasswordForm] = useState({
//     oldPassword: "",
//     newPassword: "",
//     confirmPassword: "",
//   });
//   const [showPasswords, setShowPasswords] = useState({
//     old: false,
//     new: false,
//     confirm: false,
//   });
//   const [passwordStatus, setPasswordStatus] = useState({
//     type: "",
//     message: "",
//   });
//   const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);

//   const selectedCountryObj = useMemo(() => {
//     return (
//       COUNTRY_CODES.find((c) => c.iso2 === profile.countryIso) ||
//       DEFAULT_COUNTRY
//     );
//   }, [profile.countryIso]);

//   const currentDial = selectedCountryObj?.dial || "+880";

//   const handleProfileChange = (e) => {
//     const { name, value } = e.target;
//     setProfile((prev) => ({ ...prev, [name]: value }));
//     if (profileStatus.message) {
//       setProfileStatus({ type: "", message: "" });
//     }
//   };

//   const handleScrollToPassword = () => {
//     passwordSectionRef.current?.scrollIntoView({
//       behavior: "smooth",
//       block: "nearest",
//     });
//     setTimeout(() => {
//       oldPasswordInputRef.current?.focus();
//     }, 350);
//   };

//   const handleProfileSubmit = async (e) => {
//     e.preventDefault();

//     if (!profile.fullName.trim()) {
//       setProfileStatus({ type: "error", message: "Full Name is required." });
//       return;
//     }
//     if (!profile.email.trim()) {
//       setProfileStatus({ type: "error", message: "Email is required." });
//       return;
//     }
//     if (!isValidEmail(profile.email)) {
//       setProfileStatus({
//         type: "error",
//         message: "Please enter a valid email address.",
//       });
//       return;
//     }

//     setIsUpdatingProfile(true);
//     try {
//       // ভবিষ্যতে এখানে Update Profile API কল যুক্ত করতে পারেন
//       setProfileStatus({
//         type: "success",
//         message: "Profile information updated successfully.",
//       });
//     } catch {
//       setProfileStatus({
//         type: "error",
//         message: "Could not update profile. Please try again.",
//       });
//     } finally {
//       setIsUpdatingProfile(false);
//     }
//   };

//   const handlePasswordChange = (e) => {
//     const { name, value } = e.target;
//     setPasswordForm((prev) => ({ ...prev, [name]: value }));
//     if (passwordStatus.message) {
//       setPasswordStatus({ type: "", message: "" });
//     }
//   };

//   const togglePasswordVisibility = (field) => {
//     setShowPasswords((prev) => ({ ...prev, [field]: !prev[field] }));
//   };

//   const handlePasswordSubmit = async (e) => {
//     e.preventDefault();

//     if (!passwordForm.oldPassword) {
//       setPasswordStatus({
//         type: "error",
//         message: "Please enter your old password.",
//       });
//       return;
//     }
//     if (passwordForm.newPassword.length < 6) {
//       setPasswordStatus({
//         type: "error",
//         message: "New password must be at least 6 characters.",
//       });
//       return;
//     }
//     if (passwordForm.newPassword !== passwordForm.confirmPassword) {
//       setPasswordStatus({
//         type: "error",
//         message: "New password and confirm password do not match.",
//       });
//       return;
//     }

//     setIsUpdatingPassword(true);
//     try {
//       // ভবিষ্যতে এখানে Change Password API কল যুক্ত করতে পারেন
//       setPasswordStatus({
//         type: "success",
//         message: "Password changed successfully.",
//       });
//       setPasswordForm({
//         oldPassword: "",
//         newPassword: "",
//         confirmPassword: "",
//       });
//     } catch {
//       setPasswordStatus({
//         type: "error",
//         message: "Failed to change password. Please try again.",
//       });
//     } finally {
//       setIsUpdatingPassword(false);
//     }
//   };

//   return (
//     <div className="w-full space-y-6">
//       {/* My Profile Card */}
//       <div className="bg-white border border-gray-200/90 rounded-md p-5 sm:p-7 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
//         <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 mb-6 border-b border-gray-100">
//           <div>
//             <h1 className="text-lg sm:text-xl font-bold text-gray-800">
//               My Profile
//             </h1>
//             <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
//               All your account information in one place
//             </p>
//           </div>

//           <button
//             type="button"
//             onClick={handleScrollToPassword}
//             className="self-start sm:self-auto px-3.5 py-2 rounded border border-[#9be0cb] text-[#00a878] hover:bg-[#00a878] hover:text-white text-xs font-semibold transition-colors cursor-pointer"
//           >
//             Change Password
//           </button>
//         </div>

//         {profileStatus.message && (
//           <div
//             className={`mb-4 flex items-center gap-2 rounded border px-3.5 py-2.5 text-xs sm:text-sm ${
//               profileStatus.type === "success"
//                 ? "border-emerald-200 bg-emerald-50 text-emerald-800"
//                 : "border-red-200 bg-red-50 text-red-600"
//             }`}
//           >
//             {profileStatus.type === "success" && (
//               <LuCheck className="w-4 h-4 shrink-0 text-[#00a878]" />
//             )}
//             <span>{profileStatus.message}</span>
//           </div>
//         )}

//         <form onSubmit={handleProfileSubmit} noValidate>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
//             {/* Full Name */}
//             <div className="relative">
//               <label
//                 htmlFor="fullName"
//                 className="block text-[11px] font-medium text-gray-500 mb-1"
//               >
//                 Full Name
//               </label>
//               <input
//                 id="fullName"
//                 name="fullName"
//                 type="text"
//                 value={profile.fullName}
//                 onChange={handleProfileChange}
//                 placeholder="Full Name"
//                 className="w-full h-11 px-3.5 text-sm font-medium text-gray-800 bg-[#edf2f7]/60 focus:bg-white border border-gray-200 rounded focus:outline-none focus:border-[#00a878] transition-colors"
//               />
//             </div>

//             {/* Email */}
//             <div className="relative">
//               <label
//                 htmlFor="email"
//                 className="block text-[11px] font-medium text-gray-500 mb-1"
//               >
//                 Email
//               </label>
//               <input
//                 id="email"
//                 name="email"
//                 type="email"
//                 value={profile.email}
//                 onChange={handleProfileChange}
//                 placeholder="Email"
//                 className="w-full h-11 px-3.5 text-sm text-gray-800 bg-white border border-gray-200 rounded focus:outline-none focus:border-[#00a878] transition-colors"
//               />
//             </div>

//             {/* Phone Number with Country Flag & Code */}
//             <div className="md:col-span-1">
//               <label htmlFor="phone" className="sr-only">
//                 Phone Number
//               </label>
//               <div className="flex items-center h-11 border border-gray-200 rounded bg-white focus-within:border-[#00a878] transition-colors overflow-hidden">
//                 <div className="flex items-center h-full px-2.5 bg-gray-50/70 border-r border-gray-200 shrink-0 gap-1.5">
//                   <CountryFlag iso2={selectedCountryObj?.iso2} />
//                   <select
//                     aria-label="Country dialing code"
//                     name="countryIso"
//                     value={profile.countryIso}
//                     onChange={handleProfileChange}
//                     className="max-w-[95px] bg-transparent text-xs font-medium text-gray-700 focus:outline-none cursor-pointer"
//                   >
//                     {COUNTRY_CODES.map((c) => (
//                       <option key={c.iso2} value={c.iso2}>
//                         {c.dial} ({c.iso2})
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 <span className="pl-2.5 pr-1 text-xs sm:text-sm text-gray-600 select-none shrink-0">
//                   {currentDial}
//                 </span>

//                 <input
//                   id="phone"
//                   name="phone"
//                   type="tel"
//                   value={profile.phone}
//                   onChange={handleProfileChange}
//                   placeholder="Phone number"
//                   className="w-full h-full pr-3 pl-1 text-xs sm:text-sm text-gray-800 placeholder:text-gray-400 bg-transparent focus:outline-none"
//                 />
//               </div>
//             </div>
//           </div>

//           <div className="mt-6">
//             <button
//               type="submit"
//               disabled={isUpdatingProfile}
//               className="px-5 py-2.5 rounded bg-[#00a878] hover:bg-[#009268] disabled:opacity-60 text-white text-xs sm:text-sm font-semibold transition-colors shadow-2xs cursor-pointer"
//             >
//               {isUpdatingProfile ? "Updating..." : "Update Profile"}
//             </button>
//           </div>
//         </form>
//       </div>

//       {/* Change Password Card */}
//       <div
//         ref={passwordSectionRef}
//         className="bg-white border border-gray-200/90 rounded-md p-5 sm:p-7 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
//       >
//         <div className="pb-5 mb-6 border-b border-gray-100">
//           <h2 className="text-lg sm:text-xl font-bold text-gray-800">
//             Change Password
//           </h2>
//           <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
//             Update Your Password
//           </p>
//         </div>

//         {passwordStatus.message && (
//           <div
//             className={`mb-4 flex items-center gap-2 rounded border px-3.5 py-2.5 text-xs sm:text-sm ${
//               passwordStatus.type === "success"
//                 ? "border-emerald-200 bg-emerald-50 text-emerald-800"
//                 : "border-red-200 bg-red-50 text-red-600"
//             }`}
//           >
//             {passwordStatus.type === "success" && (
//               <LuCheck className="w-4 h-4 shrink-0 text-[#00a878]" />
//             )}
//             <span>{passwordStatus.message}</span>
//           </div>
//         )}

//         <form onSubmit={handlePasswordSubmit} noValidate>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
//             {/* Old Password */}
//             <div className="relative">
//               <label htmlFor="oldPassword" className="sr-only">
//                 Old Password
//               </label>
//               <input
//                 ref={oldPasswordInputRef}
//                 id="oldPassword"
//                 name="oldPassword"
//                 type={showPasswords.old ? "text" : "password"}
//                 value={passwordForm.oldPassword}
//                 onChange={handlePasswordChange}
//                 placeholder="Old Password"
//                 className="w-full h-11 pl-3.5 pr-10 text-sm text-gray-800 placeholder:text-gray-400 bg-white border border-gray-200 rounded focus:outline-none focus:border-[#00a878] transition-colors"
//               />
//               <button
//                 type="button"
//                 onClick={() => togglePasswordVisibility("old")}
//                 aria-label={
//                   showPasswords.old ? "Hide old password" : "Show old password"
//                 }
//                 className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-700 cursor-pointer"
//               >
//                 {showPasswords.old ? (
//                   <LuEyeOff className="w-4 h-4" />
//                 ) : (
//                   <LuEye className="w-4 h-4" />
//                 )}
//               </button>
//             </div>

//             {/* New Password */}
//             <div className="relative">
//               <label htmlFor="newPassword" className="sr-only">
//                 New Password
//               </label>
//               <input
//                 id="newPassword"
//                 name="newPassword"
//                 type={showPasswords.new ? "text" : "password"}
//                 value={passwordForm.newPassword}
//                 onChange={handlePasswordChange}
//                 placeholder="New Password"
//                 className="w-full h-11 pl-3.5 pr-10 text-sm text-gray-800 placeholder:text-gray-400 bg-white border border-gray-200 rounded focus:outline-none focus:border-[#00a878] transition-colors"
//               />
//               <button
//                 type="button"
//                 onClick={() => togglePasswordVisibility("new")}
//                 aria-label={
//                   showPasswords.new ? "Hide new password" : "Show new password"
//                 }
//                 className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-700 cursor-pointer"
//               >
//                 {showPasswords.new ? (
//                   <LuEyeOff className="w-4 h-4" />
//                 ) : (
//                   <LuEye className="w-4 h-4" />
//                 )}
//               </button>
//             </div>

//             {/* Confirm Password */}
//             <div className="relative md:col-span-1">
//               <label htmlFor="confirmPassword" className="sr-only">
//                 Confirm Password
//               </label>
//               <input
//                 id="confirmPassword"
//                 name="confirmPassword"
//                 type={showPasswords.confirm ? "text" : "password"}
//                 value={passwordForm.confirmPassword}
//                 onChange={handlePasswordChange}
//                 placeholder="Confirm Password"
//                 className="w-full h-11 pl-3.5 pr-10 text-sm text-gray-800 placeholder:text-gray-400 bg-white border border-gray-200 rounded focus:outline-none focus:border-[#00a878] transition-colors"
//               />
//               <button
//                 type="button"
//                 onClick={() => togglePasswordVisibility("confirm")}
//                 aria-label={
//                   showPasswords.confirm
//                     ? "Hide confirm password"
//                     : "Show confirm password"
//                 }
//                 className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-700 cursor-pointer"
//               >
//                 {showPasswords.confirm ? (
//                   <LuEyeOff className="w-4 h-4" />
//                 ) : (
//                   <LuEye className="w-4 h-4" />
//                 )}
//               </button>
//             </div>
//           </div>

//           <div className="mt-6">
//             <button
//               type="submit"
//               disabled={isUpdatingPassword}
//               className="px-5 py-2.5 rounded bg-[#00a878] hover:bg-[#009268] disabled:opacity-60 text-white text-xs sm:text-sm font-semibold transition-colors shadow-2xs cursor-pointer"
//             >
//               {isUpdatingPassword ? "Updating..." : "Change Password"}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }




































"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { allCountries } from "country-telephone-data";
import * as Flags from "country-flag-icons/react/3x2";
import {
  LuEye,
  LuEyeOff,
  LuCheck,
  LuSearch,
  LuChevronDown,
  LuRotateCcw,
} from "react-icons/lu";

const CountryFlag = ({
  iso2 = "",
  className = "w-5 h-3.5 rounded-[2px] object-cover shrink-0",
}) => {
  const code = String(iso2 || "").trim().toUpperCase();
  const FlagComponent = Flags[code];

  if (!FlagComponent) {
    return (
      <span className="text-[11px] font-bold text-gray-500 px-0.5 select-none">
        {code || "🌐"}
      </span>
    );
  }

  return <FlagComponent title={code} className={className} />;
};

const PREFERRED_DEFAULT_ISOS = ["AU", "US", "GB"];

const COUNTRY_CODES = allCountries
  .map((c) => {
    const iso2 = String(c.iso2 || "").toUpperCase();
    const dial = `+${String(c.dialCode || "").replace(/^\+/, "")}`;
    return {
      iso2,
      dial,
      name: c.name || iso2,
    };
  })
  .filter((c) => c.iso2 && c.dial !== "+");

const DEFAULT_COUNTRY =
  COUNTRY_CODES.find((c) => PREFERRED_DEFAULT_ISOS.includes(c.iso2)) ||
  COUNTRY_CODES[0];

// const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

// ✅ আরও স্ট্রিক্ট ইমেইল ভ্যালিডেশন
const isValidEmail = (email) => {
  if (!email) return false;
  const trimmed = email.trim();
  
 // ২. স্ট্রিক্ট রেজেক্স: 
  // - @ এর আগে ও পরে স্পেস নেই
  // - ডোমেইন এক্সটেনশন (TLD) কমপক্ষে ২ থেকে ৬ অক্ষরের হতে হবে (যেমন: com, net, org, info, co.uk)
  // - ডোমেইন এক্সটেনশনের পরে আর কোনো অক্ষর থাকতে পারবে না
  // const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
  
  // অতিরিক্ত চেক: ডাবল ডট (..) থাকলে ভুল
  if (trimmed.includes("..")) return false;
  
  return emailRegex.test(trimmed);
};

const normalizePhoneDigits = (raw = "") => raw.replace(/\D/g, "");

const EMPTY_PASSWORD_FORM = {
  oldPassword: "",
  newPassword: "",
  confirmPassword: "",
};

const HIDDEN_PASSWORDS = {
  old: false,
  new: false,
  confirm: false,
};

/* ============================================================================
 * Mock Database & API Adapter Layer
 * Connect your real database / API inside these functions without changing UI.
 * ============================================================================ */
const MOCK_DB = {
  currentUserId: "usr-101",
  currentPassword: "password123",
  users: [
    {
      id: "usr-101",
      fullName: "Shara Wilson",
      email: "sharawilson@gmail.com",
      countryIso: DEFAULT_COUNTRY?.iso2 || "AU",
      dial: DEFAULT_COUNTRY?.dial || "+61",
      phone: "412-345-678",
    },
    {
      id: "usr-102",
      fullName: "Liam Carter",
      email: "liam.carter@example.com",
      countryIso: "US",
      dial: "+1",
      phone: "202-555-0148",
    },
    {
      id: "usr-103",
      fullName: "Emma Davies",
      email: "emma.davies@example.com",
      countryIso: "GB",
      dial: "+44",
      phone: "7700-900123",
    },
  ],
};

async function checkProfileUniquenessInDb({ email, fullPhone, currentUserId }) {
  // Replace with real API call:
  // const res = await fetch('/api/user/check-unique', { method: 'POST', body: JSON.stringify({ email, fullPhone }) });
  await new Promise((resolve) => setTimeout(resolve, 250));

  const cleanEmail = email.trim().toLowerCase();
  const cleanPhoneDigits = normalizePhoneDigits(fullPhone);

  const emailTaken = MOCK_DB.users.some(
    (u) => u.id !== currentUserId && u.email.trim().toLowerCase() === cleanEmail
  );
  if (emailTaken) {
    return {
      isUnique: false,
      reason: "This email is already in use by another account.",
    };
  }

  const phoneTaken = MOCK_DB.users.some(
    (u) =>
      u.id !== currentUserId &&
      normalizePhoneDigits(`${u.dial || ""}${u.phone}`) === cleanPhoneDigits
  );
  if (phoneTaken) {
    return {
      isUnique: false,
      reason: "This phone number is already in use by another account.",
    };
  }

  return { isUnique: true, reason: "" };
}

async function updateProfileInDb(payload) {
  // Replace with real API call:
  // return await fetch('/api/user/profile', { method: 'PUT', body: JSON.stringify(payload) });
  await new Promise((resolve) => setTimeout(resolve, 400));

  MOCK_DB.users = MOCK_DB.users.map((u) =>
    u.id === MOCK_DB.currentUserId
      ? {
          ...u,
          fullName: payload.fullName,
          email: payload.email,
          countryIso: payload.countryIso,
          dial: payload.dial,
          phone: payload.phone,
        }
      : u
  );

  return { ok: true };
}

async function changePasswordInDb({ oldPassword, newPassword }) {
  // Replace with real API call:
  // return await fetch('/api/user/change-password', { method: 'POST', body: JSON.stringify({ oldPassword, newPassword }) });
  await new Promise((resolve) => setTimeout(resolve, 400));

  if (oldPassword !== MOCK_DB.currentPassword) {
    return { ok: false, message: "Old password does not match current password." };
  }

  MOCK_DB.currentPassword = newPassword;
  return { ok: true, message: "Password changed successfully." };
}

export default function MyAccountPage() {
  const countryDropdownRef = useRef(null);
  const countrySearchInputRef = useRef(null);

  const initialProfile = useMemo(() => {
    const found =
      MOCK_DB.users.find((u) => u.id === MOCK_DB.currentUserId) ||
      MOCK_DB.users[0];
    return {
      fullName: found?.fullName || "Shara Wilson",
      email: found?.email || "sharawilson@gmail.com",
      countryIso: found?.countryIso || DEFAULT_COUNTRY?.iso2 || "AU",
      phone: found?.phone || "412-345-678",
    };
  }, []);

  const [savedProfile, setSavedProfile] = useState(initialProfile);
  const [profile, setProfile] = useState(initialProfile);

  const [isCountryOpen, setIsCountryOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState("");

  const [uniquenessState, setUniquenessState] = useState({
    checking: false,
    isUnique: true,
    error: "",
  });
  const [profileStatus, setProfileStatus] = useState({ type: "", message: "" });
  const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);

  const [passwordForm, setPasswordForm] = useState(EMPTY_PASSWORD_FORM);
  const [showPasswords, setShowPasswords] = useState(HIDDEN_PASSWORDS);
  const [passwordStatus, setPasswordStatus] = useState({
    type: "",
    message: "",
  });
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);

  const selectedCountryObj = useMemo(() => {
    return (
      COUNTRY_CODES.find((c) => c.iso2 === profile.countryIso) ||
      DEFAULT_COUNTRY
    );
  }, [profile.countryIso]);

  const currentDial = selectedCountryObj?.dial || "+61";

  const filteredCountries = useMemo(() => {
    const q = countrySearch.trim().toLowerCase();
    if (!q) return COUNTRY_CODES;
    return COUNTRY_CODES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.iso2.toLowerCase().includes(q) ||
        c.dial.toLowerCase().includes(q)
    );
  }, [countrySearch]);

  useEffect(() => {
    if (!isCountryOpen) return;
    const handleOutsideClick = (e) => {
      if (
        countryDropdownRef.current &&
        !countryDropdownRef.current.contains(e.target)
      ) {
        setIsCountryOpen(false);
        setCountrySearch("");
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [isCountryOpen]);

  useEffect(() => {
    if (isCountryOpen) {
      setTimeout(() => countrySearchInputRef.current?.focus(), 50);
    }
  }, [isCountryOpen]);

  const hasProfileChanges = useMemo(() => {
    return (
      profile.fullName.trim() !== savedProfile.fullName.trim() ||
      profile.email.trim().toLowerCase() !==
        savedProfile.email.trim().toLowerCase() ||
      profile.countryIso !== savedProfile.countryIso ||
      normalizePhoneDigits(profile.phone) !==
        normalizePhoneDigits(savedProfile.phone)
    );
  }, [profile, savedProfile]);

  const emailOrPhoneChanged = useMemo(() => {
    return (
      profile.email.trim().toLowerCase() !==
        savedProfile.email.trim().toLowerCase() ||
      profile.countryIso !== savedProfile.countryIso ||
      normalizePhoneDigits(profile.phone) !==
        normalizePhoneDigits(savedProfile.phone)
    );
  }, [profile, savedProfile]);

  useEffect(() => {
    if (!emailOrPhoneChanged) {
      setUniquenessState({ checking: false, isUnique: true, error: "" });
      return;
    }

    if (!profile.email.trim() || !isValidEmail(profile.email)) {
      setUniquenessState({ checking: false, isUnique: false, error: "" });
      return;
    }

    if (normalizePhoneDigits(profile.phone).length < 6) {
      setUniquenessState({ checking: false, isUnique: false, error: "" });
      return;
    }

    let cancelled = false;
    setUniquenessState((prev) => ({ ...prev, checking: true, error: "" }));

    const timer = setTimeout(async () => {
      const fullPhone = `${currentDial}${profile.phone}`;
      const result = await checkProfileUniquenessInDb({
        email: profile.email,
        fullPhone,
        currentUserId: MOCK_DB.currentUserId,
      });

      if (cancelled) return;
      setUniquenessState({
        checking: false,
        isUnique: result.isUnique,
        error: result.reason,
      });
    }, 300);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [emailOrPhoneChanged, profile.email, profile.phone, currentDial]);

  const profileButtonGuard = useMemo(() => {
    if (!hasProfileChanges) {
      return {
        canSubmit: false,
        tone: "muted",
        text: "Make changes to enable Update Profile",
      };
    }
    if (!profile.fullName.trim()) {
      return {
        canSubmit: false,
        tone: "error",
        text: "Full Name is required.",
      };
    }
    if (!profile.email.trim() || !isValidEmail(profile.email)) {
      return {
        canSubmit: false,
        tone: "error",
        text: "Please enter a valid email address.",
      };
    }
    if (normalizePhoneDigits(profile.phone).length < 6) {
      return {
        canSubmit: false,
        tone: "error",
        text: "Please enter a valid phone number.",
      };
    }
    if (uniquenessState.checking) {
      return {
        canSubmit: false,
        tone: "warning",
        text: "Checking email and phone uniqueness...",
      };
    }
    if (!uniquenessState.isUnique) {
      return {
        canSubmit: false,
        tone: "error",
        text:
          uniquenessState.error ||
          "Email or phone number is already taken.",
      };
    }

    return {
      canSubmit: true,
      tone: "ok",
      text: "",
    };
  }, [hasProfileChanges, profile, uniquenessState]);

  const passwordValidation = useMemo(() => {
    const { oldPassword, newPassword, confirmPassword } = passwordForm;
    const anyTyped = Boolean(oldPassword || newPassword || confirmPassword);

    if (!anyTyped) {
      return {
        canSubmit: false,
        errorText: "",
      };
    }
    if (!oldPassword) {
      return {
        canSubmit: false,
        errorText: "Please enter your old password.",
      };
    }
    if (oldPassword !== MOCK_DB.currentPassword) {
      return {
        canSubmit: false,
        errorText: "Old password does not match your current password.",
      };
    }
    if (!newPassword) {
      return {
        canSubmit: false,
        errorText: "Please enter a new password.",
      };
    }
    if (newPassword.length < 6) {
      return {
        canSubmit: false,
        errorText: "New password must be at least 6 characters.",
      };
    }
    if (newPassword === oldPassword) {
      return {
        canSubmit: false,
        errorText: "New password must be different from old password.",
      };
    }
    if (!confirmPassword) {
      return {
        canSubmit: false,
        errorText: "Please confirm your new password.",
      };
    }
    if (newPassword !== confirmPassword) {
      return {
        canSubmit: false,
        errorText:
          "Password mismatch: New password and confirm password do not match.",
      };
    }

    return {
      canSubmit: true,
      errorText: "",
    };
  }, [passwordForm]);

  const hasPasswordInputs = Boolean(
    passwordForm.oldPassword ||
      passwordForm.newPassword ||
      passwordForm.confirmPassword ||
      passwordStatus.message
  );

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
    if (profileStatus.message) {
      setProfileStatus({ type: "", message: "" });
    }
  };

  const handleSelectCountry = (iso2) => {
    setProfile((prev) => ({ ...prev, countryIso: iso2 }));
    setIsCountryOpen(false);
    setCountrySearch("");
    if (profileStatus.message) {
      setProfileStatus({ type: "", message: "" });
    }
  };

  const handleResetProfile = () => {
    setProfile(savedProfile);
    setIsCountryOpen(false);
    setCountrySearch("");
    setUniquenessState({ checking: false, isUnique: true, error: "" });
    setProfileStatus({ type: "", message: "" });
  };

  const handleResetPasswordForm = () => {
    setPasswordForm(EMPTY_PASSWORD_FORM);
    setShowPasswords(HIDDEN_PASSWORDS);
    setPasswordStatus({ type: "", message: "" });
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    if (!profileButtonGuard.canSubmit || isUpdatingProfile) return;

    setIsUpdatingProfile(true);
    try {
      const payload = {
        fullName: profile.fullName.trim(),
        email: profile.email.trim(),
        countryIso: profile.countryIso,
        dial: currentDial,
        phone: profile.phone.trim(),
      };
      await updateProfileInDb(payload);
      setSavedProfile({
        fullName: payload.fullName,
        email: payload.email,
        countryIso: payload.countryIso,
        phone: payload.phone,
      });
      setProfileStatus({
        type: "success",
        message: "Profile information updated successfully.",
      });
    } catch {
      setProfileStatus({
        type: "error",
        message: "Could not update profile. Please try again.",
      });
    } finally {
      setIsUpdatingProfile(false);
    }
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordForm((prev) => ({ ...prev, [name]: value }));
    if (passwordStatus.message) {
      setPasswordStatus({ type: "", message: "" });
    }
  };

  const togglePasswordVisibility = (field) => {
    setShowPasswords((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (!passwordValidation.canSubmit || isUpdatingPassword) return;

    setIsUpdatingPassword(true);
    try {
      const res = await changePasswordInDb({
        oldPassword: passwordForm.oldPassword,
        newPassword: passwordForm.newPassword,
      });

      if (!res.ok) {
        setPasswordStatus({
          type: "error",
          message: res.message || "Failed to change password.",
        });
        return;
      }

      setPasswordStatus({
        type: "success",
        message: res.message || "Password changed successfully.",
      });
      setPasswordForm(EMPTY_PASSWORD_FORM);
      setShowPasswords(HIDDEN_PASSWORDS);
    } catch {
      setPasswordStatus({
        type: "error",
        message: "Failed to change password. Please try again.",
      });
    } finally {
      setIsUpdatingPassword(false);
    }
  };

  return (
    <div className="w-full space-y-6">
      {/* My Profile Card */}
      <div className="bg-white border border-gray-200/90 rounded-md p-5 sm:p-7 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 mb-6 border-b border-gray-100">
          <div>
            <h1 className="text-lg sm:text-xl font-bold text-gray-800">
              My Profile
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
              All your account information in one place
            </p>
          </div>

          <button
            type="button"
            onClick={handleResetProfile}
            disabled={!hasProfileChanges && !profileStatus.message}
            className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-gray-200 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed text-xs font-semibold transition-colors cursor-pointer"
          >
            <LuRotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>

        {profileStatus.message && (
          <div
            className={`mb-4 flex items-center gap-2 rounded border px-3.5 py-2.5 text-xs sm:text-sm ${
              profileStatus.type === "success"
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : "border-red-200 bg-red-50 text-red-600"
            }`}
          >
            {profileStatus.type === "success" && (
              <LuCheck className="w-4 h-4 shrink-0 text-[#00a878]" />
            )}
            <span>{profileStatus.message}</span>
          </div>
        )}

        <form onSubmit={handleProfileSubmit} noValidate>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {/* Full Name */}
            <div className="relative">
              <label
                htmlFor="fullName"
                className="block text-[11px] font-medium text-gray-500 mb-1"
              >
                Full Name
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                value={profile.fullName}
                onChange={handleProfileChange}
                placeholder="Full Name"
                className="w-full h-11 px-3.5 text-sm font-medium text-gray-800 bg-[#edf2f7]/60 focus:bg-white border border-gray-200 rounded focus:outline-none focus:border-[#00a878] transition-colors"
              />
            </div>

            {/* Email */}
            <div className="relative">
              <label
                htmlFor="email"
                className="block text-[11px] font-medium text-gray-500 mb-1"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={profile.email}
                onChange={handleProfileChange}
                placeholder="Email"
                className="w-full h-11 px-3.5 text-sm text-gray-800 bg-white border border-gray-200 rounded focus:outline-none focus:border-[#00a878] transition-colors"
              />
            </div>

            {/* Phone Number with Searchable Country Flag & Code */}
            <div className="md:col-span-1 relative" ref={countryDropdownRef}>
              <label htmlFor="phone" className="sr-only">
                Phone Number
              </label>
              <div className="flex items-center h-11 border border-gray-200 rounded bg-white focus-within:border-[#00a878] transition-colors">
                <button
                  type="button"
                  onClick={() => setIsCountryOpen((prev) => !prev)}
                  aria-expanded={isCountryOpen}
                  aria-label="Search and select country dialing code"
                  className="flex items-center h-full px-2.5 bg-gray-50/70 hover:bg-gray-100/80 border-r border-gray-200 rounded-l shrink-0 gap-1.5 cursor-pointer transition-colors"
                >
                  <CountryFlag iso2={selectedCountryObj?.iso2} />
                  <span className="text-xs font-medium text-gray-700 whitespace-nowrap">
                    {currentDial} ({selectedCountryObj?.iso2})
                  </span>
                  <LuChevronDown className="w-3.5 h-3.5 text-gray-500 shrink-0" />
                </button>

                <span className="pl-2.5 pr-1 text-xs sm:text-sm text-gray-600 select-none shrink-0">
                  {currentDial}
                </span>

                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={profile.phone}
                  onChange={handleProfileChange}
                  placeholder="Phone number"
                  className="w-full h-full pr-3 pl-1 text-xs sm:text-sm text-gray-800 placeholder:text-gray-400 bg-transparent rounded-r focus:outline-none"
                />
              </div>

              {isCountryOpen && (
                <div className="absolute left-0 top-12 z-30 w-72 sm:w-80 bg-white border border-gray-200 rounded-md shadow-lg overflow-hidden">
                  <div className="p-2 border-b border-gray-100 bg-gray-50/60">
                    <div className="relative flex items-center">
                      <LuSearch className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 pointer-events-none" />
                      <input
                        ref={countrySearchInputRef}
                        type="text"
                        value={countrySearch}
                        onChange={(e) => setCountrySearch(e.target.value)}
                        placeholder="Search country, code or +dial..."
                        className="w-full h-8 pl-8 pr-2.5 text-xs text-gray-800 placeholder:text-gray-400 bg-white border border-gray-200 rounded focus:outline-none focus:border-[#00a878]"
                      />
                    </div>
                  </div>

                  <ul className="max-h-56 overflow-y-auto divide-y divide-gray-50">
                    {filteredCountries.length === 0 ? (
                      <li className="py-5 text-center text-xs text-gray-500">
                        No country found
                      </li>
                    ) : (
                      filteredCountries.map((c) => {
                        const isSelected = c.iso2 === profile.countryIso;
                        return (
                          <li key={c.iso2}>
                            <button
                              type="button"
                              onClick={() => handleSelectCountry(c.iso2)}
                              className={`w-full px-3 py-2 flex items-center justify-between gap-2 text-left text-xs transition-colors cursor-pointer ${
                                isSelected
                                  ? "bg-emerald-50 text-[#00855e] font-semibold"
                                  : "text-gray-700 hover:bg-gray-50"
                              }`}
                            >
                              <span className="flex items-center gap-2 min-w-0">
                                <CountryFlag iso2={c.iso2} />
                                <span className="truncate">{c.name}</span>
                              </span>
                              <span className="text-[11px] font-medium text-gray-500 shrink-0">
                                {c.dial} ({c.iso2})
                              </span>
                            </button>
                          </li>
                        );
                      })
                    )}
                  </ul>
                </div>
              )}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={!profileButtonGuard.canSubmit || isUpdatingProfile}
              className="px-5 py-2.5 rounded bg-[#00a878] hover:bg-[#009268] disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-semibold transition-colors shadow-2xs cursor-pointer"
            >
              {isUpdatingProfile ? "Updating..." : "Update Profile"}
            </button>

            {profileButtonGuard.text && (
              <span
                role="status"
                className={`text-xs font-medium ${
                  profileButtonGuard.tone === "error"
                    ? "text-red-600"
                    : profileButtonGuard.tone === "warning"
                      ? "text-amber-600"
                      : "text-gray-500"
                }`}
              >
                {profileButtonGuard.text}
              </span>
            )}
          </div>
        </form>
      </div>

      {/* Change Password Card */}
      <div className="bg-white border border-gray-200/90 rounded-md p-5 sm:p-7 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
        <div className="pb-5 mb-6 border-b border-gray-100">
          <h2 className="text-lg sm:text-xl font-bold text-gray-800">
            Change Password
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
            Update Your Password
          </p>
        </div>

        {passwordStatus.message && (
          <div
            className={`mb-4 flex items-center gap-2 rounded border px-3.5 py-2.5 text-xs sm:text-sm ${
              passwordStatus.type === "success"
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : "border-red-200 bg-red-50 text-red-600"
            }`}
          >
            {passwordStatus.type === "success" && (
              <LuCheck className="w-4 h-4 shrink-0 text-[#00a878]" />
            )}
            <span>{passwordStatus.message}</span>
          </div>
        )}

        <form onSubmit={handlePasswordSubmit} noValidate>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {/* Old Password */}
            <div className="relative">
              <label htmlFor="oldPassword" className="sr-only">
                Old Password
              </label>
              <input
                id="oldPassword"
                name="oldPassword"
                type={showPasswords.old ? "text" : "password"}
                value={passwordForm.oldPassword}
                onChange={handlePasswordChange}
                placeholder="Old Password"
                className="w-full h-11 pl-3.5 pr-10 text-sm text-gray-800 placeholder:text-gray-400 bg-white border border-gray-200 rounded focus:outline-none focus:border-[#00a878] transition-colors"
              />
              <button
                type="button"
                onClick={() => togglePasswordVisibility("old")}
                aria-label={
                  showPasswords.old ? "Hide old password" : "Show old password"
                }
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-700 cursor-pointer"
              >
                {showPasswords.old ? (
                  <LuEyeOff className="w-4 h-4" />
                ) : (
                  <LuEye className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* New Password */}
            <div className="relative">
              <label htmlFor="newPassword" className="sr-only">
                New Password
              </label>
              <input
                id="newPassword"
                name="newPassword"
                type={showPasswords.new ? "text" : "password"}
                value={passwordForm.newPassword}
                onChange={handlePasswordChange}
                placeholder="New Password"
                className="w-full h-11 pl-3.5 pr-10 text-sm text-gray-800 placeholder:text-gray-400 bg-white border border-gray-200 rounded focus:outline-none focus:border-[#00a878] transition-colors"
              />
              <button
                type="button"
                onClick={() => togglePasswordVisibility("new")}
                aria-label={
                  showPasswords.new ? "Hide new password" : "Show new password"
                }
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-700 cursor-pointer"
              >
                {showPasswords.new ? (
                  <LuEyeOff className="w-4 h-4" />
                ) : (
                  <LuEye className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Confirm Password */}
            <div className="relative md:col-span-1">
              <label htmlFor="confirmPassword" className="sr-only">
                Confirm Password
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type={showPasswords.confirm ? "text" : "password"}
                value={passwordForm.confirmPassword}
                onChange={handlePasswordChange}
                placeholder="Confirm Password"
                className="w-full h-11 pl-3.5 pr-10 text-sm text-gray-800 placeholder:text-gray-400 bg-white border border-gray-200 rounded focus:outline-none focus:border-[#00a878] transition-colors"
              />
              <button
                type="button"
                onClick={() => togglePasswordVisibility("confirm")}
                aria-label={
                  showPasswords.confirm
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-700 cursor-pointer"
              >
                {showPasswords.confirm ? (
                  <LuEyeOff className="w-4 h-4" />
                ) : (
                  <LuEye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={!passwordValidation.canSubmit || isUpdatingPassword}
              className="px-5 py-2.5 rounded bg-[#00a878] hover:bg-[#009268] disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-semibold transition-colors shadow-2xs cursor-pointer"
            >
              {isUpdatingPassword ? "Updating..." : "Change Password"}
            </button>

            <button
              type="button"
              onClick={handleResetPasswordForm}
              disabled={!hasPasswordInputs}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded border border-gray-200 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              <LuRotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>

            {passwordValidation.errorText && (
              <span role="alert" className="text-xs font-medium text-red-600">
                {passwordValidation.errorText}
              </span>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}











