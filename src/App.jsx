import { useState } from "react";
import "./styles.css";

const CIDADES = {
  "Vitória": 200,
  "Vila Velha": 200,
  "Serra": 200,
  "Viana": 200,
  "Cariacica": 200,
  "Guarapari": 200,
  "Fundão": 200,
  "Domingos Martins": 600,
  "Marechal Floriano": 600,
  "Venda Nova do Imigrante": 600,
  "Santa Maria de Jetibá": 600,
  "Santa Leopoldina": 600,
  "Santa Teresa": 600,
  "Castelo": 600,
  "Conceição do Castelo": 600,
  "Afonso Cláudio": 600,
  "Laranja da Terra": 600,
  "Brejetuba": 600,
  "Itaguaçu": 600,
  "Itarana": 600,
  "Vargem Alta": 600,
  "São Roque do Canaã": 600,
  "Cachoeiro de Itapemirim": 0, // conferir valor depois
  "Anchieta": 800,
  "Piúma": 800,
  "Itapemirim": 800,
  "Marataízes": 800,
  "Iconha": 800,
  "Rio Novo do Sul": 800,
  "Presidente Kennedy": 800,
  "Alegre": 800,
  "Jerônimo Monteiro": 800,
  "Muqui": 800,
  "Mimoso do Sul": 800,
  "Atílio Vivácqua": 800,
  "Guaçuí": 800,
  "Dores do Rio Preto": 800,
  "Divino de São Lourenço": 800,
  "Bom Jesus do Norte": 800,
  "Apiacá": 800,
  "São José do Calçado": 800,
  "Ibatiba": 800,
  "Ibitirama": 800,
  "Irupi": 800,
  "Iúna": 800,
  "Muniz Freire": 700,
  "Alfredo Chaves": 700,
  "Colatina": 1000,
  "Baixo Guandu": 1000,
  "Marilândia": 1000,
  "Pancas": 1000,
  "Alto Rio Novo": 1000,
  "Barra de São Francisco": 1000,
  "Mantenópolis": 1000,
  "Água Doce do Norte": 1000,
  "Ecoporanga": 1000,
  "Vila Pavão": 1000,
  "Vila Valério": 1000,
  "São Domingos do Norte": 1000,
  "Governador Lindenberg": 1000,
  "São Gabriel da Palha": 1000,
  "Nova Venécia": 1000,
  "Boa Esperança": 1000,
  "Águia Branca": 1000,
  "Linhares": 1000,
  "Sooretama": 1000,
  "Aracruz": 1000,
  "Ibiraçu": 1000,
  "João Neiva": 1000,
  "Rio Bananal": 1000,
  "São Mateus": 1000,
  "Conceição da Barra": 1000,
  "Jaguaré": 1000,
  "Pedro Canário": 1000,
  "Montanha": 1000,
  "Mucurici": 1000,
  "Pinheiros": 1000,
  "Ponto Belo": 1000
};

const ACESSORIOS_FIXOS = [
  {
    id: "mobgate",
    nome: "Central Inteligente MobGate",
    preco: 1200,
    descricao:
      "Automação avançada: controle pelo celular, de qualquer lugar do mundo. Integração com Alexa, sistema anti-clone, agendamentos, registro de eventos, chaves virtuais e segurança inteligente."
  },
  {
    id: "sensor",
    nome: "Sensor Anti-esmagamento",
    preco: 1200,
    descricao:
      "Impede o fechamento da porta caso detecte obstáculos. Protege pessoas, veículos e mercadorias, atendendo normas modernas de segurança."
  },
  {
    id: "portinhola",
    nome: "Portinhola 1,50 x 0,70",
    preco: 1600,
    descricao:
      "Acesso independente sem abrir toda a porta. Ideal para circulação rápida em lojas, depósitos e residências."
  },
  {
    id: "alcapao",
    nome: "Alçapão Emergencial 50x50",
    preco: 1000,
    descricao:
      "Acesso técnico à parte superior da porta para destravamento manual em emergências, sem desmontar todo o conjunto."
  },
  {
    id: "caixaMotor",
    nome: "Caixa Blindada do Motor",
    preco: 900,
    descricao:
      "Protege o motor contra chuva, poeira, impactos e vandalismo. Aço reforçado que aumenta a vida útil do sistema."
  },
  {
    id: "caixaMotorEixo",
    nome: "Caixa Blindada do Motor e do Eixo",
    preco: 1800,
    descricao:
      "Blindagem completa do motor e do eixo, ideal para ambientes externos ou de alto risco. Máxima durabilidade e proteção."
  },
  {
    id: "portaoSocial",
    nome: "Portão Social Completo + Instalação + Pintura",
    preco: 3000,
    descricao:
      "Portão social sob medida no mesmo material da porta principal. Mais conforto, agilidade de acesso e privacidade."
  }
];

// cálculo peso porta
function calcularPesoPorta(altura, largura) {
  if (!altura || !largura) return 0;
  const A = Number(altura);
  const L = Number(largura);
  return A * L * 12 * 2; // fórmula fornecida
}

// formatação monetária
function formatBRL(valor) {
  if (!valor || isNaN(valor)) return "R$ 0,00";
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2
  });
}

