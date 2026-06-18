"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const mock_db_service_1 = require("../common/mock-db.service");
let AuthService = class AuthService {
    db;
    constructor(db) {
        this.db = db;
    }
    async login(email, role) {
        const users = await this.db.readArray('users.json');
        const user = users.find((item) => item.email === email) ?? users[0];
        if (!user) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        const effectiveUser = role ? { ...user, role } : user;
        return {
            token: `mock-token-${effectiveUser.id}`,
            user: effectiveUser,
        };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [mock_db_service_1.MockDbService])
], AuthService);
//# sourceMappingURL=auth.service.js.map