import { StoryWrapper } from '../../StoryWrapper/StoryWrapper';
import attributes from './attributes.json';
import { FeaturesTitle } from './FeaturesTitle';

export default { title: 'FeaturesTitle' };

export function Usage() {
  return <StoryWrapper attributes={attributes} component={FeaturesTitle} />;
}
