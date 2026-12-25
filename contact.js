/**
 * 「連絡」ボタン: アプリの不具合や要望を、アプリの中から開発担当へ直接送る（2026-12 追加。現場の要望）。
 * 画面右上（ログアウトの隣）にボタンを置き、押すと入力欄が開く。送信は /api/contact（メール）。
 * 送れなかったときは、メールアプリを開くボタンを出す。
 */
(function () {
    const MAIL_TO = 'ifjuku@gmail.com';
    const STYLE_ID = 'contact-style';
    const ICON = '<svg class="h-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 7l8.5 6.5L20.5 7"/></svg>';

    const CSS = `
.contact-open-btn { background: rgba(255,255,255,0.2); border: 1px solid rgba(255,255,255,0.3); color: #fff; padding: 8px 14px; min-height: 40px; border-radius: 8px; font-size: 0.85rem; cursor: pointer; display: inline-flex; align-items: center; gap: 0.35rem; font-family: inherit; box-shadow: 0 3px 0 rgba(0,0,0,0.18); }
.contact-open-btn:active { transform: translateY(2px); box-shadow: 0 1px 0 rgba(0,0,0,0.18); }
.contact-open-btn .h-ic { width: 1.25em; height: 1.25em; }
@media (max-width: 768px) {
    .contact-open-btn { flex: 0 0 auto; flex-direction: column; gap: 0; justify-content: center; min-width: 48px; min-height: 44px; padding: 3px 6px; font-size: 0.65rem; line-height: 1.3; border-radius: 10px; white-space: nowrap; }
    .contact-open-btn .h-ic { width: 20px; height: 20px; }
}
.contact-overlay { position: fixed; inset: 0; z-index: 9000; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; padding: 16px; }
.contact-box { background: #fff; border-radius: 14px; width: min(560px, 100%); max-height: 92vh; overflow-y: auto; padding: 22px 22px 20px; color: #333; line-height: 1.8; letter-spacing: 0.04em; text-align: left; }
.contact-head { display: flex; align-items: center; gap: 12px; margin-bottom: 6px; }
.contact-head img { width: 64px; height: 64px; object-fit: contain; flex: 0 0 auto; }
.contact-head h3 { color: #2e7d32; font-size: 1.25rem; line-height: 1.5; margin: 0; }
.contact-head p { color: #555; font-size: 0.95rem; margin: 0; }
.contact-box label { display: block; font-weight: bold; color: #2e7d32; font-size: 1rem; margin: 14px 0 6px; }
.contact-box textarea { width: 100%; min-height: 150px; padding: 12px 14px; font-size: 1rem; line-height: 1.8; font-family: inherit; background: #fff; border: 2px solid #9aa89b; border-radius: 10px; box-shadow: inset 0 2px 3px rgba(0,0,0,0.08); box-sizing: border-box; resize: vertical; }
.contact-box textarea:focus { border-color: #2e7d32; background: #fffef5; outline: 3px solid #f57c00; outline-offset: 0; }
.contact-from { color: #555; font-size: 0.9rem; margin: 8px 0 0; }
.contact-actions { display: flex; gap: 10px; margin-top: 16px; }
.contact-actions button, .contact-mail-link { flex: 1 1 0; min-height: 52px; border-radius: 12px; font-size: 1.05rem; font-weight: bold; font-family: inherit; letter-spacing: 0.05em; cursor: pointer; }
.contact-send { background: #2e7d32; color: #fff; border: none; box-shadow: 0 4px 0 #184d1c; flex-grow: 2 !important; }
.contact-send:active { transform: translateY(3px); box-shadow: 0 1px 0 #184d1c; }
.contact-send:disabled { opacity: 0.6; box-shadow: none; cursor: default; transform: none; }
.contact-cancel { background: #fff; color: #555; border: 2px solid #9aa89b; box-shadow: 0 3px 0 #c9d3ca; }
.contact-cancel:active { transform: translateY(2px); box-shadow: 0 1px 0 #c9d3ca; }
.contact-error { display: none; margin-top: 14px; padding: 12px 14px; background: #fdecea; border-left: 6px solid #c62828; border-radius: 8px; color: #7f1d1d; font-size: 0.95rem; }
.contact-mail-link { display: flex; align-items: center; justify-content: center; margin-top: 10px; background: #fff; color: #2e7d32; border: 2px solid #2e7d32; box-shadow: 0 3px 0 #b9cdb9; text-decoration: none; }
.contact-hp { position: absolute; left: -9999px; width: 1px; height: 1px; opacity: 0; }
@media print { .contact-open-btn, .contact-overlay { display: none !important; } }
`;

    function whoAmI() {
        const info = { name: '', email: '', location: '' };
        try {
            const db = window.heartUpDB;
            const p = db && db.currentProfile;
            if (p) { info.name = p.name || ''; info.email = p.email || ''; }
            if (db && typeof db.getMyLocationName === 'function') info.location = db.getMyLocationName() || '';
        } catch (e) { /* ログインなしの端末内モードでは空のまま */ }
        return info;
    }

    function currentScreen() {
        const main = document.querySelector('.tab-button.active');
        const sub = document.querySelector('.ai-tab-button.active');
        const parts = [location.pathname];
        if (main) parts.push(main.textContent.trim().replace(/\s+/g, ' '));
        if (sub && document.getElementById('ai-assessment')?.classList.contains('active')) parts.push(sub.textContent.trim().replace(/\s+/g, ' '));
        return parts.join(' / ');
    }

    function open() {
        if (document.querySelector('.contact-overlay')) return;
        const me = whoAmI();
        const overlay = document.createElement('div');
        overlay.className = 'contact-overlay';
        overlay.setAttribute('role', 'dialog');
        overlay.setAttribute('aria-modal', 'true');
        overlay.setAttribute('aria-labelledby', 'contactTitle');
        const from = [me.location, me.name].filter(Boolean).join(' ');
        overlay.innerHTML = `
            <div class="contact-box">
                <div class="contact-head">
                    <img src="/images/guide/guide_docs.png" alt="">
                    <div>
                        <h3 id="contactTitle">開発担当に連絡</h3>
                        <p>不具合や要望を、そのまま送れます</p>
                    </div>
                </div>
                <label for="contactMessage">内容</label>
                <textarea id="contactMessage" placeholder="例: 一括記録で保存を押したらエラーが出た"></textarea>
                <input type="text" class="contact-hp" id="contactWebsite" tabindex="-1" autocomplete="off" aria-hidden="true">
                ${from ? `<p class="contact-from">送る人: ${from.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</p>` : ''}
                <div class="contact-error" id="contactError" role="alert"></div>
                <div class="contact-actions">
                    <button type="button" class="contact-cancel" data-noic>やめる</button>
                    <button type="button" class="contact-send" data-noic>送る</button>
                </div>
            </div>`;
        document.body.appendChild(overlay);

        const textarea = overlay.querySelector('#contactMessage');
        const sendBtn = overlay.querySelector('.contact-send');
        const errorEl = overlay.querySelector('#contactError');
        const close = () => { overlay.remove(); document.removeEventListener('keydown', onKey); };
        const onKey = (e) => { if (e.key === 'Escape') close(); };
        document.addEventListener('keydown', onKey);
        overlay.querySelector('.contact-cancel').addEventListener('click', close);
        overlay.addEventListener('click', (e) => { if (e.target === overlay && !textarea.value.trim()) close(); });
        setTimeout(() => textarea.focus(), 50);

        const showError = (msg, message) => {
            const subject = encodeURIComponent('【HeartUp】アプリからの連絡');
            const bodyText = encodeURIComponent(`${message}\n\n----\n${[me.location, me.name].filter(Boolean).join(' ')}\n${currentScreen()}`);
            errorEl.innerHTML = '';
            const p = document.createElement('div');
            p.textContent = msg;
            const a = document.createElement('a');
            a.className = 'contact-mail-link';
            a.href = `mailto:${MAIL_TO}?subject=${subject}&body=${bodyText}`;
            a.textContent = 'メールで送る';
            errorEl.appendChild(p);
            errorEl.appendChild(a);
            errorEl.style.display = 'block';
        };

        sendBtn.addEventListener('click', async () => {
            const message = textarea.value.trim();
            if (message.length < 3) {
                errorEl.textContent = '内容を入力してください';
                errorEl.style.display = 'block';
                textarea.focus();
                return;
            }
            errorEl.style.display = 'none';
            sendBtn.disabled = true;
            sendBtn.textContent = '送っています...';
            try {
                const r = await fetch('/api/contact', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        message, name: me.name, email: me.email, location: me.location,
                        page: currentScreen(), website: overlay.querySelector('#contactWebsite').value
                    })
                });
                const data = await r.json().catch(() => ({}));
                if (!r.ok || !data.ok) throw new Error(data.error || '送信できませんでした。時間をおいて、やり直してください');
                close();
                if (window.showToast) window.showToast('送りました。確認して対応します', 'success');
            } catch (error) {
                showError((error && error.message) || '送信できませんでした。時間をおいて、やり直してください', message);
                sendBtn.disabled = false;
                sendBtn.textContent = '送る';
            }
        });
    }

    function addButton() {
        if (document.querySelector('.contact-open-btn')) return true;
        const host = document.querySelector('.header-right .auth-info') || document.querySelector('.header-right');
        if (!host) return false;
        if (!document.getElementById(STYLE_ID)) {
            const style = document.createElement('style');
            style.id = STYLE_ID;
            style.textContent = CSS;
            document.head.appendChild(style);
        }
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'contact-open-btn h-noic';
        btn.setAttribute('data-noic', '');
        btn.setAttribute('aria-label', '開発担当に連絡');
        btn.innerHTML = `${ICON}<span>連絡</span>`;
        btn.addEventListener('click', open);
        // ログアウトの手前に置く（ログアウトをいちばん端に保つ）
        const logout = host.querySelector('.logout-btn');
        if (logout) host.insertBefore(btn, logout); else host.appendChild(btn);
        return true;
    }

    // ログインの確認が済むと右上に名前とログアウトが出る。そこへ入れ直すため、出るまで少し待つ
    function init() {
        addButton();
        const headerRight = document.querySelector('.header-right');
        if (!headerRight) return;
        const mo = new MutationObserver(() => {
            const authInfo = headerRight.querySelector('.auth-info');
            const btn = document.querySelector('.contact-open-btn');
            if (authInfo && btn && btn.parentElement !== authInfo) {
                const logout = authInfo.querySelector('.logout-btn');
                if (logout) authInfo.insertBefore(btn, logout); else authInfo.appendChild(btn);
            }
        });
        mo.observe(headerRight, { childList: true });
    }

    window.openContactForm = open;
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
