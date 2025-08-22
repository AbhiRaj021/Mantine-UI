import { StoryWrapper } from '../../StoryWrapper/StoryWrapper';
import attributes from './attributes.json';
import { InputValidation } from './InputValidation';

export default { title: 'InputValidation' };

export function Usage() {
  return <StoryWrapper attributes={attributes} component={InputValidation} />;
}
