import { Injectable } from "@nestjs/common";
import { Cron } from "@nestjs/schedule";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository, LessThan } from "typeorm";
import { Bond, BondStatus } from "./entities/bond.entity";

@Injectable()
export class BondsScheduler {
  constructor(
    @InjectRepository(Bond)
    private readonly bondRepo: Repository<Bond>,
  ) {}

  //  TEMPORARY: Runs every 10 seconds for testing
  @Cron("*/10 * * * * *")
  async updateExpiredBonds() {
    console.log("🔄 Checking expired bonds...");

    const today = new Date().toISOString().slice(0, 10);

    const expiredBonds = await this.bondRepo.find({
      where: {
        status: BondStatus.ACTIVE,
        expiryDate: LessThan(today),
      },
    });

    for (const bond of expiredBonds) {
      bond.status = BondStatus.COMPLETED;
      await this.bondRepo.save(bond);
    }

    console.log(`✅ Updated ${expiredBonds.length} expired bonds.`);
  }
}