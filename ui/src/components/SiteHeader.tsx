const SiteHeader = () => {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="site-header__brand" href="/">
          Fredericton Anti-Poverty
        </a>

        <nav className="site-nav" aria-label="Main navigation">
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="site-header__action" href="#get-help">
          Get Help
        </a>
      </div>
    </header>
  );
};

export default SiteHeader;
