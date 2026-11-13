interface FigureProps {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  /** Origem da imagem, exibida após a legenda. */
  credit?: string;
}

/** Imagem com legenda para guias e verbetes. Recebe arquivos já otimizados. */
export function Figure({ src, width, height, alt, caption, credit }: FigureProps) {
  return (
    <figure className="my-6">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        width={width}
        height={height}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="h-auto w-full rounded-sm border border-border"
      />
      <figcaption className="mt-2 text-sm text-muted-foreground">
        {caption}
        {credit && <span className="block text-xs">Imagem: {credit}</span>}
      </figcaption>
    </figure>
  );
}
