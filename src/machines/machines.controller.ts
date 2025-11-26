import { Controller, Get, Post, Param, Body, UseGuards } from '@nestjs/common';
import { MachinesService } from './machines.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('machines') // All routes start with /machines
@UseGuards(JwtAuthGuard) // ALL routes here need a valid JWT token
export class MachinesController {
  constructor(private machinesService: MachinesService) {}

  // GET /machines
  @Get()
  findAll() {
    return this.machinesService.findAll();
  }

  // GET /machines/:id  (example: /machines/1)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.machinesService.findOne(+id); // +id converts string to number
  }

  // POST /machines/:id/update
  @Post(':id/update')
  update(@Param('id') id: string, @Body() updateData: any) {
    return this.machinesService.update(+id, updateData);
  }
}
