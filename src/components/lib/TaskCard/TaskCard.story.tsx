import { StoryWrapper } from '../../StoryWrapper/StoryWrapper';
import attributes from './attributes.json';
import { TaskCard } from './TaskCard';

export default { title: 'TaskCard' };

export function Usage() {
  return <StoryWrapper attributes={attributes} component={TaskCard} />;
}
