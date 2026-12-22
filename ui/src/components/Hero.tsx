const Hero = () => {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      {/***Hero ***/}
      <div className="hero__content">
        <span className="hero__eyebrow">Fredericton, New Brunswick</span>
      </div>
      <h1 id="hero-heading">Support starts here.</h1>

      {/* Hero description */}
      <p className="hero__description">
        Find local services, community resources and support in Fredericton.
        Everyone deserves access to the help they need.
      </p>

      <div className="hero__actions">
        <a className="hero__button" href="#services">
          Find support
        </a>

        <a className="hero__link" href="#about">
          Learn about us
        </a>
      </div>
    </section>
  );
};

export default Hero;
