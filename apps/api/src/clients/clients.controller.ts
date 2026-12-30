import { Controller, Get } from "@nestjs/common";
import { ClientsService } from "./clients.service";

@Controller("clients")
export class ClientsController {
  constructor(private readonly clientService: ClientsService) {}

  @Get()
  getClient() {
    return this.clientService.getClients();
  }
}
