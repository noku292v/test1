class LottoDisplay extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        @layer components {
          .lotto-numbers {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 1rem;
            margin-block-end: 2.5rem;
          }

          .number {
            display: grid;
            place-content: center;
            width: 4rem;
            height: 4rem;
            border-radius: 50%;
            background-color: oklch(85% 0.1 260);
            font-size: 1.5rem;
            font-weight: bold;
            color: oklch(25% 0.1 260);
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            animation: pop-in 0.5s ease-out forwards;
            transform: scale(0);
          }

          @keyframes pop-in {
            to {
              transform: scale(1);
            }
          }

          .number:nth-child(1) { background-color: oklch(85% 0.1 30); animation-delay: 0.1s; }
          .number:nth-child(2) { background-color: oklch(85% 0.1 90); animation-delay: 0.2s; }
          .number:nth-child(3) { background-color: oklch(85% 0.1 150); animation-delay: 0.3s; }
          .number:nth-child(4) { background-color: oklch(85% 0.1 210); animation-delay: 0.4s; }
          .number:nth-child(5) { background-color: oklch(85% 0.1 270); animation-delay: 0.5s; }
          .number:nth-child(6) { background-color: oklch(85% 0.1 330); animation-delay: 0.6s; }
        }
      </style>
      <div class="lotto-numbers">
        <span class="number"></span>
        <span class="number"></span>
        <span class="number"></span>
        <span class="number"></span>
        <span class="number"></span>
        <span class="number"></span>
      </div>
    `;
  }

  generateNumbers() {
    const numbers = new Set();
    while (numbers.size < 6) {
      const randomNumber = Math.floor(Math.random() * 45) + 1;
      numbers.add(randomNumber);
    }
    const sortedNumbers = Array.from(numbers).sort((a, b) => a - b);
    this.displayNumbers(sortedNumbers);
  }

  displayNumbers(numbers) {
    const numberSpans = this.shadowRoot.querySelectorAll('.number');
    numberSpans.forEach((span, index) => {
      span.textContent = numbers[index] || '';
    });
  }
}

customElements.define('lotto-display', LottoDisplay);

document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('generate-btn');
    const lottoDisplay = document.querySelector('lotto-display');

    generateBtn.addEventListener('click', () => {
        lottoDisplay.generateNumbers();
    });

    // Initial generation
    lottoDisplay.generateNumbers();
});
