const randomWalk = {
    id: 'random-walk-down-wall-street',
    title: 'A Random Walk Down Wall Street',
    subtitle: 'Burton G. Malkiel',
    href: '/readings/random-walk-down-wall-street',
    tags: ['Investing', 'Statistics'],
    heroImage: '/RandomWStreet.jpg', // Add hero image path for this book
    gallery: [
      { src: '/randomwalk/random-walk-sim.png', caption: 'My Excel simulation: cumulative averages of 100 random-walk return paths converge to the same mean' },
      { src: '/randomwalk/diversification-sim.png', caption: 'My MATLAB simulation: portfolio variance falls fast, then flattens, as holdings are added' },
    ],
    blocks: {
      overviewText: ' ',
      review:
        'I read this while taking ENGS 93: Engineering Statistics at Dartmouth in Fall 2025, and I wrote my course essay on where the two meet. Malkiel argues that short-term prices are close to unpredictable, so the investor who wins is the one who designs a system that performs well under uncertainty: start early, stay consistent, diversify, and keep your own biases out of it. I rebuilt several of his arguments as simulations in Excel, MATLAB and JMP to check them.',
      quotes: [
        'No one person or institution consistently knows more than the market.',
        'The correct holding period for the stock market is forever.',
      ],
      keyIdeas: [
        'Random walk: if price changes are independent with drift μ and variance σ², uncertainty grows only with √t, so volatility dominates the short term and fades over long horizons.',
        'Consistency beats cleverness: in my Excel model, $1,000 a year at 7% grows to about $14,800 after 10 years and $101,000 after 30. Time, not timing, drives the result.',
        'Diversification is variance reduction: with correlation below 1, portfolio variance is less than the weighted average of the parts, with sharply diminishing returns as holdings are added.',
        'Behavioral biases act like statistical errors: overconfidence understates variance, herding raises correlation, and loss aversion skews the loss function.',
        'In my JMP Monte Carlo comparison with the same 7% mean return, index investing ended with the highest average ($18,400 vs $16,100 for stock picking and $14,400 for day trading) and the narrowest spread.',
      ],
      who: [],
      bibliography: [
        { k: 'Author', v: 'Burton G. Malkiel' },
        { k: 'Published', v: '1973' },
        { k: 'Read for', v: 'ENGS 93: Engineering Statistics, Fall 2025 (essay)' },
      ],
      links: [],
    },
  }
  
  export default randomWalk
