import { StoryWrapper } from '../../StoryWrapper/StoryWrapper';
import attributes from './attributes.json';
import { ImageCheckboxes } from './ImageCheckboxes';

export default { title: 'ImageCheckboxes' };

export function Usage() {
  return <StoryWrapper attributes={attributes} component={ImageCheckboxes} />;
}
