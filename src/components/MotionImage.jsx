export default function MotionImage({ name, alt, className }) {
  return (
    <picture>
      <source media="(prefers-reduced-motion: reduce)" srcSet={`./images/brand/${name}-still.png`} />
      <img src={`./images/brand/${name}.gif`} alt={alt} className={className} />
    </picture>
  );
}
