import { Injectable, UnauthorizedException } from '@nestjs/common';
import { LoginAuthDto } from './dto/login-auth.dto';
import { PrismaService } from '@/common/prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { LoginResponse } from './interface/auth.interface';

@Injectable()
export class AuthService {
    constructor(private readonly prisma: PrismaService) { }

    async login(loginAuthDto: LoginAuthDto): Promise<LoginResponse> {
        const user = await this.prisma.user.findUnique({
            include: {
                role: {
                    include: {
                        rolePermissions: {
                            include: {
                                permission: true
                            }
                        }
                    }
                }
            },
            where: {
                email: loginAuthDto.email
            }
        });

        // Check if user exists
        if (!user) {
            throw new UnauthorizedException('Invalid credentials');
        }

        // Check if password is valid
        const isValidPassword = await bcrypt.compare(loginAuthDto.password, user.password);
        if (!isValidPassword) {
            throw new UnauthorizedException('Invalid credentials');
        }

        return {
            accessToken: 'xxxx',
            user: {
                ...user,
                role: {
                    key: user.role.key,
                    name: user.role.name,
                    permissions: user.role.rolePermissions.map((rolePermission) => rolePermission.permission.key)
                }
            }
        }
    }
}
