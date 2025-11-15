import 'dotenv/config';
import envVar from 'env-var';

export const envs = {
  port: envVar.get('PORT').required().asPortNumber(),
  productsServiceHost: envVar
    .get('PRODUCTS_SERVICE_HOST')
    .required()
    .asString(),
  productsServicePort: envVar
    .get('PRODUCTS_SERVICE_PORT')
    .required()
    .asPortNumber(),
  // DATABASE_URL: envVar.get('DATABASE_URL').required().asString(),
};
