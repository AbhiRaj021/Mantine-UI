import { StoryWrapper } from '../../StoryWrapper/StoryWrapper';
import attributes from './attributes.json';
import { NavbarSegmented } from './NavbarSegmented';

export default { title: 'NavbarSegmented' };

export function Usage() {
  return <StoryWrapper attributes={attributes} component={NavbarSegmented} />;
}
