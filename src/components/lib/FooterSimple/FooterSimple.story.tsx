import { StoryWrapper } from '../../StoryWrapper/StoryWrapper';
import attributes from './attributes.json';
import { FooterSimple } from './FooterSimple';

export default { title: 'FooterSimple' };

export function Usage() {
  return <StoryWrapper attributes={attributes} component={FooterSimple} />;
}
