import { visit } from 'unist-util-visit';

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Preserve ```mermaid fenced code blocks as raw diagram nodes before Shiki runs,
 * keeping original source in data-mermaid-source so light/dark theme switches can re-render cleanly.
 */
export function remarkMermaidBlocks() {
  return (tree) => {
    visit(tree, 'code', (node, index, parent) => {
      if (!parent || typeof index !== 'number') return;
      if (node.lang && node.lang.toLowerCase() === 'mermaid') {
        const escaped = escapeHtml(node.value.trim());
        parent.children[index] = {
          type: 'html',
          value: `<div class="mermaid-box"><div class="mermaid" data-mermaid-source="${escaped}">${escaped}</div></div>`,
        };
      }
    });
  };
}

const ALERT_META = {
  NOTE: { cls: 'note', label: '注记' },
  TIP: { cls: 'tip', label: '提示' },
  IMPORTANT: { cls: 'important', label: '重要' },
  WARNING: { cls: 'warning', label: '注意' },
  CAUTION: { cls: 'caution', label: '警告' },
};

/**
 * Transform GitHub-style alert blockquotes (> [!TIP], > [!IMPORTANT], etc.)
 * into semantic callout containers.
 */
export function remarkGithubAlerts() {
  return (tree) => {
    visit(tree, 'blockquote', (node) => {
      if (!node.children || node.children.length === 0) return;
      const first = node.children[0];
      if (first.type !== 'paragraph' || !first.children || first.children.length === 0) return;

      const firstInline = first.children[0];
      if (firstInline.type !== 'text') return;

      const match = firstInline.value.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\](?:\r?\n|$)/i);
      if (!match) return;

      const kind = match[1].toUpperCase();
      const meta = ALERT_META[kind];
      if (!meta) return;

      // Strip the [!TYPE] marker from the first text node
      const remainder = firstInline.value.slice(match[0].length);
      if (remainder.length > 0) {
        firstInline.value = remainder;
      } else {
        first.children.shift();
        // Also strip leading break node if present
        if (first.children[0] && first.children[0].type === 'break') {
          first.children.shift();
        }
      }

      if (first.children.length === 0) {
        node.children.shift();
      }

      node.data = node.data || {};
      node.data.hName = 'aside';
      node.data.hProperties = {
        className: ['callout', `callout-${meta.cls}`],
        'data-callout': meta.cls,
      };

      node.children.unshift({
        type: 'html',
        value: `<div class="callout-title"><span class="callout-dot" aria-hidden="true"></span>${meta.label}</div>`,
      });
    });
  };
}
