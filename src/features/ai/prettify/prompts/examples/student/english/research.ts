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
    "type": "heading",
    "level": 1,
    "text": "Deep Learning Approaches in Natural Language Processing"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Abstract"
  },
  {
    "type": "paragraph",
    "text": "This paper explores recent advancements in **deep learning models** applied to natural language processing, focusing primarily on **Transformer architectures**."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "1. Introduction"
  },
  {
    "type": "paragraph",
    "text": "**Natural language processing (NLP)** has seen a paradigm shift with the introduction of deep learning techniques..."
  },
  {
    "type": "heading",
    "level": 3,
    "text": "1.1 Background"
  },
  {
    "type": "paragraph",
    "text": "Historically, NLP relied on rule-based systems and statistical methods."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "2. Methodology"
  },
  {
    "type": "paragraph",
    "text": "We evaluated three distinct Transformer models on standard benchmark datasets.\n\n> **Note:** All experiments were run on NVIDIA A100 GPUs."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "3. Results"
  },
  {
    "type": "table",
    "headers": [
      "Model",
      "Parameters",
      "Accuracy"
    ],
    "rows": [
      [
        "BERT-Base",
        "110M",
        "84.5%"
      ],
      [
        "RoBERTa",
        "355M",
        "88.9%"
      ],
      [
        "GPT-3",
        "175B",
        "92.3%"
      ]
    ]
  },
  {
    "type": "heading",
    "level": 2,
    "text": "4. Discussion"
  },
  {
    "type": "paragraph",
    "text": "While performance improvements are clear, the computational cost remains a significant barrier for widespread adoption."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "5. Conclusion"
  },
  {
    "type": "paragraph",
    "text": "Transformer models are currently the state-of-the-art for NLP tasks, but future work must address efficiency.\n\n---"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "References"
  },
  {
    "type": "numbered_list_item",
    "text": "Vaswani, A., et al. (2017). *Attention is All You Need*. Advances in Neural Information Processing Systems."
  },
  {
    "type": "numbered_list_item",
    "text": "Devlin, J., et al. (2018). *BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding*."
  }
];

