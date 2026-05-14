import { Global, Module } from '@nestjs/common';
import { TransactionService } from './services/transaction.service';
import { ExistsValidator } from './validators/exists.validator';
import { AuthGuard } from './guards/auth.guard';
import { UserModule } from 'src/modules/user/user.module';

@Global()
@Module({
  imports: [UserModule],
  providers: [TransactionService, ExistsValidator, AuthGuard],
  exports: [TransactionService, ExistsValidator, AuthGuard, UserModule],
})
export class SharedModule {}
