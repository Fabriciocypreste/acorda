export type SymbolId =
  | 'envelope'
  | 'trevo'
  | 'moedas'
  | 'coroa'
  | 'sino'
  | 'diamante'
  | 'dado'
  | 'melancia'
  | 'saco';

export interface SymbolSpriteDef {
  id: SymbolId;
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

/**
 * Exact non-transparent bounding boxes measured on /assets/aistudio/simbolos_391e076a.png (1254x1254).
 */
export const SYMBOL_SPRITES: Record<SymbolId, SymbolSpriteDef> = {
  envelope: { id: 'envelope', label: 'Envelope da pata', x: 65, y: 63, w: 352, h: 357 },
  trevo: { id: 'trevo', label: 'Trevo de quatro folhas', x: 449, y: 67, w: 330, h: 335 },
  moedas: { id: 'moedas', label: 'Moedas douradas', x: 830, y: 94, w: 348, h: 313 },
  coroa: { id: 'coroa', label: 'Coroa dourada', x: 45, y: 433, w: 384, h: 338 },
  sino: { id: 'sino', label: 'Sino dourado', x: 456, y: 436, w: 341, h: 328 },
  diamante: { id: 'diamante', label: 'Diamante roxo', x: 828, y: 470, w: 344, h: 291 },
  dado: { id: 'dado', label: 'Dado vermelho', x: 70, y: 807, w: 307, h: 355 },
  melancia: { id: 'melancia', label: 'Melancia', x: 413, y: 836, w: 367, h: 320 },
  saco: { id: 'saco', label: 'Saco de moedas', x: 811, y: 776, w: 380, h: 385 },
};

export const INITIAL_BALANCE = 1000;
export const TOTAL_STAGES = 6;

export interface SimulationStage {
  stageNumber: number;
  title: string;
  wager: number;
  payout: number;
  netChange: number;
  balanceAfter: number;
  reels: [SymbolId, SymbolId, SymbolId];
  outcomeType: 'gain' | 'loss';
  scenarioLine: string;
  factualNote: string;
}

/**
 * Explicitly programmed finite 6-stage educational trajectory.
 * Demonstrates temporary initial gains followed by realistic cumulative losses
 * without random gambling loops or deceptive near-misses.
 */
export const PROGRAMMED_STAGES: readonly SimulationStage[] = [
  {
    stageNumber: 1,
    title: 'Primeiro ganho (programado)',
    wager: 100,
    payout: 220,
    netChange: 120,
    balanceAfter: 1120,
    reels: ['trevo', 'trevo', 'trevo'],
    outcomeType: 'gain',
    scenarioLine: 'Aposta simulada de R$ 100,00 com retorno programado de R$ 220,00.',
    factualNote: 'Trajetória programada: ganhos iniciais criam sensação de facilidade.',
  },
  {
    stageNumber: 2,
    title: 'Aumento de confiança',
    wager: 150,
    payout: 230,
    netChange: 80,
    balanceAfter: 1200,
    reels: ['moedas', 'coroa', 'moedas'],
    outcomeType: 'gain',
    scenarioLine: 'Aposta simulada de R$ 150,00 com retorno programado de R$ 230,00.',
    factualNote: 'Trajetória programada: ganhos temporários estimulam apostas maiores.',
  },
  {
    stageNumber: 3,
    title: 'Virada do saldo',
    wager: 250,
    payout: 0,
    netChange: -250,
    balanceAfter: 950,
    reels: ['dado', 'melancia', 'sino'],
    outcomeType: 'loss',
    scenarioLine: 'Aposta simulada de R$ 250,00 sem retorno nesta etapa.',
    factualNote: 'Trajetória programada: uma perda já devolve o ganho anterior e inicia o prejuízo.',
  },
  {
    stageNumber: 4,
    title: 'Tentativa de recuperar',
    wager: 250,
    payout: 30,
    netChange: -220,
    balanceAfter: 730,
    reels: ['envelope', 'diamante', 'dado'],
    outcomeType: 'loss',
    scenarioLine: 'Aposta simulada de R$ 250,00 com retorno parcial de R$ 30,00.',
    factualNote: 'Trajetória programada: tentar recuperar o valor perdido amplia o prejuízo.',
  },
  {
    stageNumber: 5,
    title: 'Perdas acumuladas',
    wager: 250,
    payout: 0,
    netChange: -250,
    balanceAfter: 480,
    reels: ['sino', 'melancia', 'saco'],
    outcomeType: 'loss',
    scenarioLine: 'Aposta simulada de R$ 250,00 sem retorno nesta etapa.',
    factualNote: 'Trajetória programada: no acumulado, a vantagem matemática permanece na plataforma.',
  },
  {
    stageNumber: 6,
    title: 'Encerramento da demonstração',
    wager: 200,
    payout: 0,
    netChange: -200,
    balanceAfter: 280,
    reels: ['diamante', 'dado', 'envelope'],
    outcomeType: 'loss',
    scenarioLine: 'Aposta simulada final de R$ 200,00 sem retorno.',
    factualNote: 'Demonstração finita concluída: de R$ 1.000,00 fictícios, restaram R$ 280,00.',
  },
] as const;

export type ScreenPhase = 'title' | 'playing' | 'summary';

export interface GameSessionState {
  phase: ScreenPhase;
  completedStages: number; // 0 to 6
  endedEarly: boolean;
}

export function createInitialSession(autostart = false): GameSessionState {
  return {
    phase: autostart ? 'playing' : 'title',
    completedStages: 0,
    endedEarly: false,
  };
}

export function startSession(state: GameSessionState): GameSessionState {
  return {
    ...state,
    phase: 'playing',
    completedStages: 0,
    endedEarly: false,
  };
}

export function advanceStage(state: GameSessionState): GameSessionState {
  if (state.phase !== 'playing') {
    return state;
  }
  if (state.completedStages >= TOTAL_STAGES) {
    return {
      ...state,
      phase: 'summary',
      endedEarly: false,
    };
  }
  return {
    ...state,
    completedStages: state.completedStages + 1,
  };
}

export function finishSession(state: GameSessionState): GameSessionState {
  return {
    ...state,
    phase: 'summary',
    endedEarly: state.completedStages < TOTAL_STAGES,
  };
}

export function resetSession(): GameSessionState {
  return {
    phase: 'playing',
    completedStages: 0,
    endedEarly: false,
  };
}

export function getActiveStage(completedStages: number): SimulationStage | null {
  if (completedStages <= 0 || completedStages > TOTAL_STAGES) {
    return null;
  }
  return PROGRAMMED_STAGES[completedStages - 1];
}

export function getNextStage(completedStages: number): SimulationStage | null {
  if (completedStages < 0 || completedStages >= TOTAL_STAGES) {
    return null;
  }
  return PROGRAMMED_STAGES[completedStages];
}

export function getCurrentBalance(completedStages: number): number {
  const stage = getActiveStage(completedStages);
  return stage ? stage.balanceAfter : INITIAL_BALANCE;
}

/**
 * Positive number represents temporary gain above initial balance;
 * negative number represents net fictitious loss.
 */
export function getNetDelta(completedStages: number): number {
  return getCurrentBalance(completedStages) - INITIAL_BALANCE;
}

/**
 * Always >= 0. Represents the net fictitious loss relative to R$ 1.000,00 initial balance.
 */
export function getNetLoss(completedStages: number): number {
  const delta = getNetDelta(completedStages);
  return delta < 0 ? Math.abs(delta) : 0;
}

/**
 * Net change percentage relative to initial balance (e.g. -72 for -R$ 720,00).
 */
export function getNetPercentage(completedStages: number): number {
  return Math.round((getNetDelta(completedStages) / INITIAL_BALANCE) * 100);
}

/**
 * Returns the sequence of balance points from start (stage 0) up to completedStages.
 */
export function getBalanceHistory(completedStages: number): number[] {
  const clamped = Math.max(0, Math.min(TOTAL_STAGES, completedStages));
  const points = [INITIAL_BALANCE];
  for (let i = 0; i < clamped; i++) {
    points.push(PROGRAMMED_STAGES[i].balanceAfter);
  }
  return points;
}

export type ExpenseIconKey = 'market' | 'energy' | 'school' | 'rent' | 'medicine';

export interface FamilyExpenseItem {
  id: ExpenseIconKey;
  label: string;
  referenceCost: number;
  impactDetail: string;
}

/**
 * Relates the fictitious loss (or full programmed reference loss of R$ 720 when the user stopped early)
 * to the 5 mandatory family expenses.
 */
export function getFamilyExpensesImpact(netLoss: number): {
  referenceAmount: number;
  isProjectedReference: boolean;
  items: FamilyExpenseItem[];
} {
  const isProjectedReference = netLoss === 0;
  const referenceAmount = isProjectedReference ? 720 : netLoss;

  const pct = (cost: number) => Math.min(100, Math.round((referenceAmount / cost) * 100));

  const items: FamilyExpenseItem[] = [
    {
      id: 'market',
      label: 'Compra do supermercado',
      referenceCost: 450,
      impactDetail:
        referenceAmount >= 450
          ? 'Cobre 1 compra essencial da casa'
          : `Equivale a ${pct(450)}% da compra essencial`,
    },
    {
      id: 'energy',
      label: 'Conta de energia',
      referenceCost: 180,
      impactDetail:
        referenceAmount >= 360
          ? `Paga até ${Math.floor(referenceAmount / 180)} meses de energia`
          : `Equivale a ${pct(180)}% da conta de energia`,
    },
    {
      id: 'school',
      label: 'Escola dos filhos',
      referenceCost: 350,
      impactDetail:
        referenceAmount >= 350
          ? 'Ajuda no material ou mensalidade escolar'
          : `Equivale a ${pct(350)}% das despesas escolares`,
    },
    {
      id: 'rent',
      label: 'Aluguel',
      referenceCost: 1000,
      impactDetail: `Representa ${pct(1000)}% de um aluguel popular`,
    },
    {
      id: 'medicine',
      label: 'Medicamentos',
      referenceCost: 160,
      impactDetail:
        referenceAmount >= 160
          ? 'Garante remédios de uso contínuo da família'
          : `Equivale a ${pct(160)}% de uma compra na farmácia`,
    },
  ];

  return { referenceAmount, isProjectedReference, items };
}

export function formatBRL(value: number, showSign = false): string {
  const abs = Math.abs(value);
  const formatted = abs.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  if (value < 0) {
    return `- R$ ${formatted}`;
  }
  if (showSign && value > 0) {
    return `+ R$ ${formatted}`;
  }
  return `R$ ${formatted}`;
}

export interface SupportResource {
  name: string;
  channel: string;
  description: string;
  availability: string;
}

export const SUPPORT_RESOURCES: readonly SupportResource[] = [
  {
    name: 'CAPS / Rede SUS de Vila Velha',
    channel: 'Unidade Básica de Saúde ou CAPS mais próximo',
    description:
      'Atendimento gratuito e sigiloso em saúde mental pelo SUS, com acolhimento multiprofissional para dependência em apostas.',
    availability: 'Gratuito pelo SUS',
  },
  {
    name: 'CVV — Centro de Valorização da Vida',
    channel: 'Ligue 188 ou acesse cvv.org.br',
    description:
      'Apoio emocional voluntário e sigiloso para momentos de angústia, sobrecarga ou sofrimento psíquico.',
    availability: '24 horas · Gratuito',
  },
  {
    name: 'Disque Saúde — Ministério da Saúde',
    channel: 'Ligue 136',
    description:
      'Orientações sobre a Rede de Atenção Psicossocial (RAPS) e serviços públicos de saúde mental na sua região.',
    availability: 'Gratuito · Nacional',
  },
  {
    name: 'Jogadores Anônimos (JA Brasil)',
    channel: 'jogadoresanonimos.com.br',
    description:
      'Grupos de apoio mútuo gratuitos, presenciais e online, voltados à recuperação de pessoas afetadas pelo jogo compulsivo.',
    availability: 'Gratuito · Sigiloso',
  },
  {
    name: 'PRO-AMJO (IPq-HCFMUSP)',
    channel: 'Programa Ambulatorial do Jogo',
    description:
      'Referência nacional em pesquisa, orientação clínica e material informativo sobre transtorno do jogo.',
    availability: 'Orientação especializada',
  },
] as const;
