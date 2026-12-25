// POST /api/contact
// アプリの「連絡」ボタンから、不具合や要望を開発担当へメールで届ける。
// body: { message, name?, email?, location?, page? } → { ok: true }
// 宛先はサーバー側で固定（CONTACT_TO。未設定なら ifjuku@gmail.com）。ブラウザから宛先は変えられない。
// 送信は Resend（RESEND_API_KEY / RESEND_FROM_EMAIL）。未設定なら 501 を返し、画面側はメールアプリを開く案内に切り替える。
const { setCors, json, readJson } = require('./_gemini');

const TO = process.env.CONTACT_TO || 'ifjuku@gmail.com';
const KEY = process.env.RESEND_API_KEY || '';
const FROM = process.env.RESEND_FROM_EMAIL || '';

// 同じ端末からの連打を止める（関数が動いている間だけ覚える簡易な制限。1 分に 3 通まで）
const recent = new Map();
function tooMany(ip) {
    const now = Date.now();
    const list = (recent.get(ip) || []).filter(t => now - t < 60 * 1000);
    list.push(now);
    recent.set(ip, list);
    if (recent.size > 500) recent.clear();
    return list.length > 3;
}

const clean = (v, max) => String(v || '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, max);
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

module.exports = async (req, res) => {
    setCors(res);
    if (req.method === 'OPTIONS') { res.statusCode = 204; return res.end(); }
    if (req.method === 'GET') return json(res, 200, { configured: !!(KEY && FROM) });
    if (req.method !== 'POST') return json(res, 405, { error: 'Method not allowed' });
    if (!KEY || !FROM) return json(res, 501, { error: 'メールの送信が設定されていません', configured: false });

    const body = await readJson(req);
    // 人には見えない欄（website）に何か入っていたら、自動送信とみなして何もしない
    if (body.website) return json(res, 200, { ok: true });

    const message = clean(body.message, 3000);
    if (message.length < 3) return json(res, 400, { error: '内容を入力してください' });

    const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
    if (tooMany(ip)) return json(res, 429, { error: '続けて送れません。1 分ほどおいて、やり直してください' });

    const name = clean(body.name, 80) || '（名前なし）';
    const email = clean(body.email, 120);
    const location = clean(body.location, 80) || '（拠点なし）';
    const page = clean(body.page, 200);
    const ua = clean(req.headers['user-agent'], 300);
    const when = new Date().toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' });

    const lines = [
        ['送った人', name],
        ['拠点', location],
        ['メール', email || '（なし）'],
        ['日時', when],
        ['開いていた画面', page || '（不明）'],
        ['端末', ua || '（不明）']
    ];
    const text = `HeartUp アプリからの連絡\n\n${message}\n\n----\n${lines.map(([k, v]) => `${k}: ${v}`).join('\n')}\n`;
    const html = `<div style="font-family:sans-serif;font-size:16px;line-height:1.8;color:#222;">
<p style="margin:0 0 8px;color:#2e7d32;font-weight:bold;">HeartUp アプリからの連絡</p>
<div style="white-space:pre-wrap;border:1px solid #cfd8cf;border-radius:8px;padding:14px 16px;background:#fafcf9;">${esc(message)}</div>
<table style="margin-top:16px;border-collapse:collapse;font-size:14px;color:#444;">${lines.map(([k, v]) => `<tr><td style="padding:3px 12px 3px 0;color:#777;white-space:nowrap;">${esc(k)}</td><td style="padding:3px 0;">${esc(v)}</td></tr>`).join('')}</table>
</div>`;

    const payload = {
        from: FROM,
        to: [TO],
        subject: `【HeartUp】${location} ${name} さんから連絡`,
        text,
        html
    };
    // 返信すると送った本人に届くようにする（メールの形をしているときだけ）
    if (/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)) payload.reply_to = email;

    try {
        const r = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: { Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        if (!r.ok) {
            const detail = await r.text().catch(() => '');
            console.error('contact: 送信に失敗', r.status, detail.slice(0, 300));
            return json(res, 502, { error: '送信できませんでした。時間をおいて、やり直してください' });
        }
        return json(res, 200, { ok: true });
    } catch (error) {
        console.error('contact: 送信エラー', error);
        return json(res, 502, { error: '送信できませんでした。時間をおいて、やり直してください' });
    }
};
