import jwksClient from 'jwks-rsa';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

const client = jwksClient({
  jwksUri: `https://login.microsoftonline.com/${process.env.AZURE_TENANT_ID}/discovery/v2.0/keys`,
  cache: true,
  cacheMaxEntries: 5,
  cacheMaxAge: 600000,
  rateLimit: true,
});

function getKey(header, callback) {
  client.getSigningKey(header.kid, (err, key) => {
    if (err) return callback(err);
    callback(null, key.getPublicKey());
  });
}

const isTokenValid = (req, res, next) => {
  const authHeader = req.header('Authorization');
  const token = authHeader?.split(' ')[1];
  if (!token) return res.status(401).json('Access denied');

  jwt.verify(
    token,
    getKey,
    {
      audience: process.env.AZURE_CLIENT_ID,
      issuer: `https://login.microsoftonline.com/${process.env.AZURE_TENANT_ID}/v2.0`,
      algorithms: ['RS256'],
    },
    (err, decoded) => {
      if (err) return res.status(403).json('Access denied');
      req.user = {
        oid:   decoded.oid,
        name:  decoded.name || 'Unknown',
        email: decoded.preferred_username || decoded.upn || '',
      };
      next();
    }
  );
};

export default isTokenValid;
