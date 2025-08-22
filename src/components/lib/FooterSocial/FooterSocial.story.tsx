import { StoryWrapper } from '../../StoryWrapper/StoryWrapper';
import attributes from './attributes.json';
import { FooterSocial } from './FooterSocial';

export default { title: 'FooterSocial' };

export function Usage() {
  return <StoryWrapper attributes={attributes} component={FooterSocial} />;
}
