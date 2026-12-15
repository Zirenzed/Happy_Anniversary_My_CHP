import { SceneFrame, Heading, Body } from '../components/SceneFrame.jsx';
import Stars from '../components/Stars.jsx';
import { scenes } from '../data/content.js';
import { img } from '../data/images.js';

export default function Scene06Future() {
  const s = scenes.future;
  return (
    <SceneFrame bg={img('future')} className="future">
      <Stars />
      <div className="warm-glow" aria-hidden="true" />
      <Heading kicker={s.kicker} title={s.title} subtitle={s.subtitle} />
      <Body lines={s.body} />
    </SceneFrame>
  );
}
