import { StoryWrapper } from '../../StoryWrapper/StoryWrapper';
import attributes from './attributes.json';
import { SplitButton } from './SplitButton';

export default { title: 'SplitButton' };

export function Usage() {
  return <StoryWrapper attributes={attributes} component={SplitButton} />;
}
