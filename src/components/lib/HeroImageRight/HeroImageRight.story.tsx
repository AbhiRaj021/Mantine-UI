import { StoryWrapper } from '../../StoryWrapper/StoryWrapper';
import attributes from './attributes.json';
import { HeroImageRight } from './HeroImageRight';

export default { title: 'HeroImageRight' };

export function Usage() {
  return <StoryWrapper attributes={attributes} component={HeroImageRight} />;
}
