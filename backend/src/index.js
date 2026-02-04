const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(helmet());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "MuvêApp API" });
});

app.get("/v1/overview", (_req, res) => {
  res.json({
    launchRegion: "Interior do Ceará",
    payments: ["dinheiro", "pix", "cartao"],
    features: {
      passenger: [
        "solicitacao_mapa",
        "estimativa_preco_tempo",
        "historico_corridas",
        "avaliacao_motorista"
      ],
      driver: [
        "envio_documentos",
        "status_online_offline",
        "ganhos",
        "historico_corridas"
      ],
      admin: [
        "dashboard",
        "gestao_usuarios",
        "aprovacao_motoristas",
        "monitoramento_corridas"
      ]
    }
  });
});

app.listen(port, () => {
  console.log(`MuvêApp API running on port ${port}`);
});
