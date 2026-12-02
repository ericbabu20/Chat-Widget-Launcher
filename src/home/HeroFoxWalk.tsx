const FOX_SPRITE = "/assets/home/hero-fox-walk-sprite.webp";

/**
 * The Santa fox walking along the bottom of the hero, from the left edge to the bottom-right corner, once.
 * Then it stands still. The picture is a strip of 8 frames (384 x 448 each); the styles in index.css (".fox-walk")
 * flip through the frames and slide the fox across. It is decoration only, so screen readers skip it.
 * For visitors who ask their device to reduce motion, the fox just stands in the corner.
 */
export function HeroFoxWalk() {
  return (
    <div aria-hidden="true" className="fox-walk">
      <div className="fox-walk__body">
        <img alt="" className="fox-walk__sprite" decoding="async" height={448} src={FOX_SPRITE} width={3072} />
      </div>
    </div>
  );
}
