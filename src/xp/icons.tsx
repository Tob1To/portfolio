// Hand-drawn, Luna-era style icon set. One <svg> sprite is mounted once; <Icon/> references it.
import type { CSSProperties } from 'react'

export type IconName =
  | 'folder' | 'folder-open' | 'folder-pics' | 'folder-proj' | 'folder-case' | 'folder-docs'
  | 'computer' | 'recycle' | 'recycle-full' | 'drive' | 'floppy' | 'cd'
  | 'doc' | 'txt' | 'pdf' | 'htm' | 'resume' | 'image'
  | 'ie' | 'notepad' | 'paint' | 'cmd' | 'mine' | 'mail' | 'msn' | 'search' | 'run' | 'help'
  | 'control' | 'display' | 'sound' | 'power' | 'logoff' | 'clock' | 'flag' | 'me'
  | 'info' | 'warn' | 'error' | 'question'
  | 'back' | 'forward' | 'up' | 'go' | 'photo-viewer' | 'allprograms' | 'app'

export function IconSprite() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden focusable="false">
      <defs>
        <linearGradient id="g-yel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF5B8" />
          <stop offset=".5" stopColor="#F8D868" />
          <stop offset="1" stopColor="#E6B33A" />
        </linearGradient>
        <linearGradient id="g-yel-d" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F0D070" />
          <stop offset="1" stopColor="#C99B2B" />
        </linearGradient>
        <linearGradient id="g-blue" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7DB2F8" />
          <stop offset="1" stopColor="#1B5FD0" />
        </linearGradient>
        <linearGradient id="g-green" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8EE07A" />
          <stop offset="1" stopColor="#2E8F2E" />
        </linearGradient>
        <linearGradient id="g-red" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F78C6C" />
          <stop offset="1" stopColor="#C32A12" />
        </linearGradient>
        <linearGradient id="g-orange" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFD770" />
          <stop offset="1" stopColor="#E88A12" />
        </linearGradient>
        <linearGradient id="g-grey" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F6F8FA" />
          <stop offset="1" stopColor="#AEB9C6" />
        </linearGradient>
        <linearGradient id="g-beige" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F8F5E6" />
          <stop offset="1" stopColor="#CBC5A6" />
        </linearGradient>
        <linearGradient id="g-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3F8EEA" />
          <stop offset="1" stopColor="#C4E3FC" />
        </linearGradient>
        <linearGradient id="g-paper" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#E7ECF4" />
        </linearGradient>
        <radialGradient id="g-orb" cx=".35" cy=".3" r=".8">
          <stop offset="0" stopColor="#9CC8FF" />
          <stop offset=".6" stopColor="#2B6FDB" />
          <stop offset="1" stopColor="#0B3C9E" />
        </radialGradient>
      </defs>

      <symbol id="i-folder" viewBox="0 0 32 32">
        <path d="M2.5 7.2c0-.9.7-1.6 1.6-1.6h7.3l2.3 2.5h14.2c.9 0 1.6.7 1.6 1.6v14.6c0 .9-.7 1.6-1.6 1.6H4.1c-.9 0-1.6-.7-1.6-1.6z" fill="url(#g-yel-d)" stroke="#A67C1A" strokeWidth=".8" />
        <path d="M2.5 12.2h27v13.2c0 .9-.7 1.6-1.6 1.6H4.1c-.9 0-1.6-.7-1.6-1.6z" fill="url(#g-yel)" stroke="#B88A1F" strokeWidth=".8" />
        <path d="M3.6 13.4h24.8" stroke="#fff" strokeOpacity=".85" />
      </symbol>
      <symbol id="i-folder-open" viewBox="0 0 32 32">
        <path d="M2.5 6.8c0-.9.7-1.6 1.6-1.6h7l2.2 2.4h11.9c.9 0 1.6.7 1.6 1.6V13H2.5z" fill="url(#g-yel-d)" stroke="#A67C1A" strokeWidth=".8" />
        <path d="M7 12.6h24.3l-3.7 12.8c-.2.8-.9 1.3-1.7 1.3H3.6c-1 0-1.6-.9-1.3-1.8z" fill="url(#g-yel)" stroke="#B88A1F" strokeWidth=".8" />
      </symbol>
      <symbol id="i-folder-pics" viewBox="0 0 32 32">
        <path d="M2.5 7.2c0-.9.7-1.6 1.6-1.6h7.3l2.3 2.5h14.2c.9 0 1.6.7 1.6 1.6v14.6c0 .9-.7 1.6-1.6 1.6H4.1c-.9 0-1.6-.7-1.6-1.6z" fill="url(#g-yel-d)" stroke="#A67C1A" strokeWidth=".8" />
        <g transform="rotate(-7 16 12)">
          <rect x="8" y="3.5" width="16" height="13" fill="#fff" stroke="#8A97A8" strokeWidth=".7" />
          <rect x="9.3" y="4.8" width="13.4" height="9.4" fill="url(#g-sky)" />
          <path d="M9.3 14.2l4.2-4.2 3.2 2.7 2.2-1.7 3.8 3.2z" fill="#4CA83A" />
          <circle cx="19.8" cy="8" r="1.5" fill="#FFE066" />
        </g>
        <path d="M2.5 13.2h27v12.2c0 .9-.7 1.6-1.6 1.6H4.1c-.9 0-1.6-.7-1.6-1.6z" fill="url(#g-yel)" stroke="#B88A1F" strokeWidth=".8" />
        <path d="M3.6 14.4h24.8" stroke="#fff" strokeOpacity=".85" />
      </symbol>
      <symbol id="i-folder-proj" viewBox="0 0 32 32">
        <use href="#i-folder" />
        <circle cx="16" cy="20.2" r="4.6" fill="#fff" fillOpacity=".92" stroke="#7A8CA8" strokeWidth=".8" />
        <circle cx="16" cy="20.2" r="1.8" fill="#4A78C8" />
        <path d="M16 14.4v2M16 24v2M10.2 20.2h2M19.8 20.2h2M11.9 16.1l1.4 1.4M18.7 22.9l1.4 1.4M11.9 24.3l1.4-1.4M18.7 17.5l1.4-1.4" stroke="#7A8CA8" strokeWidth="1.4" />
      </symbol>
      <symbol id="i-folder-case" viewBox="0 0 32 32">
        <use href="#i-folder" />
        <rect x="9.5" y="15" width="13" height="9.5" rx="1" fill="#fff" fillOpacity=".92" stroke="#7A8CA8" strokeWidth=".8" />
        <rect x="11.5" y="19.5" width="2.2" height="3.5" fill="#2A73E0" />
        <rect x="15" y="17.5" width="2.2" height="5.5" fill="#3FA23F" />
        <rect x="18.5" y="18.5" width="2.2" height="4.5" fill="#E8553A" />
      </symbol>
      <symbol id="i-folder-docs" viewBox="0 0 32 32">
        <use href="#i-folder" />
        <path d="M11.5 14.5h8l3 3v8h-11z" fill="#fff" stroke="#7A8CA8" strokeWidth=".8" />
        <path d="M13.5 19h7M13.5 21.5h7" stroke="#9AA6B5" strokeWidth="1" />
      </symbol>
      <symbol id="i-computer" viewBox="0 0 32 32">
        <rect x="3" y="2.5" width="26" height="19" rx="2" fill="url(#g-beige)" stroke="#6F6B55" strokeWidth=".9" />
        <rect x="5.4" y="4.9" width="21.2" height="14.2" rx=".8" fill="url(#g-sky)" stroke="#44506A" strokeWidth=".6" />
        <path d="M5.4 16.4c4-3.5 8-3.8 12-1.8 3 1.5 6 1.3 9.2-.5v5H5.4z" fill="#4DA83C" />
        <path d="M12 21.5h8v3h-8z" fill="url(#g-beige)" stroke="#6F6B55" strokeWidth=".7" />
        <path d="M7 24.6h18l2.2 4.4H4.8z" fill="url(#g-beige)" stroke="#6F6B55" strokeWidth=".8" />
        <circle cx="25" cy="20.2" r=".75" fill="#3DBB3D" />
      </symbol>
      <symbol id="i-display" viewBox="0 0 32 32">
        <rect x="3" y="3" width="26" height="19" rx="2" fill="url(#g-beige)" stroke="#6F6B55" strokeWidth=".9" />
        <rect x="5.4" y="5.4" width="21.2" height="14.2" fill="url(#g-sky)" stroke="#44506A" strokeWidth=".6" />
        <path d="M5.4 16.9c4-3.5 8-3.8 12-1.8 3 1.5 6 1.3 9.2-.5v5H5.4z" fill="#4DA83C" />
        <path d="M12 22h8v3h-8zM8 25h16l1.5 3.5h-19z" fill="url(#g-beige)" stroke="#6F6B55" strokeWidth=".7" />
      </symbol>
      <symbol id="i-recycle" viewBox="0 0 32 32">
        <path d="M7.5 9.5h17l-1.7 17.4c-.1.8-.7 1.4-1.5 1.4H10.7c-.8 0-1.4-.6-1.5-1.4z" fill="url(#g-grey)" stroke="#6F7C8C" strokeWidth=".9" />
        <ellipse cx="16" cy="9.3" rx="9" ry="2.3" fill="#EEF2F6" stroke="#6F7C8C" strokeWidth=".9" />
        <ellipse cx="16" cy="9.5" rx="7" ry="1.4" fill="#8E9BAB" />
        <path d="M11.5 12.5l.8 13M16 12.8v14M20.5 12.5l-.8 13" stroke="#fff" strokeOpacity=".75" strokeWidth="1" />
        <path d="M16 14.6l3.4 5.8h-6.8z" fill="none" stroke="#2E9B2E" strokeWidth="1.9" strokeLinejoin="round" />
      </symbol>
      <symbol id="i-recycle-full" viewBox="0 0 32 32">
        <path d="M8 8.5l1.8-4.3 4.2 1.3 1.1-2.5 4.1 1.9 4.2.6-1 3.8z" fill="#fff" stroke="#8C98A8" strokeWidth=".7" />
        <path d="M11 6.5l4 .8M17 4.8l3 1.2" stroke="#9AA6B5" strokeWidth=".7" />
        <path d="M7.5 9.5h17l-1.7 17.4c-.1.8-.7 1.4-1.5 1.4H10.7c-.8 0-1.4-.6-1.5-1.4z" fill="url(#g-grey)" stroke="#6F7C8C" strokeWidth=".9" />
        <ellipse cx="16" cy="9.5" rx="9" ry="2.3" fill="#EEF2F6" stroke="#6F7C8C" strokeWidth=".9" />
        <path d="M11.5 12.5l.8 13M16 12.8v14M20.5 12.5l-.8 13" stroke="#fff" strokeOpacity=".75" strokeWidth="1" />
        <path d="M16 14.6l3.4 5.8h-6.8z" fill="none" stroke="#2E9B2E" strokeWidth="1.9" strokeLinejoin="round" />
      </symbol>
      <symbol id="i-drive" viewBox="0 0 32 32">
        <path d="M4 13l3-6h18l3 6z" fill="url(#g-paper)" stroke="#5E6B7B" strokeWidth=".8" />
        <rect x="3" y="13" width="26" height="12" rx="2" fill="url(#g-grey)" stroke="#5E6B7B" strokeWidth=".9" />
        <rect x="6" y="17" width="14" height="2.2" fill="#8E9BAB" />
        <circle cx="25" cy="19" r="1.5" fill="#37D13F" stroke="#1E7A24" strokeWidth=".5" />
      </symbol>
      <symbol id="i-floppy" viewBox="0 0 32 32">
        <path d="M4 3h21l4 4v22H4z" fill="url(#g-blue)" stroke="#0A3FA6" strokeWidth=".9" />
        <rect x="9" y="3" width="13" height="8" fill="#E6EAF0" stroke="#6F7C8C" strokeWidth=".6" />
        <rect x="17.5" y="4.5" width="3" height="5" fill="#5D6B7D" />
        <rect x="8" y="16" width="16" height="13" fill="#F4F6F8" stroke="#6F7C8C" strokeWidth=".6" />
        <path d="M10.5 20h11M10.5 23h11" stroke="#9AA6B5" strokeWidth="1" />
      </symbol>
      <symbol id="i-cd" viewBox="0 0 32 32">
        <circle cx="16" cy="16" r="13" fill="url(#g-grey)" stroke="#5E6B7B" strokeWidth=".9" />
        <circle cx="16" cy="16" r="10" fill="none" stroke="#fff" strokeOpacity=".6" />
        <path d="M16 3a13 13 0 0110.5 5.5L16 16z" fill="#F7B955" fillOpacity=".5" />
        <circle cx="16" cy="16" r="4" fill="#fff" stroke="#5E6B7B" strokeWidth=".8" />
        <circle cx="16" cy="16" r="1.4" fill="#5E6B7B" />
      </symbol>
      <symbol id="i-doc" viewBox="0 0 32 32">
        <path d="M7 2.5h13l6 6v21H7z" fill="url(#g-paper)" stroke="#7B8AA0" strokeWidth=".9" />
        <path d="M20 2.5v6h6" fill="#D5DCE8" stroke="#7B8AA0" strokeWidth=".9" />
      </symbol>
      <symbol id="i-txt" viewBox="0 0 32 32">
        <use href="#i-doc" />
        <path d="M10 13h12M10 16.5h12M10 20h12M10 23.5h8" stroke="#7F8FA6" strokeWidth="1.1" />
      </symbol>
      <symbol id="i-pdf" viewBox="0 0 32 32">
        <use href="#i-doc" />
        <rect x="9" y="15" width="15" height="8.5" rx="1" fill="#D4301F" />
        <text x="16.5" y="21.8" textAnchor="middle" fontSize="6.2" fontWeight="700" fill="#fff" fontFamily="Arial, Helvetica, sans-serif">PDF</text>
        <path d="M10 11h9" stroke="#C8D0DC" strokeWidth="1.2" />
      </symbol>
      <symbol id="i-htm" viewBox="0 0 32 32">
        <use href="#i-doc" />
        <circle cx="16.2" cy="19.5" r="6" fill="url(#g-orb)" stroke="#0B3C9E" strokeWidth=".6" />
        <path d="M10.4 18.3c3 1 8 1 11.600 0M10.400 21.200c3-.9 8-.9 11.600 0M16.200 13.600c-2 2-2 10 0 11.800M16.200 13.600c2 2 2 10 0 11.800" fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth=".7" />
      </symbol>
      <symbol id="i-resume" viewBox="0 0 32 32">
        <use href="#i-doc" />
        <rect x="7" y="2.5" width="19" height="2" fill="none" />
        <circle cx="13" cy="14" r="2.6" fill="#4A78C8" />
        <path d="M8.8 21c.3-3 2-4.2 4.200-4.200s3.900 1.200 4.200 4.200z" fill="#4A78C8" />
        <path d="M19 12.5h4.500M19 15.500h4.500M10 24.500h13M10 27h9" stroke="#7F8FA6" strokeWidth="1.1" />
      </symbol>
      <symbol id="i-image" viewBox="0 0 32 32">
        <rect x="3" y="5" width="26" height="22" rx="1.5" fill="#fff" stroke="#8795A8" strokeWidth=".9" />
        <rect x="5.2" y="7.2" width="21.6" height="17.6" fill="url(#g-sky)" />
        <path d="M5.2 24.8l7-8 4.500 4.200 3.300-3 6.800 6.800z" fill="#4CA83A" />
        <path d="M5.200 24.800l5-3.800 3 2.500-2.500 1.300z" fill="#2F7F25" />
        <circle cx="21.500" cy="11.800" r="2.300" fill="#FFE066" />
      </symbol>
      <symbol id="i-ie" viewBox="0 0 32 32">
        <ellipse cx="16" cy="16" rx="14" ry="5.2" transform="rotate(-28 16 16)" fill="none" stroke="#F2B21D" strokeWidth="2.2" />
        <circle cx="16" cy="16" r="9" fill="none" stroke="url(#g-orb)" strokeWidth="5.2" strokeDasharray="42 14" strokeDashoffset="-6" />
        <rect x="9" y="14.2" width="14.500" height="3.600" fill="#1E64D6" />
        <path d="M21 3.500c3 .5 7 2 8 3.500" fill="none" stroke="#F2B21D" strokeWidth="1.6" strokeLinecap="round" />
      </symbol>
      <symbol id="i-notepad" viewBox="0 0 32 32">
        <rect x="6" y="4.5" width="20" height="24" rx="1.500" fill="url(#g-blue)" stroke="#0A3FA6" strokeWidth=".9" />
        <rect x="8.500" y="8.500" width="15" height="18" fill="#fff" />
        <path d="M10.500 12h11M10.500 15h11M10.500 18h11M10.500 21h7" stroke="#8EA4C8" strokeWidth="1" />
        <g fill="#D4D8DF" stroke="#59606B" strokeWidth=".5">
          <rect x="9" y="2" width="1.800" height="5.500" rx=".9" />
          <rect x="13" y="2" width="1.800" height="5.500" rx=".9" />
          <rect x="17" y="2" width="1.800" height="5.500" rx=".9" />
          <rect x="21" y="2" width="1.800" height="5.500" rx=".9" />
        </g>
      </symbol>
      <symbol id="i-paint" viewBox="0 0 32 32">
        <path d="M16 4C8.200 4 3 9 3 15.500c0 6 5 11 11 11 2 0 3-1 3-3 0-1.500 1-2.500 2.500-2.500H22c4 0 7-2.500 7-6.500C29 8.500 23 4 16 4z" fill="url(#g-beige)" stroke="#7A7558" strokeWidth=".9" />
        <circle cx="10" cy="13" r="2.200" fill="#E8362A" />
        <circle cx="15.500" cy="9.500" r="2.200" fill="#F7C920" />
        <circle cx="21.500" cy="11" r="2.200" fill="#2EA83A" />
        <circle cx="9.500" cy="19.500" r="2.200" fill="#2A6FD6" />
        <path d="M26.500 3l3 3-9.500 9.500-3-3z" fill="#D9A441" stroke="#8A6420" strokeWidth=".6" />
        <path d="M17 12.500l3 3c-.8 2.500-3.500 3.500-6 3.200 0-2.600 1.200-5.200 3-6.200z" fill="#2A6FD6" />
      </symbol>
      <symbol id="i-cmd" viewBox="0 0 32 32">
        <rect x="2.500" y="4.500" width="27" height="23" rx="1.800" fill="#0B0E13" stroke="#6F7C8C" strokeWidth=".9" />
        <path d="M2.500 6.300c0-1 .8-1.800 1.800-1.800h23.400c1 0 1.800.8 1.800 1.800V9H2.500z" fill="url(#g-blue)" />
        <path d="M6.500 14l5 4-5 4" stroke="#E5E5E5" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14 23h9" stroke="#E5E5E5" strokeWidth="2" strokeLinecap="round" />
      </symbol>
      <symbol id="i-mine" viewBox="0 0 32 32">
        <rect x="2.500" y="2.500" width="27" height="27" fill="#C6C6C6" stroke="#7B7B7B" />
        <path d="M2.500 2.500h27M2.500 2.500v27" stroke="#fff" strokeWidth="2" />
        <circle cx="16" cy="16" r="6.500" fill="#111" />
        <path d="M16 6.500v19M6.500 16h19M9.300 9.300l13.400 13.400M22.700 9.300L9.300 22.700" stroke="#111" strokeWidth="2" strokeLinecap="round" />
        <circle cx="13.800" cy="13.800" r="1.800" fill="#fff" />
      </symbol>
      <symbol id="i-mail" viewBox="0 0 32 32">
        <rect x="2.500" y="7" width="27" height="18.500" rx="1.800" fill="url(#g-paper)" stroke="#5F78A6" strokeWidth=".9" />
        <path d="M3 8l13 10.500L29 8" fill="none" stroke="#5F78A6" strokeWidth="1.200" />
        <circle cx="24.500" cy="22.500" r="5" fill="url(#g-orb)" stroke="#fff" strokeWidth="1" />
        <path d="M22 22.500h5M25 20.200l2.300 2.300-2.300 2.300" stroke="#fff" strokeWidth="1.400" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </symbol>
      <symbol id="i-msn" viewBox="0 0 32 32">
        <circle cx="21.500" cy="10.500" r="4.600" fill="#2A73E0" stroke="#fff" strokeWidth="1" />
        <path d="M12.500 28c0-6.500 3.800-9.500 9-9.500s9 3 9 9.500z" fill="#2A73E0" stroke="#fff" strokeWidth="1" />
        <circle cx="10.500" cy="12" r="4.600" fill="#3FA23F" stroke="#fff" strokeWidth="1" />
        <path d="M1.500 29c0-6.500 3.800-9.500 9-9.500s9 3 9 9.500z" fill="#3FA23F" stroke="#fff" strokeWidth="1" />
      </symbol>
      <symbol id="i-search" viewBox="0 0 32 32">
        <path d="M19 19l9 9" stroke="#7A4E1C" strokeWidth="4.200" strokeLinecap="round" />
        <circle cx="13" cy="13" r="8.500" fill="#CFE6FB" fillOpacity=".85" stroke="#4B6FB0" strokeWidth="2.500" />
        <path d="M8.500 11.500a5.500 5.500 0 014.200-3.800" stroke="#fff" strokeWidth="1.600" fill="none" strokeLinecap="round" />
      </symbol>
      <symbol id="i-run" viewBox="0 0 32 32">
        <rect x="2.500" y="6" width="27" height="20" rx="1.800" fill="#fff" stroke="#4B6FB0" strokeWidth=".9" />
        <path d="M2.500 7.800C2.500 6.800 3.300 6 4.300 6h23.400c1 0 1.800.8 1.800 1.800V12H2.500z" fill="url(#g-blue)" />
        <path d="M8 19h11M15.500 14.800L21 19l-5.500 4.200" stroke="#2E8B2E" strokeWidth="2.200" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </symbol>
      <symbol id="i-help" viewBox="0 0 32 32">
        <circle cx="16" cy="16" r="13" fill="url(#g-orb)" stroke="#0B3C9E" strokeWidth="1" />
        <text x="16" y="22.500" textAnchor="middle" fontSize="19" fontWeight="700" fill="#fff" fontFamily="Trebuchet MS, Tahoma, sans-serif">?</text>
      </symbol>
      <symbol id="i-control" viewBox="0 0 32 32">
        <rect x="3" y="4" width="26" height="23" rx="1.800" fill="#F4F6F8" stroke="#6F7C8C" strokeWidth=".9" />
        <rect x="5.500" y="6.500" width="9" height="7.500" fill="url(#g-blue)" />
        <rect x="17" y="6.500" width="9" height="7.500" fill="url(#g-green)" />
        <rect x="5.500" y="16.500" width="9" height="7.500" fill="url(#g-orange)" />
        <rect x="17" y="16.500" width="9" height="7.500" fill="url(#g-red)" />
      </symbol>
      <symbol id="i-sound" viewBox="0 0 32 32">
        <path d="M4 12h6l8-6.500v21L10 20H4z" fill="url(#g-grey)" stroke="#5E6B7B" strokeWidth=".9" strokeLinejoin="round" />
        <path d="M21.500 11.500c2 2.500 2 6.500 0 9M25 8c3.500 4.500 3.500 11.500 0 16" fill="none" stroke="#2A6FD6" strokeWidth="1.800" strokeLinecap="round" />
      </symbol>
      <symbol id="i-power" viewBox="0 0 32 32">
        <rect x="3" y="3" width="26" height="26" rx="4.500" fill="url(#g-red)" stroke="#8E1A08" strokeWidth=".9" />
        <path d="M11 10.500a8.500 8.500 0 1010 0" fill="none" stroke="#fff" strokeWidth="2.800" strokeLinecap="round" />
        <path d="M16 7v9" stroke="#fff" strokeWidth="2.800" strokeLinecap="round" />
      </symbol>
      <symbol id="i-logoff" viewBox="0 0 32 32">
        <rect x="3" y="3" width="26" height="26" rx="4.500" fill="url(#g-orange)" stroke="#B8680C" strokeWidth=".9" />
        <circle cx="12" cy="16" r="4.600" fill="none" stroke="#fff" strokeWidth="2.800" />
        <path d="M16.500 16H26M23 16v4.500M26 16v3" stroke="#fff" strokeWidth="2.800" strokeLinecap="round" />
      </symbol>
      <symbol id="i-clock" viewBox="0 0 32 32">
        <circle cx="16" cy="16" r="13" fill="#fff" stroke="#4B6FB0" strokeWidth="2" />
        <path d="M16 7.500V16l5.500 3.500" stroke="#1A2A55" strokeWidth="2" fill="none" strokeLinecap="round" />
      </symbol>
      <symbol id="i-flag" viewBox="0 0 28 28">
        <path d="M2.500 6.500c3.500-2.200 6.700-2.200 10.200-.4l-1.700 8.300c-3.400-1.800-6.500-1.800-9.800.4z" fill="#F25022" />
        <path d="M14.200 6.300c3.400 1.800 6.800 1.700 10.400-.6l-1.700 8.300c-3.600 2.300-7 2.400-10.400.6z" fill="#7FBA00" />
        <path d="M1.300 16.600c3.300-2.200 6.400-2.200 9.800-.4l-1.700 8.200c-3.400-1.800-6.500-1.800-9.800.4z" fill="#00A4EF" />
        <path d="M12.800 16.400c3.400 1.800 6.800 1.700 10.400-.6l-1.700 8.200c-3.600 2.300-7 2.400-10.400.6z" fill="#FFB900" />
      </symbol>
      <symbol id="i-info" viewBox="0 0 32 32">
        <circle cx="16" cy="16" r="13.500" fill="url(#g-orb)" stroke="#fff" strokeWidth="1.500" />
        <circle cx="16" cy="9.500" r="2.200" fill="#fff" />
        <path d="M13.500 13.500h4v10h-4z" fill="#fff" />
        <path d="M12.500 23.500h7" stroke="#fff" strokeWidth="2.200" />
      </symbol>
      <symbol id="i-warn" viewBox="0 0 32 32">
        <path d="M16 3L30 28H2z" fill="#FFD400" stroke="#8A6C00" strokeWidth="1.300" strokeLinejoin="round" />
        <path d="M16 11v9" stroke="#222" strokeWidth="3" strokeLinecap="round" />
        <circle cx="16" cy="24" r="1.700" fill="#222" />
      </symbol>
      <symbol id="i-error" viewBox="0 0 32 32">
        <circle cx="16" cy="16" r="13.500" fill="url(#g-red)" stroke="#fff" strokeWidth="1.500" />
        <path d="M10.500 10.500l11 11M21.500 10.500l-11 11" stroke="#fff" strokeWidth="3.600" strokeLinecap="round" />
      </symbol>
      <symbol id="i-question" viewBox="0 0 32 32">
        <path d="M16 3C8.800 3 3 8 3 14c0 3.300 1.700 6.200 4.500 8.200L6 29l6.500-4c1.100.2 2.300.3 3.500.3 7.200 0 13-5 13-11.300S23.200 3 16 3z" fill="url(#g-orb)" stroke="#fff" strokeWidth="1.300" />
        <text x="16" y="20.500" textAnchor="middle" fontSize="15" fontWeight="700" fill="#fff" fontFamily="Trebuchet MS, Tahoma, sans-serif">?</text>
      </symbol>
      <symbol id="i-back" viewBox="0 0 32 32">
        <circle cx="16" cy="16" r="13" fill="url(#g-green)" stroke="#1D6B1D" strokeWidth="1.200" />
        <path d="M23 16H9.500M15.500 9.500L9 16l6.500 6.500" stroke="#fff" strokeWidth="3.600" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </symbol>
      <symbol id="i-forward" viewBox="0 0 32 32">
        <circle cx="16" cy="16" r="13" fill="url(#g-green)" stroke="#1D6B1D" strokeWidth="1.200" />
        <path d="M9 16h13.500M16.500 9.500L23 16l-6.500 6.500" stroke="#fff" strokeWidth="3.600" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </symbol>
      <symbol id="i-up" viewBox="0 0 32 32">
        <path d="M2.500 9.200c0-.9.7-1.600 1.600-1.600h7l2.200 2.400h14.500c.9 0 1.600.7 1.600 1.600v13c0 .9-.7 1.600-1.600 1.600H4.100c-.9 0-1.600-.7-1.600-1.600z" fill="url(#g-yel)" stroke="#B88A1F" strokeWidth=".8" />
        <circle cx="16" cy="19" r="7.500" fill="url(#g-green)" stroke="#1D6B1D" strokeWidth="1" />
        <path d="M16 24v-9M12 18.500l4-4 4 4" stroke="#fff" strokeWidth="2.600" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </symbol>
      <symbol id="i-go" viewBox="0 0 32 32">
        <rect x="3" y="3" width="26" height="26" rx="4" fill="url(#g-green)" stroke="#1D6B1D" strokeWidth="1.200" />
        <path d="M9 16h13M17 10l6 6-6 6" stroke="#fff" strokeWidth="3.400" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </symbol>
      <symbol id="i-photo-viewer" viewBox="0 0 32 32">
        <rect x="2.500" y="5" width="27" height="20" rx="1.500" fill="#fff" stroke="#8795A8" strokeWidth=".9" />
        <rect x="4.500" y="7" width="23" height="16" fill="url(#g-sky)" />
        <path d="M4.500 23l7-7.500 4.500 4 3.500-3 8 6.500z" fill="#4CA83A" />
        <circle cx="22" cy="11.500" r="2.200" fill="#FFE066" />
        <rect x="9" y="26" width="14" height="2.500" rx="1" fill="#7A8AA3" />
      </symbol>
      <symbol id="i-allprograms" viewBox="0 0 16 16">
        <circle cx="8" cy="8" r="7" fill="url(#g-green)" stroke="#1D6B1D" strokeWidth=".8" />
        <path d="M6.200 4.500L10.500 8l-4.300 3.500z" fill="#fff" />
      </symbol>
      <symbol id="i-app" viewBox="0 0 32 32">
        <rect x="3" y="5" width="26" height="22" rx="2" fill="#fff" stroke="#4B6FB0" strokeWidth=".9" />
        <path d="M3 7c0-1.100.9-2 2-2h22c1.100 0 2 .9 2 2v4H3z" fill="url(#g-blue)" />
      </symbol>
      <symbol id="i-lnk" viewBox="0 0 12 12">
        <rect x=".5" y=".5" width="11" height="11" rx="1.200" fill="#fff" stroke="#3E65A8" />
        <path d="M3 9L8.500 3.500M5 3h4v4" stroke="#2A56B8" strokeWidth="1.600" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </symbol>
    </svg>
  )
}

export function Icon({
  name,
  size = 32,
  shortcut = false,
  src,
  className = '',
  style,
}: {
  name: IconName
  size?: number
  shortcut?: boolean
  src?: string // special "me" icon: render a framed photo
  className?: string
  style?: CSSProperties
}) {
  if (name === 'me') {
    return (
      <span className={`xp-ico xp-ico-me ${className}`} style={{ width: size, height: size, ...style }}>
        <img src={src ?? '/img/about/soham.jpg'} alt="" draggable={false} />
      </span>
    )
  }
  return (
    <span className={`xp-ico ${className}`} style={{ width: size, height: size, ...style }}>
      <svg viewBox={name === 'flag' ? '0 0 28 28' : name === 'allprograms' ? '0 0 16 16' : '0 0 32 32'} width={size} height={size} aria-hidden>
        <use href={`#i-${name}`} />
      </svg>
      {shortcut && (
        <svg className="xp-ico-lnk" viewBox="0 0 12 12" width={Math.max(8, size * 0.36)} height={Math.max(8, size * 0.36)} aria-hidden>
          <use href="#i-lnk" />
        </svg>
      )}
    </span>
  )
}
