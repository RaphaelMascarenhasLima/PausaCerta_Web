// Função da Vercel: o navegador chama /api/orion (HTTPS) e ela fala com o Orion (HTTP).
export default async function handler(req, res) {
  if (!process.env.ORION_URL) {
    return res.status(503).json({ erro: "Orion não configurado" });
  }

  const url = process.env.ORION_URL + "/v2/entities?type=EquipeCampo&options=keyValues";

  try {
    const resposta = await fetch(url, {
      headers: { "fiware-service": "pausacerta", "fiware-servicepath": "/coleta" },
      signal: AbortSignal.timeout(5000), // desiste em 5 segundos
    });

    if (!resposta.ok) {
      return res.status(502).json({ erro: "Orion respondeu " + resposta.status });
    }

    const dados = await resposta.json();
    return res.status(200).json(dados);
  } catch (e) {
    return res.status(503).json({ erro: "Orion fora do ar" });
  }
}