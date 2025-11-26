import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class MachinesService {
  // This is our "database" - just a JavaScript array
  private machines = [
    {
      id: 1,
      name: 'Lathe Machine',
      status: 'Running',
      temperature: 75,
      energyConsumption: 1200,
      temperatureHistory: [70, 72, 74, 75, 76, 75, 77],
      lastUpdated: new Date(),
    },
    {
      id: 2,
      name: 'CNC Milling Machine',
      status: 'Idle',
      temperature: 65,
      energyConsumption: 800,
      temperatureHistory: [60, 62, 63, 64, 65, 66, 65],
      lastUpdated: new Date(),
    },
    {
      id: 3,
      name: 'Injection Molding Machine',
      status: 'Stopped',
      temperature: 85,
      energyConsumption: 1500,
      temperatureHistory: [80, 82, 84, 85, 87, 86, 85],
      lastUpdated: new Date(),
    },
  ];

  // Get all machines
  findAll() {
    return this.machines;
  }

  // Get one machine by ID
  findOne(id: number) {
    const machine = this.machines.find((m) => m.id === id);
    if (!machine) {
      throw new NotFoundException(`Machine with ID ${id} not found`);
    }
    return machine;
  }

  // Update a machine
  update(id: number, updateData: Partial<any>) {
    // Find the index of the machine
    const machineIndex = this.machines.findIndex((m) => m.id === id);
    
    if (machineIndex === -1) {
      throw new NotFoundException(`Machine with ID ${id} not found`);
    }

    // Merge new data with old data
    this.machines[machineIndex] = {
      ...this.machines[machineIndex],
      ...updateData,
      lastUpdated: new Date(),
    };

    // Add to temperature history
    if (updateData.temperature) {
      this.machines[machineIndex].temperatureHistory.push(updateData.temperature,);

      // Keep only last 10 readings
      if (this.machines[machineIndex].temperatureHistory.length > 10) {
        this.machines[machineIndex].temperatureHistory.shift();
      }
    }

    return this.machines[machineIndex];
  }
}
