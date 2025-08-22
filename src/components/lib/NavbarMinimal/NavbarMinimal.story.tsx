import { StoryWrapper } from '../../StoryWrapper/StoryWrapper';
import attributes from './attributes.json';
import { NavbarMinimal } from './NavbarMinimal';

export default { title: 'NavbarMinimal' };

export function Usage() {
  return <StoryWrapper attributes={attributes} component={NavbarMinimal} />;
}
