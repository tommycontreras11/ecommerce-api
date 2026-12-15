import { createHash } from "node:crypto";
import { IsNull } from "typeorm";
import {
  generateAccessToken,
  generateRefreshToken,
} from "../../common/utils/jwt.util.js";
import { compareData } from "../../common/utils/string.util.js";
import { ensureEmailIsAvailable } from "../../common/utils/user.util.js";
import AppDataSource from "../../config/database.js";
import { env } from "../../config/env.js";
import { RefreshTokenEntity } from "../../database/entities/refresh-token.entity.js";
import { SessionEntity } from "../../database/entities/session.entity.js";
import { NotFoundException } from "../../exceptions/not-found.exception.js";
import { UnauthorizedException } from "../../exceptions/unauthorized.exception.js";
import { meFormatted, tokensInfoFormatted } from "../../mappers/auth.mapper.js";
import { userFormatted } from "../../mappers/user.mapper.js";
import { refreshTokenRepository } from "../refresh-tokens/refresh-tokens.repository.js";
import { refreshTokenService } from "../refresh-tokens/refresh-tokens.service.js";
import { roleRepository } from "../roles/roles.repository.js";
import { userRepository } from "../users/users.repository.js";
import { createUserWithRole } from "../users/users.service.js";
import { IUser } from "../users/users.types.js";
import { IMe, ITokensInfo } from "./auth.types.js";
import { SignIn, SignUp } from "./auth.validation.js";

export const authService = {
  async signIn(
    payload: SignIn & { ipAddress: string; userAgent: string },
  ): Promise<ITokensInfo> {
    const foundUserByEmail = await userRepository.findOneByEmail(payload.email);

    if (!foundUserByEmail)
      throw new UnauthorizedException("User y/o password incorrect");

    const comparePasswords = await compareData(
      payload.password,
      foundUserByEmail.password_hash,
    );

    if (!comparePasswords)
      throw new UnauthorizedException("User y/o password incorrect");

    let accessTokenGenerated = "",
      refreshTokenGenerated = "";

    await AppDataSource.manager.transaction(async (transactionalManager) => {
      const refreshTokenExpiresAt = new Date();
      refreshTokenExpiresAt.setDate(refreshTokenExpiresAt.getDate() + 7);

      const session = await transactionalManager.save(SessionEntity, {
        user: foundUserByEmail,
        ip_address: payload?.ipAddress,
        user_agent: payload?.userAgent,
      });

      accessTokenGenerated = generateAccessToken({
        sub: foundUserByEmail.uuid,
        jti: crypto.randomUUID(),
        sid: session.uuid,
      });

      refreshTokenGenerated = generateRefreshToken({
        sub: foundUserByEmail.uuid,
        jti: crypto.randomUUID(),
        sid: session.uuid,
      });

      const refreshTokenHashed = createHash("sha256")
        .update(refreshTokenGenerated)
        .digest("hex");

      await transactionalManager.save(RefreshTokenEntity, {
        session,
        token_hash: refreshTokenHashed,
        expires_at: refreshTokenExpiresAt,
      });
    });

    return tokensInfoFormatted({
      access_token: accessTokenGenerated,
      refresh_token: refreshTokenGenerated,
      token_type: "Bearer",
      expires_in: env.JWT_EXPIRATION_TOKEN,
    });
  },
  async signUp(payload: SignUp): Promise<IUser> {
    await ensureEmailIsAvailable(payload.email);

    const foundRole = await roleRepository.findOneByName("customer");

    if (!foundRole) throw new NotFoundException("Role not found");

    const userCreated = await createUserWithRole(payload, foundRole);

    return userFormatted(userCreated);
  },
  async signOut(refreshToken: string) {
    const refreshTokenHashed = createHash("sha256")
      .update(refreshToken)
      .digest("hex");

    await AppDataSource.manager.transaction(async (transactionalManager) => {
      const refreshTokenFound = await refreshTokenRepository.findCurrent(
        refreshTokenHashed,
        transactionalManager,
      );

      if (!refreshTokenFound)
        throw new UnauthorizedException("Refresh token not found");

      await transactionalManager.update(
        SessionEntity,
        { uuid: refreshTokenFound.session.uuid },
        { revoked_at: new Date() },
      );

      await transactionalManager.update(
        RefreshTokenEntity,
        {
          session: { id: refreshTokenFound.session.id },
          revoked_at: IsNull(),
        },
        { revoked_at: new Date() },
      );
    });
  },
  async refresh(refreshToken: string): Promise<ITokensInfo> {
    const result = await AppDataSource.manager.transaction(
      async (transactionalManager) => {
        const refreshTokenHashed = createHash("sha256")
          .update(refreshToken)
          .digest("hex");

        const foundRefreshToken = await refreshTokenRepository.findOneByToken(
          refreshTokenHashed,
          transactionalManager,
        );

        if (!foundRefreshToken) {
          throw new UnauthorizedException("Refresh token not found");
        }

        // Detect refresh token reuse
        if (
          foundRefreshToken.revoked_at &&
          foundRefreshToken.replaced_by_token_id
        ) {
          const today = new Date();

          await transactionalManager.update(
            SessionEntity,
            { id: foundRefreshToken.session.id, revoked_at: IsNull() },
            { revoked_at: today },
          );

          await transactionalManager.update(
            RefreshTokenEntity,
            {
              session_id: foundRefreshToken.session.id,
              revoked_at: IsNull(),
            },
            { revoked_at: today },
          );

          return { reuseDetected: true as const };
        }

        // Reject manually revoked tokens
        if (foundRefreshToken.revoked_at)
          throw new UnauthorizedException("Refresh token was already revoked");

        const isExpired = Date.now() > foundRefreshToken.expires_at.getTime();

        if (isExpired)
          throw new UnauthorizedException("Refresh token is expired");

        const tokens = await refreshTokenService.rotate(
          foundRefreshToken,
          transactionalManager,
        );

        return {
          reuseDetected: false as const,
          tokens,
        };
      },
    );

    if (result.reuseDetected) {
      throw new UnauthorizedException("Refresh token reuse detected");
    }

    return result.tokens;
  },
  async me(user_uuid: string): Promise<IMe> {
    const user = await userRepository.findOneByUuid(user_uuid);

    if (!user) throw new NotFoundException("User not found");

    return meFormatted(user);
  },
};
