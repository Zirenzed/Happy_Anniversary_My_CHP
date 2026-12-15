import { SceneFrame, Heading, Body } from '../components/SceneFrame.jsx';
import { scenes } from '../data/content.js';
import { img } from '../data/images.js';

export default function Scene02Beginning() {
  const s = scenes.beginning;
  return (
    <SceneFrame bg={img('beginning')}>
      <Heading kicker={s.kicker} title={s.title} subtitle={s.date} />
      <Body lines={s.body} />
    </SceneFrame>
  );
}
