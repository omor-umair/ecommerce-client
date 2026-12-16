"use client";

import React from "react";
import AccountSidebar from "@/app/components/AccountSidebar";

export default function MyAccountLayout({ children }) {
  return (
    <section className="min-h-[calc(100vh-140px)] bg-[#f7f9f8] py-7 sm:py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row gap-6 items-start">
        {/* ✅ কোনো প্রপ্স পাঠানো হলো না, সাইডবার নিজেই ডিফল্ট ডাটা দেখাবে */}
        <AccountSidebar />

        <div className="flex-1 w-full min-w-0">{children}</div>
      </div>
    </section>
  );
}




// "use client";

// import React, { useState } from "react";
// import AccountSidebar from "@/app/components/AccountSidebar";

// export default function MyAccountLayout({ children }) {
//   // ✅ ডামি ডাটা এখানে রাখা হলো (ভবিষ্যতে ডেটাবেস থেকে আসবে)
//   const [userInfo, setUserInfo] = useState({
//     name: "Shara Wilson",
//     email: "sharawilson@gmail.com",
//     avatar: "https://i.pravatar.cc/150?u=shara",
//   });

//   // ✅ ছবি আপলোড হলে layout-এর স্টেট আপডেট হবে
//   const handleAvatarChange = (previewUrl) => {
//     setUserInfo((prev) => ({ ...prev, avatar: previewUrl }));
//   };

//   return (
//     <section className="min-h-[calc(100vh-140px)] bg-[#f7f9f8] py-7 sm:py-10 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row gap-6 items-start">
//         {/* ✅ এখানে user এবং onAvatarChange প্রপ্স পাঠানো হলো */}
//         <AccountSidebar
//           user={userInfo}
//           onAvatarChange={handleAvatarChange}
//         />

//         <div className="flex-1 w-full min-w-0">{children}</div>
//       </div>
//     </section>
//   );
// }