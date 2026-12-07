import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INITIAL_BALANCE,
  PROGRAMMED_STAGES,
  SUPPORT_RESOURCES,
  TOTAL_STAGES,
  advanceStage,
  createInitialSession,
  finishSession,
  formatBRL,
  getBalanceHistory,
  getCurrentBalance,
  getFamilyExpensesImpact,
  getNetDelta,
  getNetLoss,
  getNetPercentage,
  resetSession,
  startSession,
} from './simulation';

test('initial state begins at R$ 1.000,00 fictitious balance and 0 net loss', () => {
  const session = createInitialSession();
  assert.equal(session.phase, 'title');
  assert.equal(session.completedStages, 0);
  assert.equal(getCurrentBalance(session.completedStages), INITIAL_BALANCE);
  assert.equal(getNetDelta(session.completedStages), 0);
  assert.equal(getNetLoss(session.completedStages), 0);
  assert.equal(getNetPercentage(session.completedStages), 0);
});

test('autostart starts immediately in playing phase', () => {
  const session = createInitialSession(true);
  assert.equal(session.phase, 'playing');
  assert.equal(session.completedStages, 0);
});

test('programmed 6-stage trajectory matches arithmetic and ends at R$ 280 (-R$ 720 / -72%)', () => {
  assert.equal(PROGRAMMED_STAGES.length, TOTAL_STAGES);

  let runningBalance = INITIAL_BALANCE;
  for (const stage of PROGRAMMED_STAGES) {
    assert.equal(stage.payout - stage.wager, stage.netChange);
    runningBalance += stage.netChange;
    assert.equal(runningBalance, stage.balanceAfter);
  }

  assert.deepEqual(getBalanceHistory(TOTAL_STAGES), [1000, 1120, 1200, 950, 730, 480, 280]);
  assert.equal(getCurrentBalance(TOTAL_STAGES), 280);
  assert.equal(getNetDelta(TOTAL_STAGES), -720);
  assert.equal(getNetLoss(TOTAL_STAGES), 720);
  assert.equal(getNetPercentage(TOTAL_STAGES), -72);
});

test('losing stages never display deceptive near-misses (all 3 symbols are distinct)', () => {
  for (const stage of PROGRAMMED_STAGES) {
    if (stage.outcomeType === 'loss') {
      const unique = new Set(stage.reels);
      assert.equal(
        unique.size,
        3,
        `Stage ${stage.stageNumber} must have 3 distinct symbols to avoid near-miss bias`
      );
    }
  }
});

test('advancing past stage 6 cleanly transitions to summary and stays finite', () => {
  let session = startSession(createInitialSession());
  for (let i = 1; i <= TOTAL_STAGES; i++) {
    session = advanceStage(session);
    assert.equal(session.completedStages, i);
    assert.equal(session.phase, 'playing');
  }
  // One more advance moves to summary without adding a 7th stage
  session = advanceStage(session);
  assert.equal(session.phase, 'summary');
  assert.equal(session.completedStages, TOTAL_STAGES);
  assert.equal(session.endedEarly, false);
});

test('early exit freezes exact stage, balance, and endedEarly flag, and reset clears state', () => {
  let session = startSession(createInitialSession());
  session = advanceStage(session); // stage 1 -> 1120
  session = advanceStage(session); // stage 2 -> 1200
  session = advanceStage(session); // stage 3 -> 950 (-50 loss)
  session = finishSession(session);

  assert.equal(session.phase, 'summary');
  assert.equal(session.endedEarly, true);
  assert.equal(session.completedStages, 3);
  assert.equal(getCurrentBalance(session.completedStages), 950);
  assert.equal(getNetLoss(session.completedStages), 50);
  assert.deepEqual(getBalanceHistory(session.completedStages), [1000, 1120, 1200, 950]);

  const restarted = resetSession();
  assert.equal(restarted.phase, 'playing');
  assert.equal(restarted.completedStages, 0);
  assert.equal(restarted.endedEarly, false);
});

test('family expenses include all 5 mandatory household categories', () => {
  const fullImpact = getFamilyExpensesImpact(720);
  assert.equal(fullImpact.isProjectedReference, false);
  assert.equal(fullImpact.referenceAmount, 720);
  const labels = fullImpact.items.map((i) => i.label);
  assert.deepEqual(labels, [
    'Compra do supermercado',
    'Conta de energia',
    'Escola dos filhos',
    'Aluguel',
    'Medicamentos',
  ]);

  // Stopping early with 0 loss still projects the full R$ 720 educational reference
  const earlyImpact = getFamilyExpensesImpact(0);
  assert.equal(earlyImpact.isProjectedReference, true);
  assert.equal(earlyImpact.referenceAmount, 720);
});

test('currency formatting and support resources are well-formed', () => {
  assert.equal(formatBRL(1000), 'R$ 1.000,00');
  assert.equal(formatBRL(-720), '- R$ 720,00');
  assert.equal(formatBRL(120, true), '+ R$ 120,00');
  assert.ok(SUPPORT_RESOURCES.length >= 4);
});
