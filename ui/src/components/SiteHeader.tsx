import NavBar from './NavBar'
import NavLinks from './SiteHeader/NavLinks'

const SiteHeader = () => {
  return (
    <nav className="navbar shadow-base-300/20 shadow-sm">
      <div className="w-full xl:flex xl:flex-nowrap xl:items-center xl:gap-2">
        <NavBar />
        <div
          id="default-navbar-collapse"
          className="collapse hidden grow basis-full overflow-hidden transition-[height] duration-300 xl:block xl:w-auto xl:flex-1 xl:overflow-visible"
        >
          <NavLinks />
        </div>
      </div>
    </nav>
  )
}

export default SiteHeader
