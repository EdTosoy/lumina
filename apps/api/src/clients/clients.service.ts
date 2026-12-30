import { Injectable } from "@nestjs/common";

@Injectable()
export class ClientsService {
  getClients() {
    return [
      { id: "1", name: "acme Studio" },
      { id: "2", name: "Bright Labs" },
    ];
  }
}
