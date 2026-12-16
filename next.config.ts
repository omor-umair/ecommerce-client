import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.pravatar.cc",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },

  // ✅ Prisma-কে external করুন (Turbopack যেন বান্ডল না করে)
  serverExternalPackages: ["@prisma/client", "prisma"],

  // ✅ Turbopack কনফিগারেশন টপ-লেভেলে (experimental-এর ভেতরে নয়)
  turbopack: {
    root: __dirname, // ✅ প্রজেক্টের রুট (আগে "../../" ছিল, সেটা ভুল ছিল)
    resolveAlias: {
      ".prisma/client/default": "./node_modules/.prisma/client/default.js",
    },
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  // ✅ বৈধ experimental অপশনগুলোই রাখা হলো
  experimental: {
    agentFeedback: true,
  },

  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;




















// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//    images: {
//     remotePatterns: [
//       {
//         protocol: "https",
//         hostname: "i.pravatar.cc",
//         pathname: "/**",
//       },
//       {
//         protocol: "https",
//         hostname: "images.unsplash.com",
//       },
//     ],
//   },
//   /* config options here */
//   experimental: {
//     agentFeedback: true,
//   },
//   cacheComponents: true,
//   partialPrefetching: true,
//   turbopack: {
//     rules: {
//       "*.css": {
//         loaders: ["@tailwindcss/turbopack"],
//         as: "*.css",
//       },
//     },
//   },
// };

// export default nextConfig;




// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   // ✅ ইমেজ ডোমেইন কনফিগারেশন
//  images: {
//     remotePatterns: [
//       {
//         protocol: "https",
//         hostname: "i.pravatar.cc",
//         pathname: "/**",
//       },
//       {
//         protocol: "https",
//         hostname: "images.unsplash.com",
//       },
//     ],
//   },
 
//   // ✅ অপ্রয়োজনীয় এক্সপেরিমেন্টাল অপশনগুলো সরিয়ে ফেলা হলো
//   // experimental: {
//   //   agentFeedback: true,
//   // },
//   // cacheComponents: true,
//   // partialPrefetching: true,
  
//   turbopack: {
//     rules: {
//       "*.css": {
//         loaders: ["@tailwindcss/turbopack"],
//         as: "*.css",
//       },
//     },
//   },
// };

// export default nextConfig;