import { StoryWrapper } from '../../StoryWrapper/StoryWrapper';
import attributes from './attributes.json';
import { SliderWhite } from './SliderWhite';

export default { title: 'SliderWhite' };

export function Usage() {
  return <StoryWrapper attributes={attributes} component={SliderWhite} />;
}
