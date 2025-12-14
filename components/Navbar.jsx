'use client';

import Link from 'next/link';
import Image from 'next/image';
import '@/styles/Navbar.css';

function Navbar() {
    return (
        <div className="navbar">
            <Image src="/logo.jpg" alt="Logo" width={50} height={50} />
            <Link href="/company">Company</Link>
        </div>
    );
}

export default Navbar;
