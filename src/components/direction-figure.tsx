import Image from "next/image";

export function DirectionFigure() {
  return <figure className="direction-figure" aria-label="Antes de acelerar, escolha para onde: pausar, escolher uma direção e avançar com foco.">
    <p className="direction-kicker">A DIREÇÃO VEM PRIMEIRO.</p>
    <Image
      className="direction-map"
      src="/brand/direcao-antes-da-velocidade.svg"
      alt=""
      width={520}
      height={220}
    />
    <figcaption className="direction-steps">
      <span><strong>Pausar.</strong><small>Entender o momento</small></span>
      <span><strong>Escolher.</strong><small>Definir a direção</small></span>
      <span><strong>Avançar.</strong><small>Agir com foco</small></span>
    </figcaption>
  </figure>;
}
