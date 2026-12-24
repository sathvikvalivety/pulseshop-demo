import type { NextApiRequest, NextApiResponse } from "next";
import { applyPermissiveCors } from "@/lib/cors";

// Served at /.well-known/jwks.json via next.config.js rewrite.
// Contains a synthetic placeholder public key entry for jwt_auth JWKS discovery.
export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (applyPermissiveCors(req, res)) return;
  return res.status(200).json({
    keys: [
      {
        kty: "RSA",
        use: "sig",
        alg: "RS256",
        kid: "pulseshop-demo-key-1",
        n: "0vx7agoebGcQSuuPiLJXZptN9nndrQmbXEps2aiAFbWhM78LhWx4cbbfAAtVT86zwu1RK7aPFFxuhDR1L6tSoc_BJECPebWKRXjBZCiFV4n3oknjhMstn64tZ_2W-5JsGY4Hc5n9yBXArwl93lqt7_RN5w6Cf0h4QyQ5v-65YGjQR0_FDW2QvzqY368QQMicAtaSqzs8KJZgnYb9c7d0zgdAZHzu6qMQvRL5hajrn1n91CbOpbISD08qNL",
        e: "AQAB",
      },
    ],
  });
}
