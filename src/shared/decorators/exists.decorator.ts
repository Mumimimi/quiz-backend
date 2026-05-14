import { Validate } from 'class-validator';
import { ExistsConstraintOptions, ExistsValidator } from '../validators/exists.validator';

export function Exists(options: ExistsConstraintOptions): PropertyDecorator {
  return Validate(ExistsValidator, [options]);
}
