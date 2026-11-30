export default function HeroVideo() {
  return (
    <>
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="/images/hero-media.avif"
        className="block size-full object-cover lg:hidden"
      >
        <source src="/images/hero/hero-video-mobile.mp4" type="video/mp4" />
      </video>
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="/images/hero-media.avif"
        className="hidden size-full object-cover lg:block"
      >
        <source src="/images/hero/hero-video-desktop.mp4" type="video/mp4" />
      </video>
    </>
  );
}
