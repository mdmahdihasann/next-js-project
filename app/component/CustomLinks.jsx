"use client"
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

const CustomLinks = ({children, path, prefetch=true}) => {
    const pathname = usePathname();
    const active = pathname === path;
  return (
    <Link className={active ? "text-blue-500" : ""} prefetch={prefetch} href={path}>{children}</Link>
  )
}

export default CustomLinks