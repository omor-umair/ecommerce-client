// 'use client'
// import { useState } from 'react'
// import { Provider } from 'react-redux'
// import { makeStore } from '@/app/store/store'

// export default function StoreProvider({ children }) {
//   // Create the store instance the first time this renders
//   const [store] = useState(makeStore)

//   return <Provider store={store}>{children}</Provider>
// }

'use client';

import React, { useState } from 'react';
import { Provider } from 'react-redux';
import { makeStore } from '@/app/store/store';

export default function StoreProvider({ children }) {
  const [store] = useState(() => makeStore());

  return <Provider store={store}>{children}</Provider>;
}