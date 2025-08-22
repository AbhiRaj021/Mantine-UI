import { StoryWrapper } from '../../StoryWrapper/StoryWrapper';
import attributes from './attributes.json';
import { StatsCard } from './StatsCard';

export default { title: 'StatsCard' };

export function Usage() {
  return <StoryWrapper attributes={attributes} component={StatsCard} />;
}
