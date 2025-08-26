import { Controller, Get, HostParam } from '@nestjs/common';

@Controller({ path: 'admin', host: 'admin.example.com' })
export class AdminController {
  @Get()
  index(): string {
    return 'Admin page';
  }

  @Get('account')
  getInfo(@HostParam('account') account: string) {
    return account;
  }
}
