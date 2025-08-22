import { StoryWrapper } from '../../StoryWrapper/StoryWrapper';
import attributes from './attributes.json';
import { ContainedInputs } from './ContainedInputs';

export default { title: 'ContainedInputs' };

export function Usage() {
  return <StoryWrapper attributes={attributes} component={ContainedInputs} />;
}
