import { Module, Global } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigType } from '@nestjs/config';
import config from '../config';

@Global()
@Module({
    imports: [
        TypeOrmModule.forRootAsync({
            inject: [config.KEY],
            useFactory: (configType: ConfigType<typeof config>) => {
                const { user, host, name, password, port } = configType.database;
                return {
                    type: 'postgres',
                    host,
                    port,
                    username: user,
                    password,
                    database: name,
                    synchronize: true, /* Mala practica, solo hacer para fines pedagogicos */
                    autoLoadEntities: true, /* Mala practica, solo hacer para fines pedagogicos */
                };
            },
        }),
    ],
    providers: [],
    exports: [TypeOrmModule]
})
export class DatabaseModule { }