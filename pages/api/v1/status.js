
import database from "../../../infra/database.js";

export default async function status(request, response) {
  if (request.method !== "GET") {
    return response.status(405).json({
      error: "Método não permitido",
    });
  }

  try {
    const result = await database.query(
      "SELECT version() AS version"
    );

    return response.status(200).json({
      database: {
        status: "healthy",
        version: result.rows[0].version,
      },
    });
  } catch (error) {
    console.error("Falha na consulta:", error.message);

    return response.status(503).json({
      database: {
        status: "unhealthy",
      },
    });
  }
}
