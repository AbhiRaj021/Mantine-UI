import { StoryWrapper } from '../../StoryWrapper/StoryWrapper';
import attributes from './attributes.json';
import { HeroText } from './HeroText';

export default { title: 'HeroText' };

export function Usage() {
  return <StoryWrapper attributes={attributes} component={HeroText} />;
}
