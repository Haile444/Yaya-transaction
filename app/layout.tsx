import './globals.css'
import type { Metadata } from 'next'


export const metadata: Metadata = {
title: 'YaYa Transactions Dashboard',
description: 'Transactions list with pagination & search',
}


export default function RootLayout({ children }: { children: React.ReactNode }) {
return (
<html lang="en">
<body className="min-h-screen">
<div className="mx-auto max-w-6xl p-4">{children}</div>
</body>
</html>
)
}