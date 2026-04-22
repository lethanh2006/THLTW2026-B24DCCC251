const escapeHtml = (source: string) =>
	source
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&#39;');

const applyInlineMarkdown = (text: string) => {
	return text
		.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
		.replace(/\*(.+?)\*/g, '<em>$1</em>')
		.replace(/`([^`]+)`/g, '<code>$1</code>')
		.replace(/\[(.+?)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noreferrer">$1</a>');
};

export const markdownToHtml = (markdown: string): string => {
	const escaped = escapeHtml(markdown);
	const lines = escaped.split('\n');
	const html: string[] = [];
	let inCodeBlock = false;
	let inUnorderedList = false;
	let inOrderedList = false;

	lines.forEach((line) => {
		const trimmed = line.trim();

		if (trimmed.startsWith('```')) {
			if (!inCodeBlock) {
				html.push('<pre><code>');
			} else {
				html.push('</code></pre>');
			}
			inCodeBlock = !inCodeBlock;
			return;
		}

		if (inCodeBlock) {
			html.push(`${line}\n`);
			return;
		}

		if (!trimmed) {
			if (inUnorderedList) {
				html.push('</ul>');
				inUnorderedList = false;
			}
			if (inOrderedList) {
				html.push('</ol>');
				inOrderedList = false;
			}
			return;
		}

		if (trimmed.startsWith('### ')) {
			html.push(`<h3>${applyInlineMarkdown(trimmed.replace('### ', ''))}</h3>`);
			return;
		}
		if (trimmed.startsWith('## ')) {
			html.push(`<h2>${applyInlineMarkdown(trimmed.replace('## ', ''))}</h2>`);
			return;
		}
		if (trimmed.startsWith('# ')) {
			html.push(`<h1>${applyInlineMarkdown(trimmed.replace('# ', ''))}</h1>`);
			return;
		}

		if (trimmed.startsWith('- ')) {
			if (!inUnorderedList) {
				html.push('<ul>');
				inUnorderedList = true;
			}
			html.push(`<li>${applyInlineMarkdown(trimmed.replace('- ', ''))}</li>`);
			return;
		}

		if (/^\d+\.\s/.test(trimmed)) {
			if (!inOrderedList) {
				html.push('<ol>');
				inOrderedList = true;
			}
			html.push(`<li>${applyInlineMarkdown(trimmed.replace(/^\d+\.\s/, ''))}</li>`);
			return;
		}

		if (trimmed.startsWith('&gt; ')) {
			html.push(`<blockquote>${applyInlineMarkdown(trimmed.replace('&gt; ', ''))}</blockquote>`);
			return;
		}

		html.push(`<p>${applyInlineMarkdown(trimmed)}</p>`);
	});

	if (inUnorderedList) html.push('</ul>');
	if (inOrderedList) html.push('</ol>');
	if (inCodeBlock) html.push('</code></pre>');

	return html.join('');
};
