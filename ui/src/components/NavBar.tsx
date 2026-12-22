const NavBar = () => {
  return (
    <>
      <div className="navbar-start items-center justify-between max-xl:w-full">
        <a
          className="link cursor-pointer text-base-content link-neutral text-xl font-bold whitespace-nowrap no-underline"
          href="#"
        >
          Fredericton Anti-Poverty Org
        </a>
        <div className="xl:hidden">
          <button
            type="button"
            className="collapse-toggle btn btn-outline btn-secondary btn-sm btn-square"
            data-collapse="#default-navbar-collapse"
            aria-controls="default-navbar-collapse"
            aria-label="Toggle navigation"
          >
            <span className="icon-[tabler--menu-2] collapse-open:hidden size-4"></span>
            <span className="icon-[tabler--x] collapse-open:block hidden size-4"></span>
          </button>
        </div>
      </div>
    </>
  )
}

export default NavBar
