import { Link, NavLink } from 'react-router'
import Logo from '../assets/logo.jpg'

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/results', label: 'Results' },
  { to: '/tables', label: 'Tables' },
  { to: '/archive', label: 'Archive' },
  { to: '/about', label: 'About' },
]

const NavBar = () => (
  <nav aria-label="Main" className="flex flex-wrap items-center gap-x-7 py-3.5">
    <Link to="/" className="mr-auto flex items-center gap-3 font-display text-xl leading-tight max-md:basis-full">
      <img src={Logo} alt="" width={48} height={48} className="rounded-md" />
      Bodmin Darts League
    </Link>

    <ul className="flex gap-x-4 sm:gap-x-7">
      {LINKS.map(({ to, label }) => (
        <li key={to}>
          <NavLink
            to={to}
            className="inline-flex min-h-11 items-center underline-offset-6 hover:underline aria-[current=page]:font-semibold aria-[current=page]:underline aria-[current=page]:decoration-2"
          >
            {label}
          </NavLink>
        </li>
      ))}
    </ul>
  </nav>
)

export default NavBar
