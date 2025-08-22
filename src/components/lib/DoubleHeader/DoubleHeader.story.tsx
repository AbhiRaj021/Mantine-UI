import { StoryWrapper } from '../../StoryWrapper/StoryWrapper';
import attributes from './attributes.json';
import { DoubleHeader } from './DoubleHeader';

export default { title: 'DoubleHeader' };

export function Usage() {
  return <StoryWrapper attributes={attributes} component={DoubleHeader} />;
}
