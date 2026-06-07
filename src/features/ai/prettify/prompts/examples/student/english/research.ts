export const instructions = `
- 🔴 CRITICAL: Structure the document according to the standard research layout: Abstract, Introduction, Methodology, Results, Discussion, Conclusion, References.
- Use Level 1 for the main paper title.
- Use Level 2 for the primary sections (Abstract, Introduction, etc.).
- Use Level 3 for sub-sections.
- In the "Abstract" and "Introduction", emphasize key terms using **bold** markdown.
- In the "Results" section, if there are multiple data points, format them as a Markdown table.
- Do not use any emojis.
`;

export const example = [
  {
    "heading": "Deep Learning Approaches in Natural Language Processing",
    "level": 1
  },
  {
    "heading": "Abstract",
    "level": 2,
    "content": "This paper explores recent advancements in **deep learning models** applied to natural language processing, focusing primarily on **Transformer architectures**."
  },
  {
    "heading": "1. Introduction",
    "level": 2,
    "content": "**Natural language processing (NLP)** has seen a paradigm shift with the introduction of deep learning techniques..."
  },
  {
    "heading": "1.1 Background",
    "level": 3,
    "content": "Historically, NLP relied on rule-based systems and statistical methods."
  },
  {
    "heading": "2. Methodology",
    "level": 2,
    "content": "We evaluated three distinct Transformer models on standard benchmark datasets.\n\n> **Note:** All experiments were run on NVIDIA A100 GPUs."
  },
  {
    "heading": "3. Results",
    "level": 2,
    "content": "The results indicate that larger parameter models consistently outperform smaller ones, albeit with diminishing returns.\n\n| Model | Parameters | Accuracy |\n| --- | --- | --- |\n| BERT-Base | 110M | 84.5% |\n| RoBERTa | 355M | 88.9% |\n| GPT-3 | 175B | 92.3% |"
  },
  {
    "heading": "4. Discussion",
    "level": 2,
    "content": "While performance improvements are clear, the computational cost remains a significant barrier for widespread adoption."
  },
  {
    "heading": "5. Conclusion",
    "level": 2,
    "content": "Transformer models are currently the state-of-the-art for NLP tasks, but future work must address efficiency.\n\n---"
  },
  {
    "heading": "References",
    "level": 2,
    "numberedItems": [
      "1. Vaswani, A., et al. (2017). *Attention is All You Need*. Advances in Neural Information Processing Systems.",
      "2. Devlin, J., et al. (2018). *BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding*."
    ]
  }
];

