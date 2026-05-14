import { Injectable } from '@nestjs/common';
import { ModuleRef } from '@nestjs/core';
import { ValidatorConstraint, ValidatorConstraintInterface, ValidationArguments } from 'class-validator';
import { BasicService } from '../services/basic.service';

export type ExistsConstraintOptions = {
  service: new (...args: any[]) => BasicService<any>;
};

@Injectable()
@ValidatorConstraint({ async: true })
export class ExistsValidator implements ValidatorConstraintInterface {
  constructor(private readonly moduleRef: ModuleRef) {}

  async validate(id: number, args: ValidationArguments): Promise<boolean> {
    const [{ service }] = args.constraints as [ExistsConstraintOptions];
    const svc = this.moduleRef.get<BasicService<any>>(service, { strict: false });
    const entity = await svc.findOneById(id).catch(() => null);
    return !!entity;
  }

  defaultMessage(args: ValidationArguments): string {
    const [{ service }] = args.constraints as [ExistsConstraintOptions];
    return `${service.name.replace('Service', '')} with id $value does not exist`;
  }
}
