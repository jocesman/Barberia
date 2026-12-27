import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Users } from "./Users";
import { Appointments } from "./Appointments";

@Entity({
    name: "shops"
})
export class Shop {
    @PrimaryGeneratedColumn("uuid")
    shopId: string;

    @Column({ length: 100 })
    shopName: string;

    @Column({ length: 100, unique: true })
    shopSlug: string;

    @Column({ length: 150 })
    shopAddress: string;

    @Column({ length: 20 })
    shopPhone: string;

    @Column({ default: "active" })
    shopStatus: "active" | "inactive";

    @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
    shopDateCreated: Date;

    @OneToMany(() => Users, (user) => user.shop)
    users: Users[];

    @OneToMany(() => Appointments, (appointment) => appointment.shop)
    appointments: Appointments[];
}
