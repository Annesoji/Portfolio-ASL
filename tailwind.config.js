/** @type {import('tailwindcss').Config} */
export default {
  // Les pages de revue des tests du skill sont rangées dans .claude/eval-workspaces/asl-design-system-workspace/review-pages.
  // Elles gardent leurs styles en développement, mais n'alourdissent pas le CSS publié.
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
    ...(process.env.NODE_ENV === 'production'
      ? []
      : ['./.claude/eval-workspaces/asl-design-system-workspace/review-pages/**/*.{html,tsx}']),
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        // Titres courts et textes d'interface : Outfit. Grands titres seulement (nom, titres de page) : Gloock.
        display: ['Outfit', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        title: ['Gloock', 'Georgia', 'serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
      colors: {
        bg: 'var(--bg)',
        surface: 'var(--surface)',
        'surface-2': 'var(--surface-2)',
        elevated: 'var(--elevated)',
        line: 'var(--line)',
        rule: 'var(--rule)',
        sidebar: 'var(--sidebar)',
        bubble: 'var(--bubble)',
        'bubble-fg': 'var(--bubble-fg)',
        vermillion: 'var(--vermillion)',
        ink: 'var(--ink)',
        muted: 'var(--muted)',
        accent: 'var(--accent)',
        'accent-hover': 'var(--accent-hover)',
        'accent-fg': 'var(--accent-fg)',
        'accent-text': 'var(--accent-text)',
        'accent-tint': 'var(--accent-tint)',
        olive: 'var(--olive)',
        'olive-fg': 'var(--olive-fg)',
        'olive-text': 'var(--olive-text)',
        'olive-tint': 'var(--olive-tint)',
        'code-bg': 'var(--code-bg)',
        'code-ink': 'var(--code-ink)',
        'code-muted': 'var(--code-muted)',
        'ai-text': 'var(--ai-text)',
        'warn-text': 'var(--warn-text)',
        'send-fg': 'var(--send-fg)',
        'code-key': 'var(--code-key)',
        'code-heading': 'var(--code-heading)',
      },
      boxShadow: {
        signature: 'var(--shadow)',
      },
    },
  },
  plugins: [],
};
