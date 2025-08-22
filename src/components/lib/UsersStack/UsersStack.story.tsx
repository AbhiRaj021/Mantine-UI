import { StoryWrapper } from '../../StoryWrapper/StoryWrapper';
import attributes from './attributes.json';
import { UsersStack } from './UsersStack';

export default { title: 'UsersStack' };

export function Usage() {
  return <StoryWrapper attributes={attributes} component={UsersStack} />;
}
