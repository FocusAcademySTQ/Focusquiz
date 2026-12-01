(() => {
  const operation = (left, op, right) => ({ left, op, right });
  const precedence = { '+': 1, '−': 1, '×': 2, '÷': 2 };

  const lessons = [
    {
      title: 'Sumes i restes',
      rule: 'La suma i la resta tenen la mateixa prioritat. Resol-les d’esquerra a dreta.',
      example: operation(operation(12, '−', 5), '+', 3),
      steps: ['12 − 5 = 7', '7 + 3 = 10'],
    },
    {
      title: 'Multiplicacions i divisions',
      rule: 'Abans de sumar o restar, resol les multiplicacions i les divisions. Si tenen la mateixa prioritat, ves d’esquerra a dreta.',
      example: operation(4, '+', operation(3, '×', 2)),
      steps: ['3 × 2 = 6', '4 + 6 = 10'],
    },
    {
      title: 'Parèntesis',
      rule: 'Resol primer el que hi ha dins dels parèntesis. Després, aplica l’ordre habitual a la resta de l’expressió.',
      example: operation(operation(4, '+', 3), '×', 2),
      steps: ['4 + 3 = 7', '7 × 2 = 14'],
    },
    {
      title: 'Expressions de diversos passos',
      rule: 'Comença pels parèntesis. Després, fes les multiplicacions i les divisions, i acaba amb les sumes i les restes. Entre operacions de la mateixa prioritat, ves d’esquerra a dreta.',
      example: operation(operation(18, '÷', operation(2, '+', 4)), '+', operation(3, '×', 2)),
      steps: ['2 + 4 = 6', '18 ÷ 6 = 3', '3 × 2 = 6', '3 + 6 = 9'],
    },
  ];

  const randomInt = (min, max) => min + Math.floor(Math.random() * (max - min + 1));

  function format(expression, parentPrecedence = 0, onRight = false) {
    if (typeof expression === 'number') return expression < 0 ? `(−${-expression})` : String(expression);
    const { left, op, right } = expression;
    const rank = precedence[op];
    const text = `${format(left, rank)} ${op} ${format(right, rank, true)}`;
    return rank < parentPrecedence || (onRight && rank === parentPrecedence) ? `(${text})` : text;
  }

  function solve(expression, steps) {
    if (typeof expression === 'number') return expression;
    const { left, op, right } = expression;
    const a = solve(left, steps);
    const b = solve(right, steps);
    let result;
    switch (op) {
      case '+': result = a + b; break;
      case '−': result = a - b; break;
      case '×': result = a * b; break;
      case '÷': result = a / b; break;
    }
    steps.push({ expression, result });
    return result;
  }

  function makeExpression(level, allowNeg) {
    const number = max => randomInt(allowNeg ? -max : 1, max);
    const addOrSubtract = () => randomInt(0, 1) ? '+' : '−';
    if (level === 1) {
      return operation(operation(number(20), addOrSubtract(), number(10)), addOrSubtract(), number(10));
    }
    if (level === 2) {
      if (randomInt(0, 1)) return operation(number(20), addOrSubtract(), operation(number(6), '×', number(6)));
      const divisor = randomInt(2, 8);
      return operation(operation(divisor * number(8), '÷', divisor), addOrSubtract(), number(12));
    }
    if (level === 3) {
      if (randomInt(0, 1)) return operation(operation(number(15), addOrSubtract(), number(9)), '×', number(7));
      return operation(number(20), addOrSubtract(), operation(number(12), addOrSubtract(), number(10)));
    }
    if (randomInt(0, 1)) {
      const divisor = randomInt(2, 8);
      return operation(
        operation(operation(number(15), addOrSubtract(), number(8)), '×', number(7)),
        addOrSubtract(),
        operation(divisor * number(8), '÷', divisor),
      );
    }
    const a = randomInt(2, 6);
    const b = randomInt(2, 6);
    return operation(
      operation((a + b) * number(9), '÷', operation(a, '+', b)),
      addOrSubtract(),
      operation(number(8), '×', number(8)),
    );
  }

  function shuffle(items) {
    for (let index = items.length - 1; index > 0; index--) {
      const other = randomInt(0, index);
      [items[index], items[other]] = [items[other], items[index]];
    }
    return items;
  }

  function gen(level, options = {}, askFirst = randomInt(0, 1) === 0) {
    const lesson = lessons[level - 1] || lessons[0];
    let expression, steps, result;
    for (let attempt = 0; attempt < 40; attempt++) {
      steps = [];
      expression = makeExpression(level, options.allowNeg);
      result = solve(expression, steps);
      if (options.allowNegResult || steps.every(step => step.result >= 0)) break;
    }
    if (!options.allowNegResult && steps.some(step => step.result < 0)) {
      steps = [];
      expression = lesson.example;
      result = solve(expression, steps);
    }

    const first = steps[0];
    const firstOperation = format(first.expression);
    const text = format(expression);
    const question = {
      type: 'combined-operations',
      text: `${askFirst ? 'Quina operació faries primer?' : 'Quin és el resultat?'}<br>${text}`,
      answer: askFirst ? firstOperation : result,
      meta: { firstStep: askFirst ? `Comença per ${firstOperation}.` : `Comença per ${firstOperation} = ${first.result}.` },
    };
    if (askFirst) question.options = shuffle([...new Set(steps.map(step => format(step.expression)))]);
    return question;
  }

  const config = {
    render(levelSelect) {
      const panel = document.createElement('div');
      panel.innerHTML = `
        <section class="reading-card" aria-labelledby="combined-lesson-title">
          <h3 id="combined-lesson-title" style="margin:0"></h3>
          <p data-rule style="margin:0"></p>
          <div class="reading-card__passage">
            <strong data-example></strong>
            <ol data-steps style="margin-bottom:0"></ol>
          </div>
        </section>
        <div class="section-title">Opcions d’operacions combinades</div>
        <div class="controls">
          <label class="toggle"><input class="check" type="checkbox" id="combined-allow-neg"> Permetre nombres negatius</label>
          <label class="toggle"><input class="check" type="checkbox" id="combined-allow-neg-result"> Permetre resultats negatius</label>
        </div>`;
      const update = () => {
        const { title, rule, example, steps } = lessons[Number(levelSelect.value) - 1] || lessons[0];
        panel.querySelector('#combined-lesson-title').textContent = title;
        panel.querySelector('[data-rule]').textContent = rule;
        panel.querySelector('[data-example]').textContent = `Exemple · ${format(example)}`;
        panel.querySelector('[data-steps]').replaceChildren(...steps.map(step => {
          const item = document.createElement('li');
          item.textContent = step;
          return item;
        }));
      };
      levelSelect.onchange = update;
      update();
      return panel;
    },
    collect() {
      return {
        allowNeg: document.getElementById('combined-allow-neg').checked,
        allowNegResult: document.getElementById('combined-allow-neg-result').checked,
      };
    },
  };

  window.addModules([{
    id: 'combined-operations',
    name: 'Operacions combinades',
    desc: 'Aprèn l’ordre de les operacions amb exemples resolts i quatre nivells.',
    category: 'math',
    gen,
    generateQuestions(level, count, options) {
      const startsWithFirst = randomInt(0, 1) === 0;
      return Array.from({ length: count }, (_, index) =>
        gen(level, options, (index % 2 === 0) === startsWithFirst)
      );
    },
    config,
  }]);
})();
