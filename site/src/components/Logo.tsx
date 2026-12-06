export function Logo({ large = false, transparent = false }: { large?: boolean; transparent?: boolean }) {
  const size = large ? 'h-[86px] w-[132px] lg:h-[104px] lg:w-[160px]' : 'h-[66px] w-[100px] lg:h-[80px] lg:w-[124px]';
  const asset = transparent
    ? { path: 'images/logo/logo1-transparente.png', width: 360, height: 253, style: 'mx-auto w-[82%]' }
    : { path: 'images/logo/brand.jpg', width: 384, height: 384, style: 'w-full scale-110' };

  return (
    <span className={`flex items-center overflow-hidden rounded-sm ${size}`}>
      <img
        src={import.meta.env.BASE_URL + asset.path}
        alt="A.F diamond"
        width={asset.width}
        height={asset.height}
        className={asset.style}
        decoding="async"
      />
    </span>
  );
}
