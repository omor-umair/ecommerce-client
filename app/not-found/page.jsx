import React from 'react'

const NotFound = () => {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 p-6 text-center">
      <h2 className="text-2xl font-semibold">Page Not Found</h2>
      <p className="text-sm text-gray-600">
        The page you are looking for does not exist.
      </p>
      <Link
        href="/"
        className="px-4 py-2 rounded bg-black text-white text-sm"
      >
        Go Home
      </Link>
    </div>
  )
}

export default NotFound