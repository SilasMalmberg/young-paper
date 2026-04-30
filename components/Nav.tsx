import Link from 'next/link';
const links = ['dashboard','save','sessions','search','settings'];
export default function Nav() { return <nav className='flex gap-4 text-sm text-zinc-300'>{links.map(l=><Link key={l} href={`/${l}`} className='hover:text-white capitalize'>{l}</Link>)}</nav>; }
