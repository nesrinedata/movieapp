

const HeroVideo = () => {
  return (
    <section className="hero-video" style={{ position: 'relative', overflow: 'hidden', height: '500px' }}>
      <iframe
        src="https://www.youtube.com/embed/WiUYFIJoXFY?autoplay=1&loop=1&mute=1&playlist=WiUYFIJoXFY"
        title="Hero Video"
        frameBorder="0"
        allow="autoplay; encrypted-media"
        allowFullScreen
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none' // pour que la vidéo soit non interactive (facultatif)
        }}
      ></iframe>
      <div
        className="overlay"
        style={{
          position: 'relative',
          zIndex: 1,
          color: 'white',
          textAlign: 'center',
          paddingTop: '200px',
          backgroundColor: 'rgba(0, 0, 0, 0.3)'
        }}
      >
        <h1>Découvrez les meilleurs films</h1>
        <p>Regardez des bandes annonces exclusives ici</p>
      </div>
    </section>
  );
};


export default HeroVideo;
