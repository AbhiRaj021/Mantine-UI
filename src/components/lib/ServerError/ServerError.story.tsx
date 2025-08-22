import { StoryWrapper } from '../../StoryWrapper/StoryWrapper';
import attributes from './attributes.json';
import { ServerError } from './ServerError';

export default { title: 'ServerError' };

export function Usage() {
  return <StoryWrapper attributes={attributes} component={ServerError} />;
}
