(function(){
  const displayEl = document.getElementById('display');
  const badgeEl = document.getElementById('verifyBadge');
  const verifyTextEl = document.getElementById('verifyText');

  let current = '0';
  let stored = null;
  let operator = null;
  let overwrite = true;
  let steps = [];

  function formatNumber(n){
    if (n === null || n === undefined || !isFinite(n)) return 'Error';
    if (n === 0) return '0';
    let s = n.toPrecision(12);
    if (s.indexOf('e') === -1 && s.indexOf('E') === -1){
      if (s.indexOf('.') !== -1){
        s = s.replace(/0+$/,'').replace(/\.$/,'');
      }
    } else {
      let num = Number(s);
      s = num.toString();
    }
    return s;
  }

  function updateDisplay(){
    displayEl.textContent = current;
  }

  function hideBadge(){
    badgeEl.classList.remove('show');
    badgeEl.classList.remove('spin');
  }

  function showBadge(target){
    verifyTextEl.textContent = 'Exact — back to ' + formatNumber(target);
    badgeEl.classList.remove('spin');
    void badgeEl.offsetWidth;
    badgeEl.classList.add('show');
    badgeEl.classList.add('spin');
  }

  function checkReversal(){
    const n = steps.length;
    if (n < 2){ hideBadge(); return; }
    const last = steps[n-1];
    const prev = steps[n-2];
    if (last.op === '×' && prev.op === '÷' && Math.abs(last.operand - prev.operand) < 1e-9){
      const target = prev.before;
      const tol = Math.max(1e-6, Math.abs(target) * 1e-9);
      if (Math.abs(last.after - target) < tol){
        showBadge(target);
        return;
      }
    }
    hideBadge();
  }

  function calculate(a, b, op){
    switch(op){
      case '+': return a + b;
      case '−': return a - b;
      case '×': return a * b;
      case '÷': return b === 0 ? NaN : a / b;
      default: return b;
    }
  }

  function inputDigit(d){
    if (overwrite){
      current = (d === '0') ? '0' : d;
      overwrite = false;
    } else {
      if (current === '0') current = d;
      else current += d;
    }
    updateDisplay();
  }

  function inputDecimal(){
    if (overwrite){
      current = '0.';
      overwrite = false;
    } else if (current.indexOf('.') === -1){
      current += '.';
    }
    updateDisplay();
  }

  function toggleSign(){
    if (current === '0') return;
    current = current.startsWith('-') ? current.slice(1) : ('-' + current);
    updateDisplay();
  }

  function percent(){
    const v = parseFloat(current) / 100;
    current = formatNumber(v);
    overwrite = false;
    updateDisplay();
  }

  function clearAll(){
    current = '0'; stored = null; operator = null; overwrite = true; steps = [];
    hideBadge();
    updateDisplay();
  }

  function backspace(){
    if (overwrite) return;
    current = current.slice(0, -1);
    if (current === '' || current === '-') current = '0';
    updateDisplay();
  }

  function finishError(){
    current = 'Error';
    stored = null;
    operator = null;
    overwrite = true;
    steps = [];
    hideBadge();
    updateDisplay();
  }

  function applyOperator(nextOp){
    const inputValue = parseFloat(current);
    if (stored === null){
      stored = inputValue;
    } else if (operator && !overwrite){
      const before = stored;
      const result = calculate(stored, inputValue, operator);
      if (!isFinite(result)){ finishError(); return; }
      steps.push({ op: operator, operand: inputValue, before: before, after: result });
      checkReversal();
      stored = result;
      current = formatNumber(result);
    }
    operator = nextOp;
    overwrite = true;
    updateDisplay();
  }

  function equals(){
    if (operator === null || overwrite) return;
    const inputValue = parseFloat(current);
    const before = stored;
    const result = calculate(stored, inputValue, operator);
    if (!isFinite(result)){ finishError(); return; }
    steps.push({ op: operator, operand: inputValue, before: before, after: result });
    checkReversal();
    stored = result;
    current = formatNumber(result);
    operator = null;
    overwrite = true;
    updateDisplay();
  }

  document.getElementById('keypad').addEventListener('click', function(e){
    const btn = e.target.closest('button.key');
    if (!btn) return;
    const action = btn.dataset.action;
    if (action === 'digit') inputDigit(btn.dataset.digit);
    else if (action === 'decimal') inputDecimal();
    else if (action === 'op') applyOperator(btn.dataset.op);
    else if (action === 'equals') equals();
    else if (action === 'clear') clearAll();
    else if (action === 'back') backspace();
    else if (action === 'sign') toggleSign();
    else if (action === 'percent') percent();
  });

  window.addEventListener('keydown', function(e){
    if (e.key >= '0' && e.key <= '9') inputDigit(e.key);
    else if (e.key === '.') inputDecimal();
    else if (e.key === '+') applyOperator('+');
    else if (e.key === '-') applyOperator('−');
    else if (e.key === '*') applyOperator('×');
    else if (e.key === '/') { e.preventDefault(); applyOperator('÷'); }
    else if (e.key === 'Enter' || e.key === '=') equals();
    else if (e.key === 'Backspace') backspace();
    else if (e.key === 'Escape') clearAll();
  });

  updateDisplay();
})();
