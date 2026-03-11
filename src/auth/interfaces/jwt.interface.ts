export interface JwtPayload {
  sub: number;
  email: string;
}

export interface TokenPair {
  accessToken: string;
  refreshToken: string;
}
