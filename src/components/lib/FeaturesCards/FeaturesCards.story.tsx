import { StoryWrapper } from '../../StoryWrapper/StoryWrapper';
import attributes from './attributes.json';
import { FeaturesCards } from './FeaturesCards';

export default { title: 'FeaturesCards' };

export function Usage() {
  return <StoryWrapper attributes={attributes} component={FeaturesCards} />;
}
