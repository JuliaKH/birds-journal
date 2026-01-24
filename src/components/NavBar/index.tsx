import Link from 'next/link'

export const NavBar = () => {
  return (
    <nav>
      <ul>
        <li>
          <Link prefetch={false} href='/catalog'>Catalog</Link>
        </li>
      </ul>
    </nav>
  )
}

