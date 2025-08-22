import { StoryWrapper } from '../../StoryWrapper/StoryWrapper';
import attributes from './attributes.json';
import { ProgressCardColored } from './ProgressCardColored';

export default { title: 'ProgressCardColored' };

export function Usage() {
  return <StoryWrapper attributes={attributes} component={ProgressCardColored} />;
}
