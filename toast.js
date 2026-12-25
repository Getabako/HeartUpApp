/**
 * 画面内トースト通知
 * ブラウザ標準の alert() の置き換え。メッセージ内容から種別を自動判定する。
 * 使い方: showToast('保存しました') / showToast('エラーが発生しました', 'error')
 */
(function () {
    const STYLE_ID = 'toast-style';
    const CONTAINER_ID = 'toastContainer';

    const CSS = `
#${CONTAINER_ID} {
    position: fixed;
    bottom: 24px;
    bottom: calc(24px + env(safe-area-inset-bottom, 0px));
    left: 50%;
    transform: translateX(-50%);
    z-index: 99999;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    pointer-events: none;
    width: min(560px, calc(100vw - 32px));
}
.toast-item {
    pointer-events: auto;
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    box-sizing: border-box;
    padding: 12px 10px 12px 16px;
    border-radius: 10px;
    background: #323232;
    color: #fff;
    font-size: 16px;
    line-height: 1.7;
    letter-spacing: 0.03em;
    box-shadow: 0 6px 24px rgba(0, 0, 0, 0.25);
    white-space: pre-wrap;
    word-break: break-word;
    border-left: 6px solid #9e9e9e;
    opacity: 0;
    transform: translateY(12px);
    transition: opacity 0.25s ease, transform 0.25s ease;
}
.toast-item.toast-visible { opacity: 1; transform: translateY(0); }
.toast-item.toast-success { background: #1b5e20; border-left-color: #66bb6a; }
.toast-item.toast-warning { background: #5d4300; border-left-color: #ffb300; }
.toast-item.toast-error   { background: #7f1d1d; border-left-color: #ef5350; }
.toast-item .toast-ic { flex: 0 0 auto; width: 26px; height: 26px; }
.toast-item .toast-text { flex: 1 1 auto; min-width: 0; }
.toast-item .toast-close {
    margin-left: auto;
    flex-shrink: 0;
    background: rgba(255, 255, 255, 0.14);
    border: none;
    border-radius: 8px;
    color: #fff;
    width: 44px;
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    padding: 0;
}
.toast-item .toast-close svg { width: 20px; height: 20px; }
.toast-item .toast-close:hover { color: #fff; }
/* スマホ: 下のナビ（資料・練習メニュー・AI書類作成）に重ならない高さに出す */
@media (max-width: 768px) {
    #${CONTAINER_ID} { bottom: calc(84px + env(safe-area-inset-bottom, 0px)); }
    .toast-item { font-size: 15px; }
}
@media (prefers-reduced-motion: reduce) { .toast-item { transition: none; } }
`;

    function ensureSetup() {
        if (!document.getElementById(STYLE_ID)) {
            const style = document.createElement('style');
            style.id = STYLE_ID;
            style.textContent = CSS;
            document.head.appendChild(style);
        }
        let container = document.getElementById(CONTAINER_ID);
        if (!container) {
            container = document.createElement('div');
            container.id = CONTAINER_ID;
            container.setAttribute('role', 'status');
            container.setAttribute('aria-live', 'polite');
            document.body.appendChild(container);
        }
        return container;
    }

    function detectType(message) {
        const text = String(message);
        if (/エラー|失敗|できませんでした|見つかりません|無効/.test(text)) return 'error';
        if (/してください|されていません|ありません|正しくありません|選択|未入力/.test(text)) return 'warning';
        return 'success';
    }

    window.showToast = function (message, type) {
        // DOM構築前に呼ばれた場合は構築後に再実行
        if (!document.body) {
            document.addEventListener('DOMContentLoaded', () => window.showToast(message, type));
            return;
        }
        const container = ensureSetup();
        const resolvedType = type || detectType(message);

        const item = document.createElement('div');
        item.className = `toast-item toast-${resolvedType}`;

        // 色だけに頼らず、種別を印でも示す（成功=チェック／注意=感嘆符／エラー=バツ）
        const ICONS = {
            success: '<circle cx="12" cy="12" r="10"/><path d="M7.5 12.5l3 3 6-6.5"/>',
            warning: '<path d="M12 3l10 18H2z"/><path d="M12 10v5"/><path d="M12 18v.5"/>',
            error: '<circle cx="12" cy="12" r="10"/><path d="M8.5 8.5l7 7M15.5 8.5l-7 7"/>'
        };
        const svg = (inner, cls) => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
        item.insertAdjacentHTML('beforeend', svg(ICONS[resolvedType] || ICONS.success, 'toast-ic'));
        if (resolvedType === 'error') item.setAttribute('role', 'alert');

        const text = document.createElement('span');
        text.className = 'toast-text';
        text.textContent = String(message);
        item.appendChild(text);

        const closeBtn = document.createElement('button');
        closeBtn.className = 'toast-close';
        closeBtn.setAttribute('aria-label', '閉じる');
        closeBtn.type = 'button';
        closeBtn.innerHTML = svg('<path d="M6 6l12 12M18 6L6 18"/>', '');
        item.appendChild(closeBtn);

        container.appendChild(item);
        requestAnimationFrame(() => item.classList.add('toast-visible'));

        // 成功は短く、注意は長めに出す。エラーは読み終える前に消えないよう、閉じるまで残す
        const duration = resolvedType === 'success' ? 4000 : resolvedType === 'warning' ? 8000 : 0;
        let timer = duration ? setTimeout(dismiss, duration) : null;

        function dismiss() {
            clearTimeout(timer);
            item.classList.remove('toast-visible');
            setTimeout(() => item.remove(), 300);
        }
        closeBtn.addEventListener('click', dismiss);

        // 同時表示は最大3件（古いものから消す）
        const items = container.querySelectorAll('.toast-item');
        if (items.length > 3) items[0].remove();
    };
})();
