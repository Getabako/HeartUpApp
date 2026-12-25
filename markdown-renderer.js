(function () {
    // マークダウンを画面用に変換する。
    // 2026-12: 行間がばらつく不具合を修正。これまでは見出し・箇条書き・区切り線まで段落（p）の中に入れていたため、
    // ブラウザが余分な空の段落を作って余白が二重になり、「-」「・」「1.」で始まる箇条書きや段落内の改行も拾えていなかった。
    // 1 行ずつ読んで「見出し／箇条書き／番号つき／区切り線／段落」に分け、それぞれ決まった余白で出す。
    function convertMarkdownToHTML(markdown) {
        const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        const inline = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, '<strong style="color: #2e7d32; font-weight: 600;">$1</strong>');
        const H = {
            1: 'color: #2e7d32; margin: 1.6rem 0 0.6rem; font-size: 1.6rem; line-height: 1.5;',
            2: 'color: #2e7d32; margin: 1.6rem 0 0.6rem; font-size: 1.4rem; line-height: 1.5; border-bottom: 2px solid #4caf50; padding-bottom: 0.4rem;',
            3: 'color: #2e7d32; margin: 1.3rem 0 0.4rem; font-size: 1.2rem; line-height: 1.5;',
            4: 'color: #2e7d32; margin: 1.1rem 0 0.3rem; font-size: 1.1rem; line-height: 1.5;'
        };
        const P = 'margin: 0.6rem 0; line-height: 1.8;';
        const LIST = 'margin: 0.4rem 0; padding-left: 1.6rem; line-height: 1.8;';

        const out = [];
        let para = [];      // いま組み立て中の段落の行
        let list = null;    // いま組み立て中の箇条書き { tag, items }
        const flushPara = () => { if (para.length) { out.push(`<p style="${P}">${para.join('<br>')}</p>`); para = []; } };
        const flushList = () => {
            if (list) { out.push(`<${list.tag} style="${LIST}">${list.items.map(t => `<li style="margin: 0.2rem 0;">${t}</li>`).join('')}</${list.tag}>`); list = null; }
        };

        String(markdown || '').replace(/\r\n?/g, '\n').split('\n').forEach((raw) => {
            const line = raw.replace(/\s+$/, '');
            const t = line.trim();
            if (!t) { flushPara(); flushList(); return; }

            const h = t.match(/^(#{1,4})\s+(.+)$/);
            if (h) { flushPara(); flushList(); const n = h[1].length; out.push(`<h${n} style="${H[n]}">${inline(h[2])}</h${n}>`); return; }

            if (/^(-{3,}|\*{3,}|_{3,})$/.test(t)) { flushPara(); flushList(); out.push('<hr style="border: none; border-top: 2px solid #e0e0e0; margin: 1.2rem 0;">'); return; }

            const ul = t.match(/^(?:[*\-]\s+|[・•]\s*)(.+)$/);
            const ol = t.match(/^\d+[.)．]\s*(.+)$/);
            // 「**見出し**」だけの行は箇条書きにしない（* で始まるため）
            if (ul && !/^\*\*/.test(t)) {
                flushPara();
                if (!list || list.tag !== 'ul') { flushList(); list = { tag: 'ul', items: [] }; }
                list.items.push(inline(ul[1]));
                return;
            }
            if (ol) {
                flushPara();
                if (!list || list.tag !== 'ol') { flushList(); list = { tag: 'ol', items: [] }; }
                list.items.push(inline(ol[1]));
                return;
            }

            flushList();
            para.push(inline(t));
        });
        flushPara(); flushList();
        return out.join('\n');
    }

    function looksLikeRawMarkdown(text) {
        if (!text) return false;
        if (/<(h[1-6]|p|div|ul|ol|strong|em|table)\b/i.test(text)) return false;
        return /(^|\n)#{1,4}\s|\*\*[^*]+\*\*|(^|\n)\s*\*\s/.test(text);
    }

    function renderParentNoteBlock(parentNote) {
        if (!parentNote) return '';
        const escaped = String(parentNote)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
        return `<div class="saved-parent-note" style="background:#fff8e1;border:2px solid #ffb300;padding:16px 18px;margin-top:24px;border-radius:8px;"><div style="color:#f57c00;font-weight:bold;font-size:1.05rem;margin-bottom:10px;">保護者向け連絡帳</div><div style="white-space:pre-wrap;line-height:1.8;color:#333;">${escaped}</div></div>`;
    }

    function renderDailyReportForView(report) {
        if (!report) return '';
        let html = report.html || '';
        const reportData = report.report_data || report.data || {};

        if (looksLikeRawMarkdown(html)) {
            html = `<div class="record-rendered" style="line-height:1.8;color:#333;">${convertMarkdownToHTML(html)}</div>`;
        }

        if (reportData.parentNote && !/saved-parent-note/.test(html)) {
            html += renderParentNoteBlock(reportData.parentNote);
        }

        return html;
    }

    window.convertMarkdownToHTML = convertMarkdownToHTML;
    window.renderDailyReportForView = renderDailyReportForView;
    window.renderParentNoteBlock = renderParentNoteBlock;
    window.looksLikeRawMarkdown = looksLikeRawMarkdown;
})();
