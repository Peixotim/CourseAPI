export interface JwtPayload {
  /**
   * Subject: O ID único do usuário (UUID).
   * Padrão do JWT (RFC 7519).
   */
  sub: string;

  /**
   * E-mail do usuário.
   */
  mail: string;

  /**
   * Nome do usuário.
   */
  name: string;

  /**
   * Issued At: Timestamp de quando o token foi gerado.
   * (Opcional na interface pois o Nest adiciona automático, mas útil para leitura).
   */
  iat?: number;

  /**
   * Expiration Time: Timestamp de quando o token expira.
   */
  exp?: number;
}