function App() {
  const [step, setStep] = useState(0);

  const [cliente, setCliente] = useState({
    nome: "",
    whatsapp: ""
  });

  const [quantidadePortas, setQuantidadePortas] = useState(1);

  const [portas, setPortas] = useState([
    {
      id: 1,
      largura: "",
      altura: "",
      retiradaAntiga: false,
      chapaTipo: null,
      motorTipo: null,
      motorModelo: null,
      motorPreco: 0,
      estrutura: {
        tuboTipo: null,
        tuboPreco: 0,
        soleiraPreco: 0,
        perfilUDescricao: "",
        perfilUPreco: 0,
        tubo40Preco: 0
      },
      pintura: {
        tipo: "nenhuma",
        preco: 0
      },
      kitSilence: {
        fitaPreco: 0,
        borrachaPreco: 0,
        travaPreco: 0
      }
    }
  ]);

  const [instalacao, setInstalacao] = useState({
    incluir: false,
    cidade: "",
    valorInstalacaoPortas: 0,
    deslocamento: 0
  });

  const [acessorios, setAcessorios] = useState({
    selecionados: [],
    controlesExtrasQtd: 0,
    controlesExtrasPrecoUnit: 150
  });

  // ---------------------------------------------------------------------------
  // helpers
  // ---------------------------------------------------------------------------

  const atualizarPorta = (id, updates) => {
    setPortas((anteriores) =>
      anteriores.map((p) => (p.id === id ? { ...p, ...updates } : p))
    );
  };

  const expandirPortas = (qtd) => {
    const n = Math.min(Math.max(Number(qtd) || 1, 1), 10);
    setQuantidadePortas(n);
    setPortas((prev) => {
      const copia = [...prev];
      if (copia.length < n) {
        for (let i = copia.length + 1; i <= n; i++) {
          copia.push({
            id: i,
            largura: "",
            altura: "",
            retiradaAntiga: false,
            chapaTipo: null,
            motorTipo: null,
            motorModelo: null,
            motorPreco: 0,
            estrutura: {
              tuboTipo: null,
              tuboPreco: 0,
              soleiraPreco: 0,
              perfilUDescricao: "",
              perfilUPreco: 0,
              tubo40Preco: 0
            },
            pintura: {
              tipo: "nenhuma",
              preco: 0
            },
            kitSilence: {
              fitaPreco: 0,
              borrachaPreco: 0,
              travaPreco: 0
            }
          });
        }
      }
      return copia.slice(0, n);
    });
  };

  // ---------------------- cálculos por porta ---------------------------------

  const calcularChapaPreco = (porta) => {
    const altura = Number(porta.altura);
    const largura = Number(porta.largura);
    if (!altura || !largura || !porta.chapaTipo) return 0;
    const area = altura * largura;
    if (porta.chapaTipo === "fechada") {
      return area * 135.0;
    }
    if (porta.chapaTipo === "perfurada") {
      return area * 198.5;
    }
    return 0;
  };

  const obterOpcoesMotorPorPeso = (peso) => {
    if (peso <= 0) return [];
    const opcoes = [];
    if (peso <= 250) {
      opcoes.push(
        {
          tipo: "semNobreak",
          modelo: "MOTOR TITANIUM FORCE AC300KG + 2 CONTROLES",
          preco: 1132.5
        },
        {
          tipo: "comNobreak",
          modelo: "MOTOR TITANIUM FORCE C/NOBREAK DC300KG + 2 CONTROLES",
          preco: 1830
        }
      );
    } else if (peso > 250 && peso <= 550) {
      opcoes.push(
        {
          tipo: "semNobreak",
          modelo: "MOTOR TITANIUM FORCE AC600KG + 2 CONTROLES",
          preco: 1453.5
        },
        {
          tipo: "comNobreak",
          modelo: "MOTOR TITANIUM FORCE C/NOBREAK DC500KG + 2 CONTROLES",
          preco: 2400
        }
      );
    } else if (peso > 550 && peso <= 750) {
      opcoes.push(
        {
          tipo: "semNobreak",
          modelo: "MOTOR TITANIUM FORCE AC800KG + 2 CONTROLES",
          preco: 2113.5
        },
        {
          tipo: "comNobreak",
          modelo: "MOTOR TITANIUM FORCE C/NOBREAK DC800KG + 2 CONTROLES",
          preco: 3480
        }
      );
    } else if (peso > 750 && peso <= 950) {
      opcoes.push({
        tipo: "semNobreak",
        modelo: "MOTOR TITANIUM FORCE AC1000KG + 2 CONTROLES",
        preco: 2775
      });
    } else if (peso > 950) {
      opcoes.push({
        tipo: "semNobreak",
        modelo: "MOTOR TITANIUM FORCE AC1500KG + 2 CONTROLES",
        preco: 5272.5
      });
    }
    return opcoes;
  };

  const calcularEstrutura = (porta) => {
    const altura = Number(porta.altura);
    const largura = Number(porta.largura);
    if (!altura || !largura) {
      return {
        tuboTipo: null,
        tuboPreco: 0,
        soleiraPreco: 0,
        perfilUDescricao: "",
        perfilUPreco: 0,
        tubo40Preco: 0
      };
    }

    const peso = calcularPesoPorta(altura, largura);

    // tubo
    let tuboTipo = '5"';
    let tuboPreco = largura * 97.5;
    if (peso > 750) {
      tuboTipo = '6"';
      tuboPreco = largura * 223.5;
    }

    // soleira
    const soleiraPreco = largura * 63.0;

    // perfil U
    let perfilUDescricao = "";
    let perfilUPreco = 0;
    if (largura <= 5) {
      perfilUDescricao = "Perfil U Galvanizado 50x30";
      perfilUPreco = altura * 2 * 35.0;
    } else if (largura > 5 && largura <= 8) {
      perfilUDescricao = "Perfil U Galvanizado 70x30";
      perfilUPreco = altura * 2 * 45.0;
    } else {
      perfilUDescricao = "Perfil U Galvanizado 100x30";
      perfilUPreco = altura * 2 * 75.0;
    }

    // tubo 40x40
    const tubo40Preco = altura * 2 * 30.0;

    return {
      tuboTipo,
      tuboPreco,
      soleiraPreco,
      perfilUDescricao,
      perfilUPreco,
      tubo40Preco
    };
  };

  const calcularPintura = (porta) => {
    const altura = Number(porta.altura);
    const largura = Number(porta.largura);
    if (!altura || !largura) return 0;
    if (porta.pintura.tipo === "neutra") {
      return (altura + largura) * 120.0;
    }
    if (porta.pintura.tipo === "colorida") {
      return (altura + largura) * 150.0;
    }
    return 0;
  };

  const calcularKitSilence = (porta) => {
    const altura = Number(porta.altura);
    const largura = Number(porta.largura);
    if (!altura || !largura) {
      return { fitaPreco: 0, borrachaPreco: 0, travaPreco: 0 };
    }
    const fitaPreco = altura * 4 * 4.0;
    const borrachaPreco = largura * 4.0;
    const qtdTravas = Math.ceil(altura / 0.08 / 2);
    const travaPreco = qtdTravas * 6.0;
    return { fitaPreco, borrachaPreco, travaPreco };
  };

  const calcularInstalacao = () => {
    if (!instalacao.incluir) return 0;
    let total = 0;
    portas.slice(0, quantidadePortas).forEach((porta) => {
      const largura = Number(porta.largura);
      const altura = Number(porta.altura);
      if (!largura || !altura) return;
      const valorPorPorta =
        largura <= 6 && altura <= 6 ? 1500 : 2500;
      total += valorPorPorta;
    });
    return total;
  };

  const calcularDeslocamento = () => {
    if (!instalacao.incluir) return 0;
    const cidade = instalacao.cidade;
    if (!cidade || !CIDADES[cidade]) return 0;
    return CIDADES[cidade];
  };

  const calcularRetiradaPortas = () => {
    let total = 0;
    portas.slice(0, quantidadePortas).forEach((porta) => {
      if (porta.retiradaAntiga) {
        total += 150;
      }
    });
    return total;
  };

  const calcularAcessorios = () => {
    let total = 0;
    acessorios.selecionados.forEach((id) => {
      const item = ACESSORIOS_FIXOS.find((a) => a.id === id);
      if (item) total += item.preco;
    });
    total +=
      (acessorios.controlesExtrasQtd || 0) *
      acessorios.controlesExtrasPrecoUnit;
    return total;
  };

  const calcularResumoGeral = () => {
    let totalMateriais = 0;
    const portasAtivas = portas.slice(0, quantidadePortas);

    portasAtivas.forEach((p) => {
      const estrutura = calcularEstrutura(p);
      const kitSilence = calcularKitSilence(p);
      const chapaPreco = calcularChapaPreco(p);
      const pinturaPreco = calcularPintura(p);
      const motorPreco = p.motorPreco || 0;

      totalMateriais +=
        chapaPreco +
        estrutura.tuboPreco +
        estrutura.soleiraPreco +
        estrutura.perfilUPreco +
        estrutura.tubo40Preco +
        pinturaPreco +
        kitSilence.fitaPreco +
        kitSilence.borrachaPreco +
        kitSilence.travaPreco +
        motorPreco;
    });

    const valorInstalacao = calcularInstalacao();
    const deslocamento = calcularDeslocamento();
    const retirada = calcularRetiradaPortas();
    const totalAcessorios = calcularAcessorios();

    const totalGeral =
      totalMateriais +
      valorInstalacao +
      deslocamento +
      retirada +
      totalAcessorios;

    const totalAvista = totalGeral;
    const totalParcelado = totalGeral * 1.1;

    return {
      totalMateriais,
      valorInstalacao,
      deslocamento,
      retirada,
      totalAcessorios,
      totalGeral,
      totalAvista,
      totalParcelado
    };
  };

  const selecionarAcessorio = (id) => {
    setAcessorios((prev) => {
      const existe = prev.selecionados.includes(id);
      return {
        ...prev,
        selecionados: existe
          ? prev.selecionados.filter((x) => x !== id)
          : [...prev.selecionados, id]
      };
    });
  };

  const montarMensagemWhatsapp = () => {
    const resumo = calcularResumoGeral();
    const portasAtivas = portas.slice(0, quantidadePortas);
    let msg = `Olá, aqui é da Rainha do Aço 👑\n\n`;
    msg += `Cliente: ${cliente.nome}\nWhatsApp: ${cliente.whatsapp}\n\n`;
    msg += `Resumo do seu orçamento:\n\n`;

    portasAtivas.forEach((p) => {
      const peso = calcularPesoPorta(p.altura, p.largura);
      const estrutura = calcularEstrutura(p);
      const kitSilence = calcularKitSilence(p);
      const chapaPreco = calcularChapaPreco(p);
      const pinturaPreco = calcularPintura(p);

      msg += `Porta ${p.id}:\n`;
      msg += `- Medidas (largura x altura): ${p.largura}m x ${p.altura}m\n`;
      msg += `- Peso estimado: ${
        peso ? peso.toFixed(2) : "0"
      } kg\n`;
      msg += `- Chapa: ${
        p.chapaTipo === "fechada"
          ? "Meia-cana Galvalume 1,20mm Fechada"
          : p.chapaTipo === "perfurada"
          ? "Meia-cana Galvalume 1,20mm Perfurada"
          : "Não selecionado"
      } (${formatBRL(chapaPreco)})\n`;
      msg += `- Motor: ${
        p.motorModelo || "Não selecionado"
      } (${formatBRL(p.motorPreco || 0)})\n`;
      msg += `- Estrutura: Tubo ${estrutura.tuboTipo} (${formatBRL(
        estrutura.tuboPreco
      )}), Soleira (${formatBRL(
        estrutura.soleiraPreco
      )}), ${estrutura.perfilUDescricao} (${formatBRL(
        estrutura.perfilUPreco
      )}), Tubo 40x40 (${formatBRL(estrutura.tubo40Preco)})\n`;
      msg += `- Pintura: ${
        p.pintura.tipo === "neutra"
          ? "Eletrostática Preto/Branco/Cinza"
          : p.pintura.tipo === "colorida"
          ? "Eletrostática Colorida"
          : "Sem pintura"
      } (${formatBRL(pinturaPreco)})\n`;
      msg += `- Kit Steel Silence: Fita (${formatBRL(
        kitSilence.fitaPreco
      )}), Borracha (${formatBRL(
        kitSilence.borrachaPreco
      )}), Trava-lâmina (${formatBRL(kitSilence.travaPreco)})\n`;
      if (p.retiradaAntiga) {
        msg += `- Retirada de porta antiga: ${formatBRL(
          150
        )}\n`;
      }
      msg += `\n`;
    });

    if (instalacao.incluir) {
      msg += `Instalação oficial Rainha do Aço: ${formatBRL(
        calcularInstalacao()
      )}\n`;
      msg += `Cidade da instalação: ${
        instalacao.cidade || "Não informado"
      }\n`;
      msg += `Taxa de deslocamento: ${formatBRL(
        calcularDeslocamento()
      )}\n\n`;
    }

    if (
      acessorios.selecionados.length > 0 ||
      acessorios.controlesExtrasQtd > 0
    ) {
      msg += `Acessórios opcionais selecionados:\n`;
      acessorios.selecionados.forEach((id) => {
        const item = ACESSORIOS_FIXOS.find((a) => a.id === id);
        if (item) {
          msg += `- ${item.nome}: ${formatBRL(item.preco)}\n`;
        }
      });
      if (acessorios.controlesExtrasQtd > 0) {
        msg += `- Controles remotos extras (${
          acessorios.controlesExtrasQtd
        }x): ${formatBRL(
          acessorios.controlesExtrasQtd *
            acessorios.controlesExtrasPrecoUnit
        )}\n`;
      }
      msg += `\n`;
    }

    msg += `Totais:\n`;
    msg += `- Materiais: ${formatBRL(resumo.totalMateriais)}\n`;
    msg += `- Instalação: ${formatBRL(resumo.valorInstalacao)}\n`;
    msg += `- Deslocamento: ${formatBRL(resumo.deslocamento)}\n`;
    msg += `- Retirada de portas antigas: ${formatBRL(
      resumo.retirada
    )}\n`;
    msg += `- Acessórios opcionais: ${formatBRL(
      resumo.totalAcessorios
    )}\n`;
    msg += `- TOTAL À VISTA: ${formatBRL(resumo.totalAvista)}\n`;
    msg += `- TOTAL PARCELADO (até 10x, +10%): ${formatBRL(
      resumo.totalParcelado
    )}\n\n`;
    msg += `Prazo de entrega: de 7 a 10 dias úteis.\n`;
    msg += `Garantia total de 8 anos no conjunto completo (com instalação oficial).\n\n`;
    msg += `Qualquer dúvida, estamos à disposição. 👑`;

    return msg;
  };

  const enviarParaWhatsapp = () => {
    const msg = montarMensagemWhatsapp();
    const telefoneEmpresa = "5527997818436";
    const url =
      "https://wa.me/" +
      telefoneEmpresa +
      "?text=" +
      encodeURIComponent(msg);
    window.open(url, "_blank");
    setStep(12);
  };

  const resumo = calcularResumoGeral();

  // ------------------------ componentes de etapa -----------------------------

  const renderStep0 = () => (
    <div className="card">
      <h1 className="titulo-principal">
        Veja como sua porta pode ficar antes mesmo de pedir o orçamento.
      </h1>
      <p className="subtitulo">
        Catálogo Oficial Rainha do Aço — projetos reais, obras de alto padrão e
        portas prontas para te inspirar.
      </p>

      <a
        href="https://bit.ly/CatálogoRainhadoAço"
        className="botao-dourado grande"
        target="_blank"
        rel="noreferrer"
      >
        VER CATÁLOGO AGORA
      </a>

      <div className="gatilhos">
        <span>✔ 30 anos elevando o padrão das portas automáticas.</span>
        <span>✔ Tecnologia alemã aplicada com precisão absoluta.</span>
        <span>✔ 100.000+ portas instaladas em todo o Brasil.</span>
      </div>

      <button
        className="botao-preto-outline"
        onClick={() => setStep(1)}
      >
        INICIAR ORÇAMENTO
      </button>
    </div>
  );

  const renderStep1 = () => (
    <div className="card">
      <div className="cabecalho">
        <div className="logo">RAINHA DO AÇO 👑</div>
        <div className="tagline">
          TECNOLOGIA ALEMÃ • PADRÃO INTERNACIONAL
        </div>
      </div>

      <h2>Identificação</h2>
      <div className="form-grid">
        <div className="campo">
          <label>Nome completo</label>
          <input
            type="text"
            value={cliente.nome}
            onChange={(e) =>
              setCliente({ ...cliente, nome: e.target.value })
            }
            placeholder="Digite seu nome completo"
          />
        </div>
        <div className="campo">
          <label>WhatsApp</label>
          <input
            type="tel"
            value={cliente.whatsapp}
            onChange={(e) =>
              setCliente({ ...cliente, whatsapp: e.target.value })
            }
            placeholder="(27) 99999-9999"
          />
        </div>
      </div>

      <div className="botoes-footer">
        <button
          className="botao-secundario"
          onClick={() => setStep(0)}
        >
          « Voltar
        </button>
        <button
          className="botao-dourado"
          disabled={!cliente.nome || !cliente.whatsapp}
          onClick={() => setStep(2)}
        >
          Continuar »
        </button>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="card">
      <h2>Medidas e quantidade de portas</h2>
      <p className="descricao">
        Informe as medidas já considerando a folga lateral (+15cm) e o rolo
        superior (+60cm).
      </p>

      <div className="campo">
        <label>Quantas portas você deseja orçar? (1 a 10)</label>
        <input
          type="number"
          min={1}
          max={10}
          value={quantidadePortas}
          onChange={(e) => expandirPortas(e.target.value)}
        />
      </div>

      <div className="portas-lista">
        {portas.slice(0, quantidadePortas).map((p) => (
          <div key={p.id} className="porta-card">
            <h3>Porta {p.id}</h3>
            <div className="form-grid">
              <div className="campo">
                <label>Largura (m)</label>
                <input
                  type="number"
                  step="0.01"
                  value={p.largura}
                  onChange={(e) =>
                    atualizarPorta(p.id, {
                      largura: e.target.value
                    })
                  }
                  placeholder="Ex: 3.50"
                />
              </div>
              <div className="campo">
                <label>Altura (m)</label>
                <input
                  type="number"
                  step="0.01"
                  value={p.altura}
                  onChange={(e) =>
                    atualizarPorta(p.id, {
                      altura: e.target.value
                    })
                  }
                  placeholder="Ex: 3.00"
                />
              </div>
            </div>

            <label className="checkbox">
              <input
                type="checkbox"
                checked={p.retiradaAntiga}
                onChange={(e) =>
                  atualizarPorta(p.id, {
                    retiradaAntiga: e.target.checked
                  })
                }
              />
              Desejo incluir a retirada da porta antiga (+ R$ 150,00)
            </label>
          </div>
        ))}
      </div>

      <div className="botoes-footer">
        <button
          className="botao-secundario"
          onClick={() => setStep(1)}
        >
          « Voltar
        </button>
        <button
          className="botao-dourado"
          onClick={() => setStep(3)}
        >
          Continuar »
        </button>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="card">
      <h2>Escolha a chapa (Tecnologia alemã)</h2>
      <p className="descricao">
        Selecione, para cada porta, o tipo de chapa mais adequado.
      </p>

      {portas.slice(0, quantidadePortas).map((p) => {
        const chapaPreco = calcularChapaPreco(p);
        return (
          <div key={p.id} className="porta-card">
            <h3>Porta {p.id}</h3>
            <p className="detalhe">
              Medidas: {p.largura || "?"}m x {p.altura || "?"}m
            </p>
            <div className="opcoes-grid">
              <button
                className={
                  "opcao " +
                  (p.chapaTipo === "fechada" ? "ativo" : "")
                }
                onClick={() =>
                  atualizarPorta(p.id, { chapaTipo: "fechada" })
                }
              >
                <h4>Chapa Meia-cana Galvalume 1,20mm – FECHADA</h4>
                <p className="sub">
                  Ideal para privacidade e segurança total. Bloqueia a visão
                  interna, protege contra poeira, chuva e arrombamento. Muito
                  usada em lojas, galpões e garagens.
                </p>
                <p className="preco">
                  Preço estimado (porta): {formatBRL(chapaPreco)}
                </p>
              </button>

              <button
                className={
                  "opcao " +
                  (p.chapaTipo === "perfurada" ? "ativo" : "")
                }
                onClick={() =>
                  atualizarPorta(p.id, { chapaTipo: "perfurada" })
                }
              >
                <h4>Chapa Meia-cana Galvalume 1,20mm – PERFURADA</h4>
                <p className="sub">
                  Microfuros que deixam passar ar e luz, mantendo a segurança.
                  Perfeita para vitrines e comércios que querem mostrar o
                  interior mesmo com a porta fechada.
                </p>
                <p className="preco">
                  Preço estimado (porta): {formatBRL(chapaPreco)}
                </p>
              </button>
            </div>
          </div>
        );
      })}

      <div className="botoes-footer">
        <button
          className="botao-secundario"
          onClick={() => setStep(2)}
        >
          « Voltar
        </button>
        <button
          className="botao-dourado"
          onClick={() => setStep(4)}
        >
          Continuar »
        </button>
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="card">
      <h2>Escolha o motor Titanium Force</h2>
      <p className="descricao">
        As opções são liberadas automaticamente de acordo com o peso de cada
        porta.
      </p>

      {portas.slice(0, quantidadePortas).map((p) => {
        const peso = calcularPesoPorta(p.altura, p.largura);
        const opcoes = obterOpcoesMotorPorPeso(peso);

        return (
          <div key={p.id} className="porta-card">
            <h3>Porta {p.id}</h3>
            <p className="detalhe">
              Peso estimado: {peso ? peso.toFixed(2) : "—"} kg
            </p>

            {opcoes.length === 0 ? (
              <p className="aviso">
                Informe as medidas para liberar as opções de motor.
              </p>
            ) : (
              <div className="opcoes-grid">
                {opcoes.map((op) => (
                  <button
                    key={op.modelo}
                    className={
                      "opcao " +
                      (p.motorModelo === op.modelo ? "ativo" : "")
                    }
                    onClick={() =>
                      atualizarPorta(p.id, {
                        motorTipo: op.tipo,
                        motorModelo: op.modelo,
                        motorPreco: op.preco
                      })
                    }
                  >
                    <h4>{op.modelo}</h4>
                    <p className="sub">
                      {op.tipo === "comNobreak" ? (
                        <>
                          Continua funcionando mesmo sem energia elétrica, com
                          bateria interna para abertura e fechamento durante
                          quedas de luz. Ideal para comércios que não podem
                          parar.
                        </>
                      ) : (
                        <>
                          Depende 100% da energia elétrica. Em falta de luz, a
                          porta pode ser operada manualmente. Opção mais
                          econômica para locais com energia estável.
                        </>
                      )}
                    </p>
                    <p className="preco">{formatBRL(op.preco)}</p>
                  </button>
                ))}
              </div>
            )}
          </div>
        );
      })}

      <div className="botoes-footer">
        <button
          className="botao-secundario"
          onClick={() => setStep(3)}
        >
          « Voltar
        </button>
        <button
          className="botao-dourado"
          onClick={() => setStep(5)}
        >
          Continuar »
        </button>
      </div>
    </div>
  );

  const renderStep5 = () => (
    <div className="card">
      <h2>Estrutura da porta automática</h2>
      <p className="descricao">
        A estrutura é calculada automaticamente com base nas medidas e no peso
        da porta.
      </p>

      {portas.slice(0, quantidadePortas).map((p) => {
        const estrutura = calcularEstrutura(p);
        return (
          <div key={p.id} className="porta-card">
            <h3>Porta {p.id}</h3>
            <ul className="lista-itens">
              <li>
                <strong>Tubo da Porta Automática</strong> – {estrutura.tuboTipo}{" "}
                polegadas.
                <br />
                <span className="sub">
                  Aço de alta espessura que sustenta o peso da cortina sem
                  entortar, garantindo giro suave mesmo em uso intenso.
                </span>
                <div className="preco-inline">
                  {formatBRL(estrutura.tuboPreco)}
                </div>
              </li>
              <li>
                <strong>Soleira Reforçada com Metalon</strong>
                <br />
                <span className="sub">
                  Base estrutural que absorve impactos, mantém alinhamento e
                  garante fechamento firme e silencioso.
                </span>
                <div className="preco-inline">
                  {formatBRL(estrutura.soleiraPreco)}
                </div>
              </li>
              <li>
                <strong>{estrutura.perfilUDescricao}</strong>
                <br />
                <span className="sub">
                  Trilhos laterais que mantêm a cortina alinhada, impedem
                  folgas e evitam que a porta saia da guia, mesmo com vento
                  forte.
                </span>
                <div className="preco-inline">
                  {formatBRL(estrutura.perfilUPreco)}
                </div>
              </li>
              <li>
                <strong>Tubo quadrado 40x40 para afastamento</strong>
                <br />
                <span className="sub">
                  Corrige imperfeições da parede e cria o afastamento perfeito
                  para instalação, evitando atritos e garantindo funcionamento
                  suave.
                </span>
                <div className="preco-inline">
                  {formatBRL(estrutura.tubo40Preco)}
                </div>
              </li>
            </ul>
          </div>
        );
      })}

      <div className="botoes-footer">
        <button
          className="botao-secundario"
          onClick={() => setStep(4)}
        >
          « Voltar
        </button>
        <button
          className="botao-dourado"
          onClick={() => setStep(6)}
        >
          Continuar »
        </button>
      </div>
    </div>
  );

  const renderStep6 = () => (
    <div className="card">
      <h2>Deseja incluir pintura eletrostática?</h2>
      <p className="descricao">
        Acabamento profissional com alta resistência à corrosão, sol e chuva.
        O mesmo padrão usado em equipamentos industriais e automotivos de alto
        nível.
      </p>

      {portas.slice(0, quantidadePortas).map((p) => {
        const pinturaPreco = calcularPintura(p);
        const semMedidas = !p.altura || !p.largura;

        return (
          <div key={p.id} className="porta-card">
            <h3>Porta {p.id}</h3>
            <div className="opcoes-grid">
              <button
                className={
                  "opcao " +
                  (p.pintura.tipo === "nenhuma" ? "ativo" : "")
                }
                onClick={() =>
                  atualizarPorta(p.id, {
                    pintura: { ...p.pintura, tipo: "nenhuma" }
                  })
                }
              >
                <h4>Não quero incluir</h4>
                <p className="sub">
                  Porta fornecida no acabamento padrão do aço Galvalume.
                </p>
                <p className="preco">{formatBRL(0)}</p>
              </button>

              <button
                className={
                  "opcao " +
                  (p.pintura.tipo === "neutra" ? "ativo" : "")
                }
                onClick={() =>
                  atualizarPorta(p.id, {
                    pintura: { ...p.pintura, tipo: "neutra" }
                  })
                }
              >
                <h4>Pintura Eletrostática – Preto/Branco/Cinza</h4>
                <p className="sub">
                  Visual sofisticado, proteção contra ferrugem e cor estável
                  por muitos anos.
                </p>
                <p className="preco">
                  {semMedidas
                    ? "Informe as medidas"
                    : formatBRL(pinturaPreco)}
                </p>
              </button>

              <button
                className={
                  "opcao " +
                  (p.pintura.tipo === "colorida" ? "ativo" : "")
                }
                onClick={() =>
                  atualizarPorta(p.id, {
                    pintura: { ...p.pintura, tipo: "colorida" }
                  })
                }
              >
                <h4>Pintura Eletrostática – Cores Especiais</h4>
                <p className="sub">
                  Personalize sua porta nas cores da marca ou da fachada, sem
                  abrir mão da proteção máxima.
                </p>
                <p className="preco">
                  {semMedidas
                    ? "Informe as medidas"
                    : formatBRL(pinturaPreco)}
                </p>
              </button>
            </div>
          </div>
        );
      })}

      <div className="botoes-footer">
        <button
          className="botao-secundario"
          onClick={() => setStep(5)}
        >
          « Voltar
        </button>
        <button
          className="botao-dourado"
          onClick={() => setStep(7)}
        >
          Continuar »
        </button>
      </div>
    </div>
  );

  const renderStep7 = () => (
    <div className="card">
      <h2>Kit Steel Silence – Sistema Antirruído</h2>
      <p className="descricao">
        Todos os itens são calculados automaticamente para reduzir ruídos,
        vibrações e atritos metálicos.
      </p>

      {portas.slice(0, quantidadePortas).map((p) => {
        const kit = calcularKitSilence(p);
        return (
          <div key={p.id} className="porta-card">
            <h3>Porta {p.id}</h3>
            <ul className="lista-itens">
              <li>
                <strong>Fita Lubrificante Anti-atrito</strong>
                <br />
                <span className="sub">
                  Aplicada nas laterais da porta, reduz o contato direto entre
                  a cortina e o Perfil U, diminuindo ruídos metálicos e
                  deixando o movimento mais suave.
                </span>
                <div className="preco-inline">
                  {formatBRL(kit.fitaPreco)}
                </div>
              </li>
              <li>
                <strong>Borracha de Vedação</strong>
                <br />
                <span className="sub">
                  Amortecedor entre o painel e a estrutura. Elimina batidas
                  secas, absorve impacto e evita vibrações no fechamento.
                </span>
                <div className="preco-inline">
                  {formatBRL(kit.borrachaPreco)}
                </div>
              </li>
              <li>
                <strong>Trava-lâmina (esquerda e direita)</strong>
                <br />
                <span className="sub">
                  Mantém as lâminas firmes dentro do trilho, impedindo
                  vibrações laterais e ruídos durante a subida e descida da
                  porta, especialmente em vãos grandes ou com vento.
                </span>
                <div className="preco-inline">
                  {formatBRL(kit.travaPreco)}
                </div>
              </li>
            </ul>
          </div>
        );
      })}

      <div className="botoes-footer">
        <button
          className="botao-secundario"
          onClick={() => setStep(6)}
        >
          « Voltar
        </button>
        <button
          className="botao-dourado"
          onClick={() => setStep(8)}
        >
          Continuar »
        </button>
      </div>
    </div>
  );

  const renderStep8 = () => (
    <div className="card">
      <h2>Acessórios opcionais</h2>
      <p className="descricao">
        Recursos para elevar ainda mais a segurança, praticidade e tecnologia
        da sua porta de enrolar.
      </p>

      <div className="acessorios-grid">
        {ACESSORIOS_FIXOS.map((a) => (
          <button
            key={a.id}
            className={
              "opcao " +
              (acessorios.selecionados.includes(a.id) ? "ativo" : "")
            }
            onClick={() => selecionarAcessorio(a.id)}
          >
            <h4>{a.nome}</h4>
            <p className="sub">{a.descricao}</p>
            <p className="preco">{formatBRL(a.preco)}</p>
          </button>
        ))}
      </div>

      <div className="campo controles-extras">
        <label>
          Controles remotos extras (R$ 150,00 cada) – informe a quantidade:
        </label>
        <input
          type="number"
          min={0}
          value={acessorios.controlesExtrasQtd}
          onChange={(e) =>
            setAcessorios({
              ...acessorios,
              controlesExtrasQtd: Number(e.target.value) || 0
            })
          }
        />
      </div>

      <div className="botoes-footer">
        <button
          className="botao-secundario"
          onClick={() => setStep(7)}
        >
          « Voltar
        </button>
        <button
          className="botao-dourado"
          onClick={() => setStep(9)}
        >
          Continuar »
        </button>
      </div>
    </div>
  );

  const renderStep9 = () => (
    <div className="card">
      <h2>Incluir instalação oficial Rainha do Aço?</h2>
      <p className="descricao">
        Com nossa equipe própria, você garante alinhamento perfeito,
        funcionamento seguro e a Garantia Total de 8 anos no conjunto completo.
      </p>

      <div className="campo">
        <label>
          Deseja incluir instalação das portas fabricadas pela Rainha do Aço?
        </label>
        <div className="opcoes-inline">
          <button
            className={"chip " + (instalacao.incluir ? "ativo" : "")}
            onClick={() =>
              setInstalacao({ ...instalacao, incluir: true })
            }
          >
            Sim, quero com instalação
          </button>
          <button
            className={"chip " + (!instalacao.incluir ? "ativo" : "")}
            onClick={() =>
              setInstalacao({
                ...instalacao,
                incluir: false,
                cidade: ""
              })
            }
          >
            Não quero incluir instalação
          </button>
        </div>
      </div>

      {instalacao.incluir && (
        <>
          <div className="campo">
            <label>Cidade da instalação (obrigatório)</label>
            <input
              type="text"
              list="lista-cidades"
              value={instalacao.cidade}
              onChange={(e) =>
                setInstalacao({
                  ...instalacao,
                  cidade: e.target.value
                })
              }
              placeholder="Digite ou selecione a cidade"
            />
            <datalist id="lista-cidades">
              {Object.keys(CIDADES).map((nome) => (
                <option key={nome} value={nome} />
              ))}
            </datalist>
          </div>
          <p className="sub">
            Instalação por porta:{" "}
            <strong>
              Portas até 6m: {formatBRL(1500)} | Acima de 6m:{" "}
              {formatBRL(2500)}
            </strong>
          </p>
          <p className="sub">
            Taxa de deslocamento para {instalacao.cidade || "—"}:{" "}
            <strong>
              {instalacao.cidade && CIDADES[instalacao.cidade]
                ? formatBRL(CIDADES[instalacao.cidade])
                : "Informe a cidade"}
            </strong>
          </p>
        </>
      )}

      <div className="botoes-footer">
        <button
          className="botao-secundario"
          onClick={() => setStep(8)}
        >
          « Voltar
        </button>
        <button
          className="botao-dourado"
          onClick={() => setStep(10)}
        >
          Continuar »
        </button>
      </div>
    </div>
  );

  const renderStep10 = () => (
    <div className="card">
      <h2>Diferenciais exclusivos Rainha do Aço</h2>
      <p className="descricao">
        Antes de finalizar, veja o que torna sua porta diferente de tudo que o
        mercado oferece.
      </p>

      <div className="cards-diferenciais">
        <div className="card-dourado">
          <h3>AÇO GL GALVALUME – À PROVA DE FERRUGEM</h3>
          <p>
            Liga metálica de zinco, alumínio e silício, muito mais resistente à
            ferrugem, maresia e tempo do que o aço galvanizado comum.
          </p>
        </div>
        <div className="card-dourado">
          <h3>MOTOR TITANIUM FORCE – O MAIS POTENTE DA CATEGORIA</h3>
          <p>
            Engrenagens de cobre original, corpo em liga metálica reforçada e
            tecnologia alemã de precisão. Suporta uso intenso com vida útil até
            3x maior que motores comuns.
          </p>
        </div>
        <div className="card-dourado">
          <h3>CHAPA 18 – A MAIS FORTE DO MERCADO</h3>
          <p>
            Enquanto muitos usam chapa 22 (fina e frágil), aqui você recebe
            CHAPA 18 (1,20mm), cerca de 60% mais espessa: não amassa, não
            empena e dura por muitos anos.
          </p>
        </div>
        <div className="card-dourado">
          <h3>SISTEMAS DE SEGURANÇA AVANÇADA</h3>
          <p>
            Anti-vandalismo, anti-esmagamento e trava-antiqueda com bloqueio
            duplo e freio eletromecânico. Travas embutidas e invisíveis
            dispensam cadeado e inibem tentativas de arrombamento.
          </p>
        </div>
        <div className="card-dourado">
          <h3>GARANTIA REAL DE 8 ANOS</h3>
          <p>
            Garantia total de até 8 anos no conjunto completo com instalação
            oficial e plantão 24 horas para emergências, com equipe técnica
            própria.
          </p>
        </div>
      </div>

      <div className="botoes-footer">
        <button
          className="botao-secundario"
          onClick={() => setStep(9)}
        >
          « Voltar
        </button>
        <button
          className="botao-dourado"
          onClick={() => setStep(11)}
        >
          Continuar »
        </button>
      </div>
    </div>
  );

  const renderStep11 = () => (
    <div className="card">
      <h2>Resumo final do seu orçamento</h2>
      <p className="descricao">
        {cliente.nome
          ? `${cliente.nome}, este é o resumo do seu orçamento na Rainha do Aço 👑`
          : "Este é o resumo do seu orçamento na Rainha do Aço 👑"}
      </p>

      <div className="resumo-bloco">
        <h3>Informações gerais</h3>
        <p>
          <strong>Quantidade de portas:</strong> {quantidadePortas}
        </p>
        {instalacao.incluir ? (
          <>
            <p>
              <strong>Instalação:</strong> Incluída
            </p>
            <p>
              <strong>Cidade:</strong> {instalacao.cidade || "—"}
            </p>
            <p>
              <strong>Deslocamento:</strong>{" "}
              {formatBRL(calcularDeslocamento())}
            </p>
          </>
        ) : (
          <p>
            <strong>Instalação:</strong> Não incluída
          </p>
        )}
        <p>
          <strong>Retirada de portas usadas:</strong>{" "}
          {formatBRL(calcularRetiradaPortas())}
        </p>
      </div>

      <div className="resumo-portas">
        {portas.slice(0, quantidadePortas).map((p) => {
          const peso = calcularPesoPorta(p.altura, p.largura);
          const estrutura = calcularEstrutura(p);
          const kit = calcularKitSilence(p);
          const chapaPreco = calcularChapaPreco(p);
          const pinturaPreco = calcularPintura(p);
          const subtotal =
            chapaPreco +
            estrutura.tuboPreco +
            estrutura.soleiraPreco +
            estrutura.perfilUPreco +
            estrutura.tubo40Preco +
            kit.fitaPreco +
            kit.borrachaPreco +
            kit.travaPreco +
            pinturaPreco +
            (p.motorPreco || 0) +
            (p.retiradaAntiga ? 150 : 0);

          return (
            <div key={p.id} className="resumo-porta-card">
              <h3>Porta {p.id}</h3>
              <p>
                <strong>Medidas:</strong> {p.largura || "?"}m x{" "}
                {p.altura || "?"}m
              </p>
              <p>
                <strong>Peso estimado:</strong>{" "}
                {peso ? `${peso.toFixed(2)} kg` : "—"}
              </p>
              <p>
                <strong>Chapa:</strong>{" "}
                {p.chapaTipo === "fechada"
                  ? "Chapa meia-cana Galvalume 1,20mm FECHADA"
                  : p.chapaTipo === "perfurada"
                  ? "Chapa meia-cana Galvalume 1,20mm PERFURADA"
                  : "Não selecionada"}{" "}
                ({formatBRL(chapaPreco)})
              </p>
              <p>
                <strong>Motor:</strong>{" "}
                {p.motorModelo || "Não selecionado"} (
                {formatBRL(p.motorPreco || 0)})
              </p>
              <p>
                <strong>Estrutura:</strong> Tubo {estrutura.tuboTipo} (
                {formatBRL(estrutura.tuboPreco)}), Soleira (
                {formatBRL(estrutura.soleiraPreco)}),{" "}
                {estrutura.perfilUDescricao} (
                {formatBRL(estrutura.perfilUPreco)}), Tubo 40x40 (
                {formatBRL(estrutura.tubo40Preco)})
              </p>
              <p>
                <strong>Pintura:</strong>{" "}
                {p.pintura.tipo === "neutra"
                  ? "Eletrostática Preto/Branco/Cinza"
                  : p.pintura.tipo === "colorida"
                  ? "Eletrostática Colorida"
                  : "Sem pintura"}{" "}
                ({formatBRL(pinturaPreco)})
              </p>
              <p>
                <strong>Kit Steel Silence:</strong> Fita (
                {formatBRL(kit.fitaPreco)}), Borracha (
                {formatBRL(kit.borrachaPreco)}), Trava-lâmina (
                {formatBRL(kit.travaPreco)})
              </p>
              {p.retiradaAntiga && (
                <p>
                  <strong>Retirada porta antiga:</strong>{" "}
                  {formatBRL(150)}
                </p>
              )}
              <p className="subtotal">
                <strong>Subtotal desta porta:</strong>{" "}
                {formatBRL(subtotal)}
              </p>
            </div>
          );
        })}
      </div>

      <div className="resumo-totais">
        <h3>Totais do orçamento</h3>
        <p>
          <strong>Materiais:</strong>{" "}
          {formatBRL(resumo.totalMateriais)}
        </p>
        <p>
          <strong>Instalação:</strong>{" "}
          {formatBRL(resumo.valorInstalacao)}
        </p>
        <p>
          <strong>Deslocamento:</strong>{" "}
          {formatBRL(resumo.deslocamento)}
        </p>
        <p>
          <strong>Retirada de portas antigas:</strong>{" "}
          {formatBRL(resumo.retirada)}
        </p>
        <p>
          <strong>Acessórios opcionais:</strong>{" "}
          {formatBRL(resumo.totalAcessorios)}
        </p>
        <hr />
        <p>
          <strong>TOTAL À VISTA:</strong>{" "}
          {formatBRL(resumo.totalAvista)}
        </p>
        <p>
          <strong>TOTAL PARCELADO (até 10x):</strong>{" "}
          {formatBRL(resumo.totalParcelado)}{" "}
          <span className="detalhe">
            (inclui 10% de taxa da maquininha)
          </span>
        </p>
        <p className="sub">
          Prazo de entrega estimado: <strong>7 a 10 dias úteis</strong>.
        </p>
      </div>

      <div className="acoes-finais">
        <button
          className="botao-dourado grande"
          onClick={enviarParaWhatsapp}
        >
          Finalizar orçamento e receber no meu WhatsApp
        </button>

        <button
          className="botao-branco"
          onClick={() => window.print()}
        >
          Salvar em PDF
        </button>
      </div>

      <div className="botoes-footer">
        <button
          className="botao-secundario"
          onClick={() => setStep(10)}
        >
          « Voltar
        </button>
      </div>
    </div>
  );

  const renderStep12 = () => (
    <div className="card">
      <h2>Orçamento enviado com sucesso! 🎉</h2>
      <p className="descricao">
        Abrimos a conversa de WhatsApp com a sua proposta pronta para envio.
        Você também pode falar diretamente com a nossa equipe pelo número{" "}
        <strong>(27) 99781-8436</strong>.
      </p>
      <p className="descricao">
        Se preferir, confira suas conversas recentes no WhatsApp para revisar o
        orçamento.
      </p>

      <div className="botoes-footer">
        <button
          className="botao-dourado"
          onClick={() => {
            setStep(1);
          }}
        >
          Fazer um novo orçamento
        </button>
        <a
          className="botao-preto-outline"
          href="https://wa.me/5527997818436"
          target="_blank"
          rel="noreferrer"
        >
          Falar com um especialista
        </a>
      </div>
    </div>
  );

  return (
    <div className="app">
      <div className="container">
        <header className="topo">
          <div className="marca">RAINHA DO AÇO</div>
          <div className="selo">
            TECNOLOGIA ALEMÃ • PADRÃO INTERNACIONAL
          </div>
        </header>

        <div className="steps-indicador">
          <span className="step-badge">
            Etapa {step === 0 ? "0" : step === 12 ? "12" : step}/12
          </span>
        </div>

        {step === 0 && renderStep0()}
        {step === 1 && renderStep1()}
        {step === 2 && renderStep2()}
        {step === 3 && renderStep3()}
        {step === 4 && renderStep4()}
        {step === 5 && renderStep5()}
        {step === 6 && renderStep6()}
        {step === 7 && renderStep7()}
        {step === 8 && renderStep8()}
        {step === 9 && renderStep9()}
        {step === 10 && renderStep10()}
        {step === 11 && renderStep11()}
        {step === 12 && renderStep12()}
      </div>
    </div>
  );
}

export default App;
