import type React from "react"
import type { Metadata, Viewport } from "next"
import "@fontsource-variable/bricolage-grotesque/opsz.css"
import "@fontsource/jetbrains-mono/400.css"
import "@fontsource/jetbrains-mono/500.css"
import "@fontsource/jetbrains-mono/700.css"
import "lenis/dist/lenis.css"
import "./globals.css"

export const metadata: Metadata = {
  title: "Wealth Hajoh — full-stack developer in Lagos",
  description:
    "Backend-heavy full-stack developer in Lagos. APIs, servers in C and Rust, Android and Windows apps you can install, websites that move, and Ometer, a programming language you can run on this page.",
}

export const viewport: Viewport = {
  themeColor: "#ffc72c",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/Jokerman.otf" as="font" type="font/otf" crossOrigin="anonymous" />
        {/* Marks the page for motion before first paint, so the hero can start hidden behind the preloader.
            If the motion script never arrives, the mark is removed after a few seconds and everything shows. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var d=document.documentElement,s=null;try{s=localStorage.getItem('wh-motion')}catch(e){}if(s==='calm'){d.classList.add('calm');window.__calm=true;return}d.classList.add('m');setTimeout(function(){if(!window.__motionOk){d.classList.remove('m');var p=document.querySelector('.pre');if(p)p.style.display='none'}},6000)})()",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
