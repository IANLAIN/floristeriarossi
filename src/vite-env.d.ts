/// <reference types="vite/client" />
import 'react'

declare global {
  const __APP_VERSION__: string
  const __ASSET_HASHES__: Record<string, string>
  const __SHOP_MAPS_URL__: string
}

declare module 'react' {
  interface ImgHTMLAttributes<T> extends HTMLAttributes<T> {
    fetchpriority?: 'high' | 'low' | 'auto'
  }
  interface LinkHTMLAttributes<T> extends HTMLAttributes<T> {
    fetchpriority?: 'high' | 'low' | 'auto'
  }
}
