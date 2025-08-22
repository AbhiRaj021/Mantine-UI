import { StoryWrapper } from '../../StoryWrapper/StoryWrapper';
import attributes from './attributes.json';
import { CardGradient } from './CardGradient';

export default { title: 'CardGradient' };

export function Usage() {
  return <StoryWrapper attributes={attributes} component={CardGradient} />;
}
