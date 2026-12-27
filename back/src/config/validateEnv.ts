import env from "env-var";

export const validateEnv = () => {
  // --- Configuración del Servidor ---
  const port = env.get("PORT").required().asPortNumber();

  // --- Configuración de Base de Datos ---
  const dbHost = env.get("DB_HOST").required().asString();
  const dbPort = env.get("DB_PORT").required().asPortNumber();
  const dbUser = env.get("DB_USER").required().asString();
  const dbPassword = env.get("DB_PASSWORD").required().asString();
  const dbName = env.get("DB_NAME").required().asString();

  // --- Configuración de Seguridad (JWT) ---
  const jwtSecret = env.get("JWT_SECRET").required().asString();

  // --- Configuración de Email ---
  const emailUser = env.get("EMAIL_USER").required().asString();
  const emailPass = env.get("EMAIL_PASS").required().asString();

  return {
    port,
    dbHost,
    dbPort,
    dbUser,
    dbPassword,
    dbName,
    jwtSecret,
    emailUser,
    emailPass,
  };
};
