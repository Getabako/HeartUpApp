// 資料データ（実際のPDFファイル）
const sampleResources = [
    {
        id: 1,
        title: "サッカー療育",
        category: "soccer",
        description: "サッカーを通じた療育の基本的な考え方と、実際の指導方法について解説します。発達支援におけるサッカー活動の効果や、具体的な指導プログラムを紹介。",
        date: "2024-08-30",
        tags: ["サッカー", "療育", "実践方法", "指導"],
        filename: "サッカー療育.pdf",
        hasFile: true
    },
    {
        id: 2,
        title: "ABC分析",
        category: "aba",
        description: "応用行動分析のABC分析を使って、子どもの行動を理解し支援する方法を学びます。先行事象（Antecedent）、行動（Behavior）、結果（Consequence）の関係性を理解し、効果的な支援につなげます。",
        date: "2024-08-30",
        tags: ["ABC分析", "応用行動分析", "行動理解", "支援方法"],
        filename: "ABC分析.pdf",
        hasFile: true
    },
    {
        id: 3,
        title: "ABC分析ケーススタディ",
        category: "case",
        description: "ABC分析を活用した具体的な事例を紹介します。実際の支援場面でのABC分析の適用方法と成果を詳しく解説。",
        date: "2024-09-18",
        tags: ["ABC分析", "事例研究", "ケーススタディ", "実践"],
        filename: "ABC分析ケーススタディ.pdf",
        hasFile: true
    },
    {
        id: 4,
        title: "知能検査",
        category: "aba",
        description: "知能検査の基礎知識と活用方法について解説します。検査結果の読み取り方や支援への活かし方を学びます。",
        date: "2024-10-27",
        tags: ["知能検査", "アセスメント", "発達評価", "支援方法"],
        filename: "知能検査.pdf",
        hasFile: true
    },
    {
        id: 5,
        title: "知能検査ケーススタディ",
        category: "case",
        description: "知能検査を活用した具体的な支援事例を紹介します。検査結果に基づく個別支援計画の立て方と実践例。",
        date: "2024-12-17",
        tags: ["知能検査", "事例研究", "ケーススタディ", "個別支援"],
        filename: "知能検査ケーススタディ.pdf",
        hasFile: true
    },
    {
        id: 6,
        title: "AI講座",
        category: "ai",
        description: "AIを活用した療育支援について学びます。最新のAI技術と療育現場での活用方法を解説。",
        date: "2024-12-22",
        tags: ["AI", "テクノロジー", "療育支援", "最新技術"],
        filename: "AI講座.pdf",
        hasFile: true
    },
    {
        id: 7,
        title: "カウンセリング",
        category: "psychology",
        description: "カウンセリングの基本的な考え方と技法を学びます。子どもや保護者との関わりに活かせる傾聴・共感のスキルを解説。",
        date: "2026-01-23",
        tags: ["カウンセリング", "傾聴", "共感", "支援スキル"],
        filename: "カウンセリング.pdf",
        hasFile: true
    },
    {
        id: 8,
        title: "ラポール形成",
        category: "psychology",
        description: "子どもとの信頼関係（ラポール）を築くための心理学的アプローチを学びます。ロジャーズの3条件、身体的ペーシング、失敗・癇癪時の声かけ、送迎時の3分間トークなど、サッカー療育の現場ですぐ使える実践方法を解説。",
        date: "2026-04-27",
        tags: ["ラポール形成", "信頼関係", "声かけ", "保護者対応"],
        filename: "ラポール形成.pdf",
        hasFile: true
    },
    {
        id: 9,
        title: "子どもを支える人のためのセルフケア入門",
        category: "psychology",
        description: "支援者自身のメンタルヘルスを守るためのセルフケアを学びます。ストレスの仕組みを理解し、燃え尽きを防いで長く子どもと向き合うための実践的な方法を紹介。",
        date: "2026-05-21",
        tags: ["セルフケア", "メンタルヘルス", "ストレス対処", "支援者支援"],
        filename: "子どもを支える人のためのセルフケア入門.pdf",
        hasFile: true
    },
    {
        id: 10,
        title: "サッカー療育で\"その子の可能性\"を伸ばす勉強会",
        category: "soccer",
        description: "実行機能（ワーキングメモリ・抑制・切り替え）の視点から子どもの特性や困り感を見立て、支援につなげる方法を学びます。\"まわりが困る子\"ではなく\"本人が困っている子\"という捉え方、特性に合わせた指示量や問いかけの工夫を、集団・サッカー場面のケースで解説。",
        date: "2026-07-06",
        tags: ["実行機能", "見立て", "ワーキングメモリ", "特性理解", "サッカー療育"],
        filename: "サッカー療育で可能性を伸ばす.pdf",
        hasFile: true
    },
    {
        id: 11,
        title: "アプリとAIで、書類をもっとラクに",
        category: "ai",
        description: "このアプリで、記録・連絡帳・計画書をAIと一緒に作る方法を、実演とワークで学びます。練習メニューをAIで作る流れも載せています。メモを書く、AIが下書きする、人が確かめて出す、の流れと、AIに名前などを入れないための注意も紹介。",
        date: "2026-11-25",
        tags: ["AI", "アプリの使い方", "記録", "連絡帳", "個別支援計画"],
        filename: "アプリとAIで書類をもっとラクに.pdf",
        hasFile: true
    },
    {
        id: 12,
        title: "行き渋り・不安の強い子への対応",
        category: "psychology",
        description: "行きたがらない子、泣いたあとに固まってしまう子への関わり方を学びます。朝の受け入れの3つの型、安心できる環境づくり、固まった子への声かけ3ステップを、事例とワークで紹介。",
        date: "2026-09-16",
        tags: ["行き渋り", "不安", "声かけ", "環境づくり", "朝の受け入れ"],
        filename: "行き渋り・不安の強い子への対応.pdf",
        hasFile: true
    },
    {
        id: 13,
        title: "子ども支援者のためのセルフケアと認知行動療法入門",
        category: "psychology",
        description: "抱え込みすぎないために、自分の考え方のクセに気づき、回復の方法を身につける90分。小さな回復行動、白黒思考や「すべき」思考などのクセ、考えを確かめる3つの質問を、ワークで学びます。",
        date: "2026-05-21",
        tags: ["セルフケア", "認知行動療法", "考え方のクセ", "支援者支援"],
        filename: "セルフケアと認知行動療法入門.pdf",
        hasFile: true
    }
];

// 練習メニューデータ - 実際のファイル名と完全一致させる
// categories配列で複数カテゴリに対応
const practiceMenus = [
    {
        id: 1,
        title: "ボールフィーリング",
        category: "warmup",
        categories: ["warmup", "tactile", "bodyimage"],
        difficulty: "☆",
        description: "ボールに慣れるための基本的な練習。触覚刺激とボディイメージの向上に効果的",
        filename: "ボールフィーリング☆.pdf"
    },
    {
        id: 2,
        title: "ボール運び",
        category: "warmup",
        categories: ["warmup", "concentration", "bodyimage"],
        difficulty: "☆",
        description: "ボールを運ぶ基礎練習。集中力とボディイメージを養う",
        filename: "ボール運び☆.pdf"
    },
    {
        id: 3,
        title: "フラフープ色鬼",
        category: "game",
        categories: ["game", "vestibular", "switching", "concentration"],
        difficulty: "☆",
        description: "フラフープを使った鬼ごっこ。前庭覚刺激と切り替え能力を養う",
        filename: "フラフープ色鬼☆.pdf"
    },
    {
        id: 4,
        title: "コーン倒しゲーム",
        category: "game",
        categories: ["game", "concentration", "competition"],
        difficulty: "☆",
        description: "コーンを倒すゲーム形式の練習。集中力と勝ち負けの理解を促す",
        filename: "コーン倒しゲーム☆.pdf"
    },
    {
        id: 5,
        title: "守護神ゲーム",
        category: "game",
        categories: ["game", "vestibular", "balance", "competition"],
        difficulty: "☆",
        description: "ゴールキーパーの基本練習。バランス感覚と前庭覚刺激",
        filename: "守護神ゲーム☆.pdf"
    },
    {
        id: 6,
        title: "色々な動き",
        category: "warmup",
        categories: ["warmup", "flexibility", "bodyimage", "vestibular"],
        difficulty: "★☆",
        description: "様々な動きを取り入れた運動。柔軟性とボディイメージの向上",
        filename: "色々な動き★☆.pdf"
    },
    {
        id: 7,
        title: "ステップトレーニング",
        category: "warmup",
        categories: ["warmup", "balance", "proprioceptive", "concentration"],
        difficulty: "★☆",
        description: "フットワークの基礎練習。バランスと固有覚刺激",
        filename: "ステップトレーニング★☆.pdf"
    },
    {
        id: 8,
        title: "コーンドリブル",
        category: "dribble",
        categories: ["dribble", "concentration", "switching", "bodyimage"],
        difficulty: "★☆",
        description: "コーンを使ったドリブル練習。集中力と切り替え能力を養う",
        filename: "コーンドリブル★☆.pdf"
    },
    {
        id: 9,
        title: "追跡ドリブル",
        category: "dribble",
        categories: ["dribble", "concentration", "vestibular", "switching"],
        difficulty: "★☆",
        description: "相手を追いかけながらのドリブル。前庭覚刺激と集中力",
        filename: "追跡ドリブル★☆.pdf"
    },
    {
        id: 10,
        title: "様々なターン",
        category: "dribble",
        categories: ["dribble", "switching", "bodyimage", "proprioceptive"],
        difficulty: "★☆",
        description: "ターン技術の習得。切り替え能力とボディイメージ",
        filename: "様々なターン★☆.pdf"
    },
    {
        id: 11,
        title: "対面パス",
        category: "match",
        categories: ["match", "concentration", "bodyimage"],
        difficulty: "★☆",
        description: "対面でのパス練習。集中力とボディコントロール",
        filename: "対面パス★☆.pdf"
    },
    {
        id: 12,
        title: "コントロールパス",
        category: "match",
        categories: ["match", "concentration", "tactile", "proprioceptive"],
        difficulty: "★☆",
        description: "正確なパスコントロール練習。触覚と固有覚刺激",
        filename: "コントロールパス★☆.pdf"
    },
    {
        id: 13,
        title: "けんけんシュート",
        category: "shoot",
        categories: ["shoot", "balance", "proprioceptive", "concentration"],
        difficulty: "★☆",
        description: "片足でのシュート練習。バランス感覚と固有覚刺激",
        filename: "けんけんシュート★☆.pdf"
    },
    {
        id: 14,
        title: "又抜きシュート",
        category: "shoot",
        categories: ["shoot", "bodyimage", "concentration"],
        difficulty: "★☆",
        description: "股抜きからのシュート練習。ボディイメージと集中力",
        filename: "又抜きシュート★☆.pdf"
    },
    {
        id: 15,
        title: "ゲート通過シュート",
        category: "shoot",
        categories: ["shoot", "concentration", "bodyimage"],
        difficulty: "★☆",
        description: "ゲートを通過してからのシュート。精密な動作制御",
        filename: "ゲート通過シュート★☆.pdf"
    },
    {
        id: 16,
        title: "さまざまなシュート",
        category: "shoot",
        categories: ["shoot", "switching", "bodyimage", "proprioceptive"],
        difficulty: "★☆",
        description: "いろいろな種類のシュート練習。切り替えと感覚統合",
        filename: "さまざまなシュート★☆.pdf"
    },
    {
        id: 17,
        title: "ボール集めゲーム",
        category: "game",
        categories: ["game", "concentration", "vestibular", "switching"],
        difficulty: "★☆",
        description: "ボールを集めるゲーム形式の練習。素早い判断と動き",
        filename: "ボール集めゲーム★☆.pdf"
    },
    {
        id: 18,
        title: "爆弾ゲーム",
        category: "game",
        categories: ["game", "switching", "vestibular", "concentration"],
        difficulty: "★☆",
        description: "爆弾に見立てたボールを使ったゲーム。切り替えと集中力",
        filename: "爆弾ゲーム★☆.pdf"
    },
    {
        id: 19,
        title: "たまご落としゲーム",
        category: "game",
        categories: ["game", "tactile", "concentration", "proprioceptive"],
        difficulty: "★☆",
        description: "卵に見立てたボールを使ったゲーム。繊細なコントロール",
        filename: "たまご落としゲーム★☆.pdf"
    },
    {
        id: 20,
        title: "逆鬼ごっこ",
        category: "game",
        categories: ["game", "vestibular", "switching", "concentration"],
        difficulty: "★☆",
        description: "通常と逆の鬼ごっこ。認知的な切り替えと前庭覚刺激",
        filename: "逆鬼ごっこ★☆.pdf"
    },
    {
        id: 21,
        title: "試合",
        category: "match",
        categories: ["match", "competition", "switching", "concentration"],
        difficulty: "★☆",
        description: "実際の試合形式での練習。勝ち負けの経験と総合的な能力",
        filename: "試合★☆.pdf"
    },
    {
        id: 22,
        title: "サッカー療育ウォーミングアップ編",
        category: "warmup",
        categories: ["warmup", "flexibility", "bodyimage", "balance"],
        difficulty: "総合",
        description: "ウォーミングアップの総合ガイド",
        filename: "サッカー療育ウォーミングアップ編.pdf"
    },
    {
        id: 23,
        title: "サッカー療育ドリブル編",
        category: "dribble",
        categories: ["dribble", "concentration", "switching", "bodyimage"],
        difficulty: "総合",
        description: "ドリブル技術の総合ガイド",
        filename: "サッカー療育ドリブル編.pdf"
    },
    {
        id: 24,
        title: "サッカー療育シュート編",
        category: "shoot",
        categories: ["shoot", "concentration", "bodyimage", "proprioceptive"],
        difficulty: "総合",
        description: "シュート技術の総合ガイド",
        filename: "サッカー療育シュート編.pdf"
    },
    {
        id: 25,
        title: "サッカー療育対人編",
        category: "match",
        categories: ["match", "competition", "switching", "concentration"],
        difficulty: "総合",
        description: "対人練習の総合ガイド",
        filename: "サッカー療育対人編.pdf"
    }
];

// 現在のカテゴリフィルター
let currentCategory = 'all';
let currentPracticeCategory = 'all';

// 生成されたコンテンツを保存（修正用）
let lastGeneratedRecord = '';
let lastRecordData = null;
let lastGeneratedPlan = '';
let lastPlanData = null;
let lastGeneratedReview = '';
let lastReviewData = null;

/**
 * HTMLコンテンツからPDFを生成
 * @param {string} htmlContent - 完全なHTMLドキュメント
 * @param {string} fileName - ファイル名（拡張子なし）
 * @returns {Promise<Blob>} PDFのBlob
 */
async function generatePDFFromHTML(htmlContent, fileName) {
    // 印刷ボタンを除去したHTMLを作成
    let cleanHTML = htmlContent.replace(/<button[^>]*class="print-button"[^>]*>.*?<\/button>/gi, '');
    cleanHTML = cleanHTML.replace(/<button[^>]*onclick="window\.print\(\)"[^>]*>.*?<\/button>/gi, '');

    // 一時的なdivを作成
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = cleanHTML;
    tempDiv.style.position = 'absolute';
    tempDiv.style.left = '-9999px';
    tempDiv.style.width = '210mm';  // A4幅
    document.body.appendChild(tempDiv);

    // レンダリングを待つ
    await new Promise(resolve => setTimeout(resolve, 500));

    // PDF生成オプション
    const opt = {
        margin: 10,
        filename: `${fileName}.pdf`,
        image: { type: 'jpeg', quality: 0.95 },
        html2canvas: {
            scale: 2,
            useCORS: true,
            logging: true,  // デバッグ用
            allowTaint: true,
            backgroundColor: '#ffffff',
            windowWidth: 800
        },
        jsPDF: {
            unit: 'mm',
            format: 'a4',
            orientation: 'portrait'
        }
    };

    try {
        // PDFをBlobとして生成
        const pdfBlob = await html2pdf().set(opt).from(tempDiv).outputPdf('blob');

        // 一時divを削除
        document.body.removeChild(tempDiv);

        return pdfBlob;
    } catch (error) {
        document.body.removeChild(tempDiv);
        console.error('PDF生成エラー:', error);
        throw error;
    }
}

// マークダウンを画面用に変換する関数 convertMarkdownToHTML は markdown-renderer.js にある（index.html で先に読み込む）。
// 2026-12: ここにあった同じ名前の古い版が後から上書きして、行間の修正が効かなかったので削除した。

// ページ読み込み時の初期化
document.addEventListener('DOMContentLoaded', function() {
    // localStorageの無効なAPIキーをクリア
    const savedKey = localStorage.getItem('gemini_api_key');
    if (savedKey && (savedKey.includes('github.com') || savedKey.includes('http://') || savedKey.includes('https://'))) {
        console.warn('Clearing invalid API key from localStorage:', savedKey);
        localStorage.removeItem('gemini_api_key');
    }

    // Gemini APIの初期化
    initializeGeminiAPI();

    // Handle URL parameters (for redirect from assessment form)
    const urlParams = new URLSearchParams(window.location.search);
    const tab = urlParams.get('tab');
    const subtab = urlParams.get('subtab');
    const childName = urlParams.get('childName');

    // URLパラメータに基づいてタブを切り替え
    if (tab) {
        // ai-tools は ai-assessment にマッピング（後方互換性）
        const resolvedTab = (tab === 'ai-tools') ? 'ai-assessment' : tab;
        // メインタブを切り替え
        const mainTabButton = document.querySelector(`[data-tab="${resolvedTab}"]`);
        if (mainTabButton) {
            mainTabButton.click();

            // サブタブがある場合は切り替え
            if (subtab && (resolvedTab === 'ai-assessment')) {
                setTimeout(() => {
                    const subTabButton = document.querySelector(`[data-ai-tab="${subtab}"]`);
                    if (subTabButton) {
                        subTabButton.click();
                    }
                }, 100);
            }
        }
    }

    // メインタブ切り替え機能
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // タブボタンのアクティブ状態を切り替え
            tabButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // タブコンテンツの表示を切り替え
            tabContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === targetTab) {
                    content.classList.add('active');
                    // AIアセスメント書類作成タブが開かれた場合、初期化
                    if (targetTab === 'ai-assessment') {
                        initializeAITabs();
                    }
                }
            });
        });
    });
    
    // AI機能内部のタブ切り替え
    const aiTabButtons = document.querySelectorAll('.ai-tab-button');
    const aiTabContents = document.querySelectorAll('.ai-tab-content');

    aiTabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetAITab = this.getAttribute('data-ai-tab');

            // タブボタンのアクティブ状態を切り替え
            aiTabButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            // タブコンテンツの表示を切り替え
            aiTabContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === 'ai-' + targetAITab) {
                    content.classList.add('active');
                    // 対応するフォームを表示
                    if (targetAITab === 'am-children') {
                        amLoadChildren();
                    } else if (targetAITab === 'am-new-assessment') {
                        // 静的コンテンツ（ボタンのみ）なので何もしない
                    } else if (targetAITab === 'am-assessments') {
                        amShowAllAssessments();
                    } else if (targetAITab === 'am-plans') {
                        amShowAllSupportPlans();
                    } else if (targetAITab === 'am-records') {
                        amShowAllReports();
                    } else if (targetAITab === 'memo-stock') {
                        showMemoStock();
                    } else if (targetAITab === 'batch-record') {
                        showBatchRecordForm();
                    } else if (targetAITab === 'csv-import') {
                        showCsvImportForm();
                    }
                }
            });
        });
    });
    
    // カテゴリフィルター機能
    const categoryButtons = document.querySelectorAll('.category-btn');
    categoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            currentCategory = this.getAttribute('data-category');
            displayResources();
        });
    });
    
    // 検索機能
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', function() {
        displayResources();
    });
    
    // 練習メニューのカテゴリフィルター機能
    const practiceCategoryButtons = document.querySelectorAll('.practice-category-btn');
    practiceCategoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            practiceCategoryButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            currentPracticeCategory = this.getAttribute('data-category');
            displayPracticeMenus();
        });
    });

    // 練習メニューの検索機能
    const practiceSearchInput = document.getElementById('practiceSearchInput');
    if (practiceSearchInput) {
        practiceSearchInput.addEventListener('input', function() {
            displayPracticeMenus();
        });
    }

    // 初期表示
    displayResources();
    displayPracticeMenus();
    initializeAITabs();

    // 資料アップロード（ドラッグ＆ドロップ）初期化＋アップロード済み資料の読み込み
    initResourceDropZone();
    loadUploadedResources();

    // Handle URL parameters to switch to specific tab and subtab
    if (tab && (tab === 'ai-tools' || tab === 'ai-assessment')) {
        // Switch to AI Assessment tab
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));

        const aiAssessmentButton = document.querySelector('.tab-button[data-tab="ai-assessment"]');
        const aiAssessmentContent = document.getElementById('ai-assessment');

        if (aiAssessmentButton && aiAssessmentContent) {
            aiAssessmentButton.classList.add('active');
            aiAssessmentContent.classList.add('active');

            // Switch to specific AI subtab
            if (subtab) {
                const aiTabButtons = document.querySelectorAll('.ai-tab-button');
                const aiTabContents = document.querySelectorAll('.ai-tab-content');

                aiTabButtons.forEach(btn => btn.classList.remove('active'));
                aiTabContents.forEach(content => content.classList.remove('active'));

                const targetButton = document.querySelector(`.ai-tab-button[data-ai-tab="${subtab}"]`);
                const targetContent = document.getElementById('ai-' + subtab);

                if (targetButton && targetContent) {
                    targetButton.classList.add('active');
                    targetContent.classList.add('active');

                    // Initialize the appropriate subtab
                    if (subtab === 'memo-stock') {
                        showMemoStock();
                    } else if (subtab === 'batch-record') {
                        showBatchRecordForm();
                    } else if (subtab === 'csv-import') {
                        showCsvImportForm();
                    } else if (subtab === 'am-children') {
                        amLoadChildren();
                    } else if (subtab === 'am-assessments') {
                        amShowAllAssessments();
                    } else if (subtab === 'am-plans') {
                        amShowAllSupportPlans();
                    } else if (subtab === 'am-records') {
                        amShowAllReports();
                    }
                }
            } else {
                // Default: load children list
                initializeAITabs();
            }
        }
    }
});

// AI機能タブの初期化
function initializeAITabs() {
    // 最初のタブ（児童一覧）を表示
    amLoadChildren();
}

// ============================================================
// 勉強会資料のアップロード（UIからのPDF追加）
// ============================================================

// アップロード済み資料（Firestore/localStorageから読み込み）
let uploadedResources = [];

function escapeResourceHtml(s) {
    return String(s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

// アップロード済み資料を読み込んで一覧を更新
async function loadUploadedResources() {
    try {
        const rows = await dataAdapter.getStudyResources();
        uploadedResources = rows.map(r => ({
            id: r.id,
            title: r.title,
            category: r.category || 'other',
            description: r.description || '',
            date: r.date || (r.createdAt ? String(r.createdAt).split('T')[0] : ''),
            tags: r.tags || [],
            isUploaded: true,
            hasFile: true
        }));
    } catch (e) {
        console.error('アップロード資料の読み込みエラー:', e);
        uploadedResources = [];
    }
    displayResources();
}

// ファイル選択ダイアログを開く
function triggerResourceFilePick() {
    const input = document.getElementById('resourceFileInput');
    if (input) input.click();
}

// アップロードフォーム（ファイル選択/ドロップ後に表示）
function showResourceUploadModal(file) {
    if (!file) return;
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
        showToast('PDFファイルを選択してください。');
        return;
    }
    const MAX_MB = 20;
    if (file.size > MAX_MB * 1024 * 1024) {
        showToast(`ファイルサイズが大きすぎます（最大${MAX_MB}MB）。\n選択されたファイル: ${(file.size / 1024 / 1024).toFixed(1)}MB`);
        return;
    }

    window._pendingResourceFile = file;
    const defaultTitle = file.name.replace(/\.pdf$/i, '');

    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
        <h2 style="color: #2e7d32; margin-bottom: 1.5rem;">勉強会資料を追加</h2>
        <p style="color:#666; margin-bottom:1rem;">ファイル: <strong>${escapeResourceHtml(file.name)}</strong>（${(file.size / 1024 / 1024).toFixed(1)}MB）</p>
        <form id="resourceUploadForm" onsubmit="submitResourceUpload(event)">
            <div class="form-group">
                <label for="resUploadTitle">タイトル <span style="color: #e74c3c;">*</span></label>
                <input type="text" id="resUploadTitle" required value="${escapeResourceHtml(defaultTitle)}">
            </div>
            <div class="form-group">
                <label for="resUploadDescription">説明</label>
                <textarea id="resUploadDescription" rows="3" placeholder="資料の内容を簡単に説明"></textarea>
            </div>
            <div class="form-group">
                <label for="resUploadCategory">カテゴリ</label>
                <select id="resUploadCategory">
                    <option value="soccer">サッカー療育</option>
                    <option value="aba">応用行動分析</option>
                    <option value="case">事例研究</option>
                    <option value="psychology">心理・支援スキル</option>
                    <option value="ai">AI・アプリ</option>
                    <option value="other">その他</option>
                </select>
            </div>
            <div class="form-group">
                <label for="resUploadTags">タグ（カンマ区切り・任意）</label>
                <input type="text" id="resUploadTags" placeholder="例：実行機能, 見立て, 特性理解">
            </div>
            <div id="resUploadProgress" style="display:none; margin:1rem 0; color:#2e7d32; font-weight:bold;"></div>
            <div style="display: flex; gap: 1rem; justify-content: flex-end; margin-top: 1.5rem;">
                <button type="button" class="btn-secondary" onclick="closeModal()">キャンセル</button>
                <button type="submit" class="btn-primary" id="resUploadSubmitBtn">アップロード</button>
            </div>
        </form>
    `;
    modal.classList.remove('hidden');
}

// アップロードを実行
async function submitResourceUpload(event) {
    event.preventDefault();
    const file = window._pendingResourceFile;
    if (!file) {
        showToast('ファイルが見つかりません。もう一度選択してください。');
        return;
    }
    const title = document.getElementById('resUploadTitle').value.trim();
    if (!title) {
        showToast('タイトルを入力してください。');
        return;
    }

    const submitBtn = document.getElementById('resUploadSubmitBtn');
    const progress = document.getElementById('resUploadProgress');
    submitBtn.disabled = true;
    submitBtn.textContent = 'アップロード中...';
    progress.style.display = 'block';
    progress.textContent = 'ファイルを読み込んでいます...';

    try {
        // PDFをbase64に変換
        const base64Data = await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => resolve(String(e.target.result).split(',')[1]);
            reader.onerror = () => reject(new Error('ファイルの読み込みに失敗しました'));
            reader.readAsDataURL(file);
        });

        const meta = {
            title: title,
            description: document.getElementById('resUploadDescription').value.trim(),
            category: document.getElementById('resUploadCategory').value,
            tags: document.getElementById('resUploadTags').value.split(',').map(t => t.trim()).filter(Boolean),
            date: new Date().toISOString().split('T')[0],
            fileName: file.name,
            fileSize: file.size
        };

        await dataAdapter.saveStudyResource(meta, base64Data, (done, total) => {
            progress.textContent = `アップロード中... ${Math.round(done / total * 100)}%（${done}/${total}）`;
        });

        window._pendingResourceFile = null;
        document.getElementById('resourceFileInput').value = '';
        closeModal();
        showToast('資料を追加しました！');
        await loadUploadedResources();
    } catch (e) {
        console.error('資料アップロードエラー:', e);
        showToast('アップロードに失敗しました: ' + e.message);
        submitBtn.disabled = false;
        submitBtn.textContent = 'アップロード';
        progress.style.display = 'none';
    }
}

// アップロード済みPDFを開く
async function openUploadedResourcePDF(id) {
    // ポップアップブロック回避のため、awaitの前にウィンドウを開いておく
    const win = window.open('about:blank', '_blank');
    try {
        const base64Data = await dataAdapter.getStudyResourcePdf(id);
        if (!base64Data) throw new Error('PDFデータが見つかりません');
        const bytes = atob(base64Data);
        const arr = new Uint8Array(bytes.length);
        for (let i = 0; i < bytes.length; i++) arr[i] = bytes.charCodeAt(i);
        const blob = new Blob([arr], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        if (win) {
            win.location = url;
        } else {
            window.open(url, '_blank');
        }
    } catch (e) {
        if (win) win.close();
        console.error('PDF取得エラー:', e);
        showToast('PDFの取得に失敗しました: ' + e.message);
    }
}

// アップロード済み資料を削除
async function deleteUploadedResource(id, title) {
    if (!confirm(`「${title}」を削除しますか？\nこの操作は元に戻せません。`)) return;
    try {
        await dataAdapter.deleteStudyResource(id);
        closeModal();
        showToast('削除しました。');
        await loadUploadedResources();
    } catch (e) {
        console.error('資料削除エラー:', e);
        showToast('削除に失敗しました: ' + e.message);
    }
}

// ドラッグ＆ドロップの初期化
function initResourceDropZone() {
    const dropZone = document.getElementById('resourceDropZone');
    const fileInput = document.getElementById('resourceFileInput');
    if (!dropZone || !fileInput) return;

    fileInput.addEventListener('change', () => {
        if (fileInput.files && fileInput.files[0]) {
            showResourceUploadModal(fileInput.files[0]);
        }
    });

    // 資料タブ全体でドロップを受け付ける（ゾーン外ドロップでブラウザがPDFを開くのを防ぐ）
    const resourcesTab = document.getElementById('resources');
    ['dragover', 'drop'].forEach(evt => {
        resourcesTab?.addEventListener(evt, (e) => e.preventDefault());
    });

    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.classList.add('dragover');
    });
    dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragover'));
    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.classList.remove('dragover');
        const file = e.dataTransfer?.files?.[0];
        if (file) showResourceUploadModal(file);
    });
}

// 資料を表示する関数
function displayResources() {
    const grid = document.getElementById('resourcesGrid');
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();

    // フィルタリング（固定資料＋アップロード資料を日付降順で統合）
    let filteredResources = [...uploadedResources, ...sampleResources]
        .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
    
    // カテゴリフィルター
    if (currentCategory !== 'all') {
        filteredResources = filteredResources.filter(resource => 
            resource.category === currentCategory
        );
    }
    
    // 検索フィルター
    if (searchTerm) {
        filteredResources = filteredResources.filter(resource => 
            resource.title.toLowerCase().includes(searchTerm) ||
            resource.description.toLowerCase().includes(searchTerm) ||
            resource.tags.some(tag => tag.toLowerCase().includes(searchTerm))
        );
    }
    
    // HTMLの生成
    grid.innerHTML = '';
    
    if (filteredResources.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #999;">該当する資料が見つかりませんでした。</p>';
        return;
    }
    
    filteredResources.forEach(resource => {
        const card = document.createElement('div');
        card.className = 'resource-card';
        card.onclick = () => openResourceModal(resource);
        
        const categoryLabel = getCategoryLabel(resource.category);
        
        card.innerHTML = `
            <span class="resource-type">${categoryLabel}</span>
            <h3>${escapeResourceHtml(resource.title)}</h3>
            <p>${escapeResourceHtml(resource.description)}</p>
            <div style="margin-top: 1rem; font-size: 0.85rem; color: #999;">
                ${resource.date}
            </div>
        `;
        tcDecorate(card, { key: resource.isUploaded || typeof resource.id !== 'number' ? '' : 'r_' + resource.id, category: resource.category });

        grid.appendChild(card);
    });
}

// カードをトレーディングカード風に組む: 上に絵、題名の帯、説明、右下に「ひらく」
// key の絵（images/cards/<key>.jpg）がなければ分野の絵（cat_<分野>.jpg）、それもなければ色の面だけにする
function tcDecorate(card, o) {
    const cat = (o.category || 'other').replace(/[^a-z]/g, '') || 'other';
    card.classList.add('tc', 'tc-' + cat);
    const body = document.createElement('div');
    body.className = 'tc-body';
    while (card.firstChild) body.appendChild(card.firstChild);
    const art = document.createElement('div');
    art.className = 'tc-art';
    const oldThumb = body.querySelector('.pm-card-thumb');
    if (oldThumb) oldThumb.remove();
    const catSrc = 'images/cards/cat_' + cat + '.jpg';
    const img = document.createElement('img');
    img.alt = '';
    img.loading = 'lazy';
    img.decoding = 'async';
    img.onerror = function () {
        if (img.dataset.fb) { art.classList.add('tc-noart'); img.remove(); return; }
        img.dataset.fb = '1';
        img.src = catSrc;
    };
    img.src = o.image || (o.key ? 'images/cards/' + o.key + '.jpg' : catSrc);
    if (!o.image && !o.key) img.dataset.fb = '1';
    art.appendChild(img);
    const head = body.querySelector('.practice-header, .resource-type');
    if (head) {
        const tags = document.createElement('div');
        tags.className = 'tc-tags';
        tags.appendChild(head);
        art.appendChild(tags);
    }
    const open = document.createElement('span');
    open.className = 'tc-open';
    open.textContent = 'ひらく \u203A';
    body.appendChild(open);
    card.appendChild(art);
    card.appendChild(body);
}

// 練習メニューの表示
function displayPracticeMenus() {
    const searchTerm = document.getElementById('practiceSearchInput')?.value.toLowerCase() || '';
    const grid = document.getElementById('practiceGrid');

    if (!grid) return;

    // アップロードされたメニューを結合
    const uploaded = JSON.parse(localStorage.getItem('uploadedPracticeMenus') || '[]');
    let filteredMenus = [...practiceMenus, ...uploaded];

    // カテゴリフィルター（categories配列を使用）
    if (currentPracticeCategory !== 'all') {
        filteredMenus = filteredMenus.filter(menu =>
            menu.categories && menu.categories.includes(currentPracticeCategory)
        );
    }

    // 検索フィルター
    if (searchTerm) {
        filteredMenus = filteredMenus.filter(menu =>
            menu.title.toLowerCase().includes(searchTerm) ||
            menu.description.toLowerCase().includes(searchTerm)
        );
    }

    // AI生成メニュー（拠点ごとに保存されたもの）
    const generatedMenus = (typeof PracticeMenuGen !== 'undefined')
        ? PracticeMenuGen.filtered(currentPracticeCategory, searchTerm)
        : [];

    // HTMLの生成
    grid.innerHTML = '';

    if (filteredMenus.length === 0 && generatedMenus.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #999;">該当する練習メニューが見つかりませんでした。</p>';
        return;
    }

    generatedMenus.forEach(menu => {
        const card = document.createElement('div');
        card.className = 'practice-card practice-card-generated';
        card.onclick = () => PracticeMenuGen.openSaved(menu.id);
        card.innerHTML = PracticeMenuGen.cardHtml(menu);
        tcDecorate(card, { category: menu.category, image: menu.imageData || '' });
        grid.appendChild(card);
    });

    filteredMenus.forEach(menu => {
        const card = document.createElement('div');
        card.className = 'practice-card';

        const categoryLabel = getPracticeCategoryLabel(menu.category);
        const difficultyClass = getDifficultyClass(menu.difficulty);

        if (menu.isUploaded) {
            // アップロードされたメニュー
            let footerHTML = '';
            if (menu.videoUrl) {
                const videoId = getYouTubeVideoId(menu.videoUrl);
                if (videoId) {
                    footerHTML += `<button class="btn-video" onclick="event.stopPropagation(); showYouTubeEmbed('${videoId}', '${menu.title.replace(/'/g, "\\'")}')">▶ 動画を見る</button>`;
                } else {
                    footerHTML += `<a href="${menu.videoUrl}" target="_blank" rel="noopener" class="btn-video" onclick="event.stopPropagation()">▶ 動画を見る</a>`;
                }
            }
            if (menu.pdfUrl) {
                footerHTML += `<a href="${menu.pdfUrl}" target="_blank" rel="noopener" class="view-pdf-btn" onclick="event.stopPropagation()">PDFを見る</a>`;
            }
            footerHTML += `<button class="btn-edit-uploaded" onclick="event.stopPropagation(); editUploadedMenu('${menu.id}')">編集</button>`;
            footerHTML += `<button class="btn-delete-menu" onclick="event.stopPropagation(); deleteUploadedMenu('${menu.id}')">削除</button>`;

            card.innerHTML = `
                <div class="practice-header">
                    <span class="practice-category-label">${categoryLabel}</span>
                    <span class="practice-difficulty ${difficultyClass}">${menu.difficulty}</span>
                    <span class="uploaded-badge">追加</span>
                </div>
                <h3>${menu.title}</h3>
                <p>${menu.description}</p>
                <div class="practice-footer" style="gap: 0.5rem; flex-wrap: wrap;">
                    ${footerHTML}
                </div>
            `;
        } else {
            // 標準メニュー - 紐付けられた動画があるかチェック
            const menuVideos = JSON.parse(localStorage.getItem('practiceMenuVideos') || '{}');
            const savedVideoUrl = menuVideos[menu.id] || '';

            let standardFooterHTML = '';
            if (savedVideoUrl) {
                const videoId = getYouTubeVideoId(savedVideoUrl);
                if (videoId) {
                    standardFooterHTML += `<button class="btn-video" onclick="event.stopPropagation(); showYouTubeEmbed('${videoId}', '${menu.title.replace(/'/g, "\\'")}')">▶ 動画</button>`;
                } else {
                    standardFooterHTML += `<a href="${savedVideoUrl}" target="_blank" rel="noopener" class="btn-video" onclick="event.stopPropagation()">▶ 動画</a>`;
                }
                standardFooterHTML += `<button class="btn-edit-video" onclick="event.stopPropagation(); editMenuVideo(${menu.id}, '${menu.title.replace(/'/g, "\\'")}')" title="動画を編集">編集</button>`;
            } else {
                standardFooterHTML += `<button class="btn-add-video" onclick="event.stopPropagation(); editMenuVideo(${menu.id}, '${menu.title.replace(/'/g, "\\'")}')" title="動画を追加">+ 動画</button>`;
            }
            card.onclick = () => openPracticeMenuPDF(menu);
            card.innerHTML = `
                <div class="practice-header">
                    <span class="practice-category-label">${categoryLabel}</span>
                    <span class="practice-difficulty ${difficultyClass}">${menu.difficulty}</span>
                </div>
                <h3>${menu.title}</h3>
                <p>${menu.description}</p>
                <div class="practice-footer" style="gap: 0.5rem; flex-wrap: wrap;">
                    ${standardFooterHTML}
                </div>
            `;
        }
        tcDecorate(card, { key: menu.isUploaded ? '' : 'p_' + menu.id, category: menu.category || (menu.categories && menu.categories[0]) });

        grid.appendChild(card);
    });
}

// 練習メニューのカテゴリラベルを取得
function getPracticeCategoryLabel(category) {
    const labels = {
        'warmup': 'ウォーミングアップ',
        'dribble': 'ドリブル',
        'shoot': 'シュート',
        'match': '対人・試合',
        'game': 'ゲーム',
        'concentration': '集中力強化',
        'switching': '切り替え強化',
        'competition': '勝ち負け',
        'vestibular': '前庭覚刺激',
        'proprioceptive': '固有覚刺激',
        'tactile': '触覚刺激',
        'flexibility': '柔軟性（稼働域）',
        'bodyimage': 'ボディイメージ',
        'balance': 'バランス',
        'support': '専門支援'
    };
    return labels[category] || 'その他';
}

// 難易度のクラスを取得
function getDifficultyClass(difficulty) {
    if (difficulty === '☆') return 'difficulty-easy';
    if (difficulty === '★☆') return 'difficulty-medium';
    return 'difficulty-advanced';
}

// 練習メニューのPDFを開く
function openPracticeMenuPDF(menu) {
    // GitHub Pages対応 - 相対パスとURLエンコーディング
    const isGitHubPages = window.location.hostname.includes('github.io');
    const baseUrl = isGitHubPages
        ? '/HeartUpApp/'
        : './';

    // ファイル名をエンコード（★☆などの特殊文字対応）
    const encodedFilename = menu.filename
        .replace(/★/g, '%E2%98%85')  // ★をURLエンコード
        .replace(/☆/g, '%E2%98%86');  // ☆をURLエンコード

    const pdfPath = `${baseUrl}practicemenu/${encodedFilename}`;

    // デバッグ用ログ（本番環境では削除可能）
    console.log('Opening PDF:', pdfPath);
    console.log('Original filename:', menu.filename);
    console.log('Encoded filename:', encodedFilename);
    console.log('Is GitHub Pages:', isGitHubPages);

    window.open(pdfPath, '_blank');
}

// カテゴリラベルを取得
function getCategoryLabel(category) {
    const labels = {
        'soccer': 'サッカー療育',
        'aba': '応用行動分析',
        'case': '事例研究',
        'psychology': '心理・支援スキル',
        'ai': 'AI・アプリ'
    };
    return labels[category] || 'その他';
}

// 資料モーダルを開く
function openResourceModal(resource) {
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modalBody');

    // 資料を開くボタンの処理
    let openButtonHTML;
    if (resource.isUploaded) {
        openButtonHTML = `<button class="btn-primary" onclick="openUploadedResourcePDF('${resource.id}')">資料を開く</button>`;
    } else if (resource.hasFile) {
        openButtonHTML = `<button class="btn-primary" onclick="openResourcePDF('${resource.filename}')">資料を開く</button>`;
    } else {
        openButtonHTML = `<button class="btn-primary" onclick="showToast('この資料のPDFファイルはまだ追加されていません。')">資料を開く</button>`;
    }

    // アップロード資料には削除ボタンを表示
    const deleteButtonHTML = resource.isUploaded
        ? `<button class="btn-secondary" style="color:#c62828; border-color:#ef9a9a;" onclick="deleteUploadedResource('${resource.id}', '${escapeResourceHtml(resource.title).replace(/'/g, "\\'")}')">削除</button>`
        : '';

    modalBody.innerHTML = `
        <h2 style="color: #2e7d32; margin-bottom: 1rem;">${escapeResourceHtml(resource.title)}</h2>
        <div style="margin-bottom: 1.5rem;">
            <span class="resource-type">${getCategoryLabel(resource.category)}</span>
            <span style="margin-left: 1rem; color: #666;">${resource.date}</span>
        </div>
        <div style="margin-bottom: 1.5rem;">
            ${resource.tags.map(tag => `<span style="display: inline-block; padding: 0.3rem 0.8rem; background: #e8f5e9; color: #2e7d32; border-radius: 15px; margin-right: 0.5rem; margin-bottom: 0.5rem; font-size: 0.9rem;">#${escapeResourceHtml(tag)}</span>`).join('')}
        </div>
        <p style="line-height: 1.8; color: #333; margin-bottom: 1.5rem;">${escapeResourceHtml(resource.description)}</p>
        <div style="padding: 1.5rem; background: #f8f9fa; border-radius: 10px; margin-bottom: 1.5rem;">
            <h3 style="color: #2e7d32; margin-bottom: 1rem;">資料について</h3>
            <p style="color: #666; line-height: 1.6;">
                この資料では、${escapeResourceHtml(resource.title)}について詳しく解説しています。
                実際の指導現場で活用できる具体的な方法や、注意すべきポイントなどを
                イラストや図表を交えて分かりやすく説明しています。
            </p>
        </div>
        <div style="display: flex; gap: 1rem; justify-content: center;">
            ${openButtonHTML}
            ${deleteButtonHTML}
            <button class="btn-secondary" onclick="closeModal()">閉じる</button>
        </div>
    `;

    modal.classList.remove('hidden');
}

// 資料PDFを開く
function openResourcePDF(filename) {
    // GitHub Pages対応
    const isGitHubPages = window.location.hostname.includes('github.io');
    const baseUrl = isGitHubPages
        ? '/HeartUpApp/'
        : './';

    const pdfPath = `${baseUrl}documents/${filename}`;

    console.log('Opening resource PDF:', pdfPath);
    console.log('Filename:', filename);

    window.open(pdfPath, '_blank');
}

// モーダルを閉じる
function closeModal() {
    const modal = document.getElementById('modal');
    modal.classList.add('hidden');
}

// 記録作成フォームを表示
async function showRecordForm() {
    const container = document.getElementById('recordToolContent');

    // dataAdapterからアセスメント一覧を取得（生徒選択用）
    const assessments = await dataAdapter.getAssessments();
    const supportPlans = await dataAdapter.getSupportPlans();
    const studentNames = [...new Set(Object.values(assessments).map(a => a.data?.childName).filter(Boolean))];

    // 生徒選択オプションを生成
    let studentOptions = '<option value="">選択してください</option>';
    studentNames.forEach(name => {
        studentOptions += `<option value="${name}">${name}</option>`;
    });

    container.innerHTML = `
        <form onsubmit="generateRecord(event)">
            <div class="form-group">
                <label>日付</label>
                <input type="date" id="recordDate" required value="${new Date().toISOString().split('T')[0]}">
            </div>

            <div class="form-group">
                <label>対象児童名</label>
                <div class="student-select-container">
                    <div style="display: flex; gap: 0.5rem; align-items: center; margin-bottom: 0.5rem;">
                        <input type="text" id="childNameSearch" placeholder="名前で検索..." oninput="filterRecordStudentOptions(this.value)" style="flex: 1;">
                        <button type="button" onclick="refreshStudentSelects()" style="padding: 0.5rem 1rem; background: #4CAF50; color: white; border: none; border-radius: 4px; cursor: pointer; white-space: nowrap;">更新</button>
                    </div>
                    <select id="childNameSelect" required onchange="onRecordStudentSelect(this.value)">
                        ${studentOptions}
                        <option value="__manual__">手動で入力</option>
                    </select>
                    <input type="text" id="childName" placeholder="児童名を入力" style="display: none; margin-top: 0.5rem;">
                </div>
            </div>

            <div id="recordAssessmentInfo" style="display: none; background: #e8f5e9; padding: 1rem; border-radius: 8px; margin-bottom: 1rem;"></div>

            <input type="hidden" id="supportPlanDataJson" value=''>
            
            <div class="form-group">
                <label>活動内容（複数選択可）</label>
                <div class="activity-checkboxes" id="activityTypeCheckboxes">
                    ${buildActivityCheckboxes('activityType')}
                </div>
                <p style="font-size: 0.85rem; color: #666; margin-top: 0.5rem;">※1つ以上選択してください</p>
            </div>
            
            <div class="form-group">
                <label>観察された様子</label>
                <textarea id="observation" placeholder="例: ボールを蹴る練習を楽しんでいた。友達とパスを交換できた。順番待ちで割り込む場面があり声かけで戻れた。" required></textarea>
                <div class="memo-tools">${typeof VoiceInput !== 'undefined' ? VoiceInput.button('observation') : ''}</div>
            </div>
            
            <div class="form-group">
                <label>特記事項</label>
                <input type="text" id="notes" placeholder="例: 集中力が向上、笑顔が多かった">
            </div>
            
            <div style="display: flex; gap: 1rem;">
                <button type="submit" class="btn-primary">記録を生成</button>
                <button type="button" class="btn-secondary" onclick="closeToolDetail()">キャンセル</button>
            </div>
        </form>
        
        <div id="generatedRecord" style="margin-top: 2rem; display: none;">
            <h3 style="color: #2e7d32; margin-bottom: 1rem;">生成された記録</h3>
            <div style="padding: 1.5rem; background: #f8f9fa; border-radius: 10px;" id="recordContent"></div>
            <div style="margin-top: 1rem; display: flex; gap: 1rem;">
                <button class="btn-primary" onclick="saveRecordManually()">保存</button>
                <button class="btn-secondary" onclick="printRecord()">PDF出力</button>
            </div>
            <div id="recordSaveStatus" style="margin-top: 0.5rem;"></div>

            <div style="margin-top: 2rem; padding-top: 2rem; border-top: 2px solid #e0e0e0;">
                <h4 style="color: #2e7d32; margin-bottom: 1rem;">修正・追加要望</h4>
                <div class="form-group">
                    <textarea id="recordRefinementRequest" placeholder="例: もっと具体的な表現にしてください、保護者向けに優しい言葉で書き直してください、5領域の評価をより詳しく記載してください" style="min-height: 100px;"></textarea>
                </div>
                <button class="btn-primary" onclick="refineRecord()">修正を依頼</button>
            </div>
        </div>
    `;
}

// 支援計画フォームを表示
async function showPlanForm() {
    const container = document.getElementById('planToolContent');

    // URLパラメータまたはdataAdapterからアセスメントデータを取得
    const urlParams = new URLSearchParams(window.location.search);
    const childNameParam = urlParams.get('childName');

    // dataAdapterからアセスメント一覧を取得（生徒選択用）
    const assessments = await dataAdapter.getAssessments();
    const studentNames = [...new Set(Object.values(assessments).map(a => a.data?.childName).filter(Boolean))];

    // 生徒選択オプションを生成
    let studentOptions = '<option value="">選択してください</option>';
    studentNames.forEach(name => {
        const selected = (name === childNameParam) ? 'selected' : '';
        studentOptions += `<option value="${name}" ${selected}>${name}</option>`;
    });

    container.innerHTML = `
        <form onsubmit="generatePlan(event)">
            <div class="form-group">
                <label>対象児童名</label>
                <div class="student-select-container">
                    <div style="display: flex; gap: 0.5rem; align-items: center; margin-bottom: 0.5rem;">
                        <input type="text" id="planChildNameSearch" placeholder="名前で検索..." oninput="filterPlanStudentOptions(this.value)" style="flex: 1;">
                        <button type="button" onclick="refreshStudentSelects()" style="padding: 0.5rem 1rem; background: #4CAF50; color: white; border: none; border-radius: 4px; cursor: pointer; white-space: nowrap;">更新</button>
                    </div>
                    <select id="planChildNameSelect" required onchange="onPlanStudentSelect(this.value)">
                        ${studentOptions}
                        <option value="__manual__">手動で入力</option>
                    </select>
                    <input type="text" id="planChildName" placeholder="児童名を入力" style="display: none; margin-top: 0.5rem;">
                </div>
            </div>

            <div id="planAssessmentInfo" style="display: none; background: #e8f5e9; padding: 1rem; border-radius: 8px; margin-bottom: 1rem;"></div>

            <div class="form-group">
                <label>年齢</label>
                <input type="number" id="childAge" min="3" max="18" placeholder="例: 8" required>
            </div>

            <div class="form-group">
                <label>優先課題領域（5つの発達領域から最も気になる領域を選択）</label>
                <select id="priorityArea" required>
                    <option value="">選択してください</option>
                    <option value="健康・生活">健康・生活</option>
                    <option value="運動・感覚">運動・感覚</option>
                    <option value="認知・行動">認知・行動</option>
                    <option value="言語・コミュニケーション">言語・コミュニケーション</option>
                    <option value="人間関係・社会性">人間関係・社会性</option>
                </select>
            </div>

            <div class="form-group">
                <label>現在の課題</label>
                <textarea id="currentIssues" placeholder="例: ボールコントロールが苦手、集団行動が困難" required></textarea>
            </div>

            <div class="form-group">
                <label>強み・得意なこと</label>
                <textarea id="strengths" placeholder="例: 走ることが好き、ルールの理解が早い" required></textarea>
            </div>

            <div class="form-group">
                <label>保護者の要望</label>
                <textarea id="parentRequest" placeholder="例: 友達と協力できるようになってほしい"></textarea>
            </div>

            <div class="form-group">
                <label>出力形式</label>
                <select id="planOutputFormat">
                    <option value="standard">標準形式</option>
                    <option value="official-support">公式様式（専門的支援実施計画）</option>
                    <option value="official-individual">公式様式（個別支援計画）</option>
                </select>
            </div>

            <input type="hidden" id="assessmentDataJson" value=''>

            <div style="display: flex; gap: 1rem;">
                <button type="submit" class="btn-primary">計画を生成</button>
                <button type="button" class="btn-secondary" onclick="closeToolDetail()">キャンセル</button>
            </div>
        </form>

        <div id="generatedPlan" style="margin-top: 2rem; display: none;">
            <h3 style="color: #2e7d32; margin-bottom: 1rem;">生成された支援計画</h3>
            <div style="padding: 1.5rem; background: #f8f9fa; border-radius: 10px;" id="planContent"></div>
            <div style="margin-top: 1rem; display: flex; gap: 1rem;">
                <button class="btn-primary" onclick="saveSupportPlanManually()">保存</button>
                <button class="btn-secondary" onclick="printSupportPlan()">PDF出力</button>
            </div>
            <div id="planSaveStatus" style="margin-top: 0.5rem;"></div>

            <div style="margin-top: 2rem; padding-top: 2rem; border-top: 2px solid #e0e0e0;">
                <h4 style="color: #2e7d32; margin-bottom: 1rem;">修正・追加要望</h4>
                <div class="form-group">
                    <textarea id="planRefinementRequest" placeholder="例: 短期目標をもっと具体的にしてください、家族支援計画を充実させてください、優先課題領域に焦点を当ててください" style="min-height: 100px;"></textarea>
                </div>
                <button class="btn-primary" onclick="refinePlan()">修正を依頼</button>
            </div>
        </div>
    `;

    // URLパラメータで生徒名が指定されている場合、自動選択
    if (childNameParam) {
        setTimeout(() => {
            onPlanStudentSelect(childNameParam);
        }, 100);
    }
}

// 成長振り返りフォームを表示
async function showReviewForm() {
    const container = document.getElementById('reviewToolContent');

    // dataAdapterからアセスメント一覧を取得（生徒選択用）
    const assessments = await dataAdapter.getAssessments();
    const studentNames = [...new Set(Object.values(assessments).map(a => a.data?.childName).filter(Boolean))];

    let studentOptions = '<option value="">選択してください</option>';
    studentNames.forEach(name => {
        studentOptions += `<option value="${name}">${name}</option>`;
    });

    container.innerHTML = `
        <form onsubmit="generateReview(event)">
            <div class="form-group">
                <label>対象児童名</label>
                <div class="student-select-container">
                    <div style="display: flex; gap: 0.5rem; align-items: center; margin-bottom: 0.5rem;">
                        <input type="text" id="reviewChildNameSearch" placeholder="名前で検索..." oninput="filterReviewStudentOptions(this.value)" style="flex: 1;">
                        <button type="button" onclick="refreshStudentSelects()" style="padding: 0.5rem 1rem; background: #4CAF50; color: white; border: none; border-radius: 4px; cursor: pointer; white-space: nowrap;">更新</button>
                    </div>
                    <select id="reviewChildNameSelect" required onchange="loadStudentDataForReview(this.value)">
                        ${studentOptions}
                        <option value="__manual__">手動で入力</option>
                    </select>
                    <input type="text" id="reviewChildNameManual" placeholder="児童名を入力" style="display: none; margin-top: 0.5rem;">
                </div>
            </div>

            <div class="form-group">
                <label>評価期間</label>
                <div style="display: flex; gap: 1rem; align-items: center;">
                    <input type="date" id="startDate" required>
                    <span>〜</span>
                    <input type="date" id="endDate" required value="${new Date().toISOString().split('T')[0]}">
                </div>
            </div>

            <div class="form-group">
                <label>設定していた目標</label>
                <textarea id="goals" placeholder="例: ボールを正確に蹴れるようになる、友達とパス交換ができる" required></textarea>
            </div>

            <div class="form-group">
                <label>期間中の主な活動記録</label>
                <textarea id="activities" placeholder="例: 週2回の個別練習、月1回のミニゲーム参加" required></textarea>
            </div>

            <div class="form-group">
                <label>観察された変化</label>
                <textarea id="changes" placeholder="例: ボールコントロールが向上、積極的に参加するようになった" required></textarea>
            </div>

            <div style="display: flex; gap: 1rem;">
                <button type="submit" class="btn-primary">振り返りを生成</button>
                <button type="button" class="btn-secondary" onclick="closeToolDetail()">キャンセル</button>
            </div>
        </form>

        <div id="generatedReview" style="margin-top: 2rem; display: none;">
            <h3 style="color: #2e7d32; margin-bottom: 1rem;">成長の振り返りレポート</h3>
            <div style="padding: 1.5rem; background: #f8f9fa; border-radius: 10px;" id="reviewContent"></div>
            <div style="margin-top: 1rem; display: flex; gap: 1rem;">
                <button class="btn-primary" onclick="saveReviewManually()">保存</button>
                <button class="btn-secondary" onclick="printReview()">印刷</button>
            </div>

            <div style="margin-top: 2rem; padding-top: 2rem; border-top: 2px solid #e0e0e0;">
                <h4 style="color: #2e7d32; margin-bottom: 1rem;">修正・追加要望</h4>
                <div class="form-group">
                    <textarea id="reviewRefinementRequest" placeholder="例: 各領域の成長をもっと詳しく分析してください、保護者へのメッセージを充実させてください、具体的な数値や事例を追加してください" style="min-height: 100px;"></textarea>
                </div>
                <button class="btn-primary" onclick="refineReview()">修正を依頼</button>
            </div>
        </div>
    `;
}

// 生徒選択時にlocalStorageからデータを読み込む
async function loadStudentDataForReview(studentName) {
    const manualInput = document.getElementById('reviewChildNameManual');

    if (studentName === '__manual__') {
        manualInput.style.display = 'block';
        manualInput.required = true;
        return;
    } else {
        manualInput.style.display = 'none';
        manualInput.required = false;
    }

    if (!studentName) return;

    // dataAdapterからデータを自動入力
    const assessments = await dataAdapter.getAssessments();
    const dailyReports = await dataAdapter.getDailyReports();

    // 該当児童の記録を活動記録に自動入力
    const childReports = Object.values(dailyReports).filter(r => r.childName === studentName);
    if (childReports.length > 0) {
        const activitiesSummary = childReports
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 10)
            .map(r => {
                const date = new Date(r.createdAt).toLocaleDateString('ja-JP');
                const activity = r.activity || '';
                return `${date}: ${activity}`;
            }).join('\n');
        document.getElementById('activities').value = activitiesSummary;
    }
}

// 振り返りレポートを印刷
function printReview() {
    const reviewContent = document.getElementById('reviewContent').innerHTML;
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>振り返りレポート</title>
            <style>
                body { font-family: 'Hiragino Kaku Gothic ProN', sans-serif; padding: 40px; }
            </style>
        </head>
        <body>
            ${reviewContent}
            <script>window.print(); window.close();</script>
        </body>
        </html>
    `);
    printWindow.document.close();
}

// 振り返りレポートを手動保存（localStorageに保存）
async function saveReviewManually() {
    if (!lastGeneratedReview || !lastReviewData) {
        showToast('先に振り返りレポートを生成してください');
        return;
    }

    const childName = lastReviewData.childName;
    const endDate = lastReviewData.endDate;
    const fileName = `${childName}_振り返り_${endDate}.html`;
    await dataAdapter.saveReview(fileName, lastGeneratedReview, childName, lastReviewData);
    showToast('振り返りレポートを保存しました');
}

// ツール詳細を閉じる（現在は使用していないが、互換性のため残す）
function closeToolDetail() {
    // タブ形式になったため、この関数は不要だが互換性のため残す
}

// 記録を生成
async function generateRecord(event) {
    event.preventDefault();

    const date = document.getElementById('recordDate').value;
    // プルダウンまたは手動入力から生徒名を取得
    const selectValue = document.getElementById('childNameSelect').value;
    const childName = (selectValue === '__manual__')
        ? document.getElementById('childName').value
        : selectValue;

    // チェックボックスから選択された活動を取得（複数選択対応）
    const selectedActivities = [];
    document.querySelectorAll('#activityTypeCheckboxes input[type="checkbox"]:checked').forEach(checkbox => {
        selectedActivities.push(checkbox.value);
    });

    // 活動が選択されているか確認
    if (selectedActivities.length === 0) {
        showToast('活動内容を1つ以上選択してください');
        return;
    }

    const observation = document.getElementById('observation').value;
    const notes = document.getElementById('notes').value;

    // グローバル定数ACTIVITY_LABELSを使用

    // 選択された活動のラベルを取得
    const activityTypeLabels = selectedActivities.map(a => ACTIVITY_LABELS[a] || a).join('、');

    // ローディング表示
    document.getElementById('recordContent').innerHTML = '<div class="ai-loading"><img src="soccerball.png" alt="読み込み中" class="ai-loading-ball"><span class="ai-loading-text">AIが記録を生成中...</span></div>';
    document.getElementById('generatedRecord').style.display = 'block';

    try {
        // 支援計画データを取得
        const supportPlanDataJson = document.getElementById('supportPlanDataJson')?.value;
        let supportPlanData = null;
        if (supportPlanDataJson) {
            try {
                supportPlanData = JSON.parse(supportPlanDataJson);
            } catch (e) {
                console.error('Failed to parse support plan data:', e);
            }
        }

        let generatedText = '';

        // Gemini APIを使用して生成
        if (geminiAPI.isInitialized()) {
            const locCtx = await dataAdapter.getChildLocationContext(childName);
            const recordData = {
                date,
                childName,
                activityType: activityTypeLabels,
                activities: selectedActivities,
                observation,
                notes,
                nonSoccer: resolveNonSoccer(locCtx, selectedActivities),
                supportPlan: supportPlanData  // 支援計画データを追加
            };

            generatedText = await geminiAPI.generateRecord(recordData);
            document.getElementById('recordContent').innerHTML = convertMarkdownToHTML(generatedText);

            // 修正用に保存
            lastGeneratedRecord = generatedText;
            lastRecordData = recordData;
        } else {
            // APIが設定されていない場合はデフォルトのテキストを使用
            generatedText = `【活動記録】

日付: ${date}
対象児童: ${childName}
活動内容: ${activityTypeLabels}

◆ 活動の様子
${childName}さんは、本日の${activityTypeLabels}に参加しました。
${observation}

◆ 観察と評価
活動を通じて、${childName}さんの積極的な取り組みが見られました。
${notes ? `特に、${notes}という点が印象的でした。` : ''}
今回の活動では、運動スキルの向上だけでなく、社会性の発達においても良い変化が観察されました。

◆ 次回への課題
今回の成功体験を基に、次回はより発展的な活動にチャレンジすることで、
さらなる成長が期待できます。引き続き、本人のペースを大切にしながら
支援を継続していきます。

記録者: ＿＿＿＿＿＿

※ Gemini APIを設定すると、より詳細な記録が自動生成されます`;

            document.getElementById('recordContent').textContent = generatedText;
            lastGeneratedRecord = generatedText;
            lastRecordData = { date, childName, activityType: activityTypeLabels, activities: selectedActivities, observation, notes };
        }

    } catch (error) {
        console.error('記録生成エラー:', error);
        document.getElementById('recordContent').innerHTML = `
            <div style="color: #d32f2f;">
                エラーが発生しました: ${error.message}<br>
                <small>APIキーはVercel環境変数から自動的に注入されます。</small>
            </div>
        `;
    }
}

// 記録のHTMLを生成
function generateRecordHTML(childName, date, content, recordData) {
    const formattedContent = convertMarkdownToHTML(content);
    return `<!DOCTYPE html>
<html lang="ja">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${childName} 活動記録 ${date}</title>
    <style>
        body {
            font-family: 'Hiragino Kaku Gothic ProN', 'Hiragino Sans', 'Yu Gothic', 'Meiryo', sans-serif;
            padding: 40px;
            background-color: #f5f5f5;
            line-height: 1.8;
            color: #333;
        }
        .record-sheet {
            max-width: 800px;
            margin: 0 auto;
            background: white;
            padding: 40px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            border-radius: 8px;
        }
        .header {
            text-align: center;
            margin-bottom: 30px;
            padding-bottom: 20px;
            border-bottom: 3px solid #2e7d32;
        }
        .header h1 {
            color: #2e7d32;
            font-size: 28px;
            margin-bottom: 10px;
        }
        .meta-info {
            display: flex;
            flex-wrap: wrap;
            gap: 20px;
            margin-bottom: 30px;
            padding: 20px;
            background: linear-gradient(135deg, #e8f5e9 0%, #f1f8e9 100%);
            border-radius: 12px;
            border-left: 4px solid #2e7d32;
        }
        .meta-item {
            display: flex;
            gap: 8px;
            align-items: center;
        }
        .meta-label {
            font-weight: bold;
            color: #2e7d32;
        }
        .content {
            color: #333;
        }
        .content h1, .content h2, .content h3, .content h4 {
            color: #2e7d32;
            margin-top: 2rem;
            margin-bottom: 1rem;
        }
        .content h2 {
            font-size: 1.4rem;
            border-bottom: 2px solid #4caf50;
            padding-bottom: 0.5rem;
            margin-top: 2.5rem;
        }
        .content h3 {
            font-size: 1.2rem;
            border-left: 4px solid #4caf50;
            padding-left: 12px;
            margin-top: 2rem;
        }
        .section-box {
            background: #fafafa;
            border-radius: 8px;
            padding: 20px;
            margin: 1.5rem 0;
            border: 1px solid #e0e0e0;
        }
        .highlight-box {
            background: linear-gradient(135deg, #fff8e1 0%, #ffecb3 100%);
            border-radius: 8px;
            padding: 15px 20px;
            margin: 1rem 0;
            border-left: 4px solid #ff9800;
        }
        .print-button {
            display: block;
            margin: 30px auto;
            padding: 12px 30px;
            background: linear-gradient(135deg, #4caf50 0%, #66bb6a 100%);
            color: white;
            border: none;
            border-radius: 25px;
            font-size: 16px;
            cursor: pointer;
        }
        .print-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(76, 175, 80, 0.4);
        }
        @media print {
            .print-button { display: none; }
            body { padding: 0; margin: 0; background: white; }
            .record-sheet { 
                max-width: 100%; margin: 0; padding: 20px; box-shadow: none; 
            }
            table { page-break-inside: auto; }
            tr { page-break-inside: avoid; page-break-after: auto; }
            thead { display: table-header-group; }
        }
    </style>
</head>
<body>
    <div class="record-sheet">
        <div class="header">
            <h1>活動記録</h1>
        </div>
        <div class="meta-info">
            <div class="meta-item">
                <span class="meta-label">日付:</span>
                <span>${date}</span>
            </div>
            <div class="meta-item">
                <span class="meta-label">児童名:</span>
                <span>${childName}</span>
            </div>
            <div class="meta-item">
                <span class="meta-label">活動:</span>
                <span>${recordData.activityType || ''}</span>
            </div>
        </div>
        <div class="content">${formattedContent}</div>
        <button class="print-button" onclick="window.print()">印刷する</button>
    </div>
</body>
</html>`;
}

// 記録を手動保存（localStorageに保存）
async function saveRecordManually() {
    if (!lastGeneratedRecord || !lastRecordData) {
        showToast('先に記録を生成してください');
        return;
    }

    const childName = lastRecordData.childName;
    const date = lastRecordData.date;
    const statusDiv = document.getElementById('recordSaveStatus');

    const fileName = `${childName}_記録_${date}.html`;
    try {
        await dataAdapter.saveDailyReport(fileName, lastGeneratedRecord, childName, date, { activity: lastRecordData.activityType });
    } catch (e) {
        statusDiv.innerHTML = `<div style="padding: 0.75rem; background: #ffebee; border-radius: 8px; color: #c62828;">${e.message}</div>`;
        return;
    }
    statusDiv.innerHTML = '<div style="padding: 0.75rem; background: #e8f5e9; border-radius: 8px; color: #2e7d32;">保存しました</div>';
}

// 記録を印刷
function printRecord() {
    const recordContent = document.getElementById('recordContent').innerHTML;
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>活動記録</title>
            <style>
                body { font-family: 'Hiragino Kaku Gothic ProN', sans-serif; padding: 40px; line-height: 1.8; }
            </style>
        </head>
        <body>
            <h1 style="color: #2e7d32; text-align: center; border-bottom: 3px solid #2e7d32; padding-bottom: 10px;">活動記録</h1>
            ${recordContent}
            <script>window.print(); window.close();</script>
        </body>
        </html>
    `);
    printWindow.document.close();
}

// 支援計画を生成
async function generatePlan(event) {
    event.preventDefault();

    // プルダウンまたは手動入力から生徒名を取得
    const selectValue = document.getElementById('planChildNameSelect').value;
    const childName = (selectValue === '__manual__')
        ? document.getElementById('planChildName').value
        : selectValue;
    const age = document.getElementById('childAge').value;
    const priorityArea = document.getElementById('priorityArea').value;
    const issues = document.getElementById('currentIssues').value;
    const strengths = document.getElementById('strengths').value;
    const parentRequest = document.getElementById('parentRequest').value;
    const outputFormat = document.getElementById('planOutputFormat')?.value || 'standard';

    // アセスメントデータを取得
    const assessmentDataJson = document.getElementById('assessmentDataJson').value;
    let assessmentData = null;
    if (assessmentDataJson) {
        try {
            assessmentData = JSON.parse(assessmentDataJson);
        } catch (e) {
            console.error('Failed to parse assessment data:', e);
        }
    }

    // ローディング表示
    document.getElementById('planContent').innerHTML = '<div class="ai-loading"><img src="soccerball.png" alt="読み込み中" class="ai-loading-ball"><span class="ai-loading-text">AIが支援計画を生成中...</span></div>';
    document.getElementById('generatedPlan').style.display = 'block';

    try {
        if (geminiAPI.isInitialized()) {
            const planLocCtx = await dataAdapter.getChildLocationContext(childName);
            const planData = {
                childName,
                age,
                priorityArea,
                issues,
                strengths,
                parentRequest,
                nonSoccer: planLocCtx.soccerMode === 'none' || (!planLocCtx.soccerMode && !!planLocCtx.noSoccer),
                soccerPartial: planLocCtx.soccerMode === 'partial',
                assessmentData  // アセスメントデータを追加
            };

            // 出力形式に応じて異なる生成処理を実行
            let generatedText;
            if (outputFormat === 'official-support') {
                // 公式様式（専門的支援実施計画）
                const assessmentSummary = assessmentData ? JSON.stringify(assessmentData, null, 2) : `課題: ${issues}\n強み: ${strengths}`;
                const officialData = await geminiAPI.generateOfficialSupportPlan({
                    childName,
                    diagnosis: assessmentData?.diagnosis || '',
                    certificateNumber: assessmentData?.certificateNumber || '',
                    supportPeriod: `${new Date().getFullYear()}年${new Date().getMonth() + 1}月〜`,
                    assessmentSummary
                });
                generatedText = renderOfficialSupportPlan(childName, officialData);
                window.lastOfficialPlanData = { type: 'support', data: officialData, childName };
            } else if (outputFormat === 'official-individual') {
                // 公式様式（個別支援計画）
                const assessmentSummary = assessmentData ? JSON.stringify(assessmentData, null, 2) : `課題: ${issues}\n強み: ${strengths}`;
                const today = new Date();
                const endDate = new Date(today);
                endDate.setMonth(endDate.getMonth() + 6);
                const officialData = await geminiAPI.generateOfficialIndividualPlan({
                    childName,
                    nonSoccer: planLocCtx.soccerMode === 'none' || (!planLocCtx.soccerMode && !!planLocCtx.noSoccer),
                    soccerPartial: planLocCtx.soccerMode === 'partial',
                    diagnosis: assessmentData?.diagnosis || '',
                    certificateNumber: assessmentData?.certificateNumber || '',
                    startDate: today.toLocaleDateString('ja-JP'),
                    endDate: endDate.toLocaleDateString('ja-JP'),
                    assessmentSummary
                });
                generatedText = renderOfficialIndividualPlan(childName, officialData);
                window.lastOfficialPlanData = { type: 'individual', data: officialData, childName };
            } else {
                // 標準形式
                generatedText = await geminiAPI.generateSupportPlan(planData);
                window.lastOfficialPlanData = null;
            }

            const renderedText = (outputFormat === 'standard') ? convertMarkdownToHTML(generatedText) : generatedText;
            document.getElementById('planContent').innerHTML = renderedText;

            // 修正用に保存
            lastGeneratedPlan = generatedText;
            lastPlanData = planData;
            lastPlanData.outputFormat = outputFormat;

            // 支援計画を保存
            const planKey = `${childName}_plan_${Date.now()}`;
            await dataAdapter.saveSupportPlan(planKey, generatedText, childName, {
                age, priorityArea, issues, strengths, parentRequest, outputFormat
            }, 'support');
            console.log('Support plan saved:', planKey);
        } else {
            // デフォルトのHTML
            const planHTML = `
        <h4 style="color: #2e7d32; margin-bottom: 1rem;">個別支援計画書</h4>
        
        <div style="margin-bottom: 1.5rem;">
            <strong>対象児童:</strong> ${childName}（${age}歳）<br>
            <strong>作成日:</strong> ${new Date().toLocaleDateString('ja-JP')}
        </div>
        
        <div style="margin-bottom: 1.5rem;">
            <h5 style="color: #ff9800; margin-bottom: 0.5rem;">短期目標（1-3ヶ月）</h5>
            <ul style="line-height: 1.8;">
                <li>基本的なボールタッチに慣れる</li>
                <li>指示を聞いて行動できる機会を増やす</li>
                <li>${strengths}を活かした活動を中心に自信をつける</li>
            </ul>
        </div>
        
        <div style="margin-bottom: 1.5rem;">
            <h5 style="color: #ff9800; margin-bottom: 0.5rem;">中期目標（3-6ヶ月）</h5>
            <ul style="line-height: 1.8;">
                <li>${issues}の改善に向けた段階的な練習</li>
                <li>ペアやグループでの協力活動への参加</li>
                ${parentRequest ? `<li>${parentRequest}を意識した支援</li>` : ''}
            </ul>
        </div>
        
        <div style="margin-bottom: 1.5rem;">
            <h5 style="color: #ff9800; margin-bottom: 0.5rem;">長期目標（1年）</h5>
            <ul style="line-height: 1.8;">
                <li>チーム活動への積極的な参加</li>
                <li>自己効力感の向上と社会性の発達</li>
                <li>運動スキルの総合的な向上</li>
            </ul>
        </div>
        
        <div style="margin-bottom: 1.5rem;">
            <h5 style="color: #2e7d32; margin-bottom: 0.5rem;">支援方法</h5>
            <p style="line-height: 1.8;">
                ・スモールステップでの目標設定<br>
                ・${strengths}を活用した活動設計<br>
                ・視覚的な指示と具体的なフィードバック<br>
                ・成功体験の積み重ねによる自信の構築
            </p>
        </div>
    
    <p style="margin-top: 1rem; font-size: 0.85rem; color: #666;">
        ※ Gemini APIを設定すると、より詳細な計画が自動生成されます
    </p>`;
            
            document.getElementById('planContent').innerHTML = planHTML;
        }
    } catch (error) {
        console.error('計画生成エラー:', error);
        document.getElementById('planContent').innerHTML = `
            <div style="color: #d32f2f;">
                エラーが発生しました: ${error.message}<br>
                <small>APIキーはVercel環境変数から自動的に注入されます。</small>
            </div>
        `;
    }
}

// 振り返りを生成
async function generateReview(event) {
    event.preventDefault();

    // 手動入力の場合は手動入力フィールドから取得
    let childName = document.getElementById('reviewChildNameSelect').value;
    if (childName === '__manual__') {
        childName = document.getElementById('reviewChildNameManual').value;
    }

    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    const goals = document.getElementById('goals').value;
    const activities = document.getElementById('activities').value;
    const changes = document.getElementById('changes').value;

    // dataAdapterからアセスメント・記録データを取得
    let assessmentData = null;
    let recordsData = null;

    try {
        const assessments = await dataAdapter.getAssessments();
        const matchingAssessment = Object.values(assessments).find(a => a.data?.childName === childName);
        if (matchingAssessment) assessmentData = [{ data: matchingAssessment.data }];

        const dailyReports = await dataAdapter.getDailyReports();
        const childReports = Object.values(dailyReports).filter(r => r.childName === childName);
        if (childReports.length > 0) recordsData = childReports;
    } catch (e) {
        console.warn('データ取得エラー:', e);
    }

    // ローディング表示
    document.getElementById('reviewContent').innerHTML = '<div class="ai-loading"><img src="soccerball.png" alt="読み込み中" class="ai-loading-ball"><span class="ai-loading-text">AIが振り返りレポートを生成中...</span></div>';
    document.getElementById('generatedReview').style.display = 'block';

    let generatedText = '';

    try {
        if (geminiAPI.isInitialized()) {
            const reviewLocCtx = await dataAdapter.getChildLocationContext(childName);
            const reviewData = {
                childName,
                nonSoccer: reviewLocCtx.soccerMode === 'none' || (!reviewLocCtx.soccerMode && !!reviewLocCtx.noSoccer),
                soccerPartial: reviewLocCtx.soccerMode === 'partial',
                startDate,
                endDate,
                goals,
                activities,
                changes,
                assessmentData,  // アセスメントデータを追加
                recordsData      // 記録データを追加
            };

            generatedText = await geminiAPI.generateReview(reviewData);
            document.getElementById('reviewContent').innerHTML = convertMarkdownToHTML(generatedText);

            // 修正用に保存
            lastGeneratedReview = generatedText;
            lastReviewData = reviewData;
        } else {
            // デフォルトのHTML
            const reviewHTML = `
        <h4 style="color: #2e7d32; margin-bottom: 1rem;">成長の振り返りレポート</h4>
        
        <div style="margin-bottom: 1.5rem;">
            <strong>対象児童:</strong> ${childName}<br>
            <strong>評価期間:</strong> ${startDate} 〜 ${endDate}
        </div>
        
        <div style="margin-bottom: 1.5rem; padding: 1rem; background: #e8f5e9; border-radius: 10px;">
            <h5 style="color: #2e7d32; margin-bottom: 0.5rem;">達成度評価</h5>
            <div style="margin-bottom: 0.5rem;">
                <strong>設定目標:</strong> ${goals}
            </div>
            <div style="margin-top: 1rem;">
                <div style="background: white; border-radius: 20px; overflow: hidden; height: 30px;">
                    <div style="background: linear-gradient(135deg, #4caf50 0%, #66bb6a 100%); width: 75%; height: 100%; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold;">
                        達成度: 75%
                    </div>
                </div>
            </div>
        </div>
        
        <div style="margin-bottom: 1.5rem;">
            <h5 style="color: #ff9800; margin-bottom: 0.5rem;">観察された成長</h5>
            <p style="line-height: 1.8;">
                ${changes}<br><br>
                期間中の活動（${activities}）を通じて、着実な成長が見られました。
            </p>
        </div>
        
        <div style="margin-bottom: 1.5rem;">
            <h5 style="color: #2e7d32; margin-bottom: 0.5rem;">強みと課題</h5>
            <p style="line-height: 1.8;">
                <strong>強み:</strong> 継続的な参加姿勢、向上心の高さ<br>
                <strong>課題:</strong> より複雑な動作の習得、集中力の持続
            </p>
        </div>
        
        <div style="margin-bottom: 1.5rem;">
            <h5 style="color: #2e7d32; margin-bottom: 0.5rem;">今後の方向性</h5>
            <p style="line-height: 1.8;">
                これまでの成長を踏まえ、次の段階として以下の支援を推奨します：<br>
                1. 成功体験を活かした、より発展的な課題への挑戦<br>
                2. グループ活動の機会を増やし、社会性の更なる向上<br>
                3. 個人の興味・関心に基づいた活動内容の工夫
            </p>
        </div>
    
    <p style="margin-top: 1rem; font-size: 0.85rem; color: #666;">
        ※ Gemini APIを設定すると、より詳細な分析が自動生成されます
    </p>`;

            document.getElementById('reviewContent').innerHTML = reviewHTML;
            generatedText = reviewHTML;
            lastGeneratedReview = generatedText;
            lastReviewData = { childName, startDate, endDate, goals, activities, changes };
        }

    } catch (error) {
        console.error('振り返り生成エラー:', error);
        document.getElementById('reviewContent').innerHTML = `
            <div style="color: #d32f2f;">
                エラーが発生しました: ${error.message}<br>
                <small>APIキーはVercel環境変数から自動的に注入されます。</small>
            </div>
        `;
    }
}

// 振り返りレポートのHTMLを生成
function generateReviewHTML(childName, reviewData, content) {
    const formattedContent = convertMarkdownToHTML(content);
    return `<!DOCTYPE html>
<html lang="ja">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${childName} 振り返りレポート ${reviewData.endDate || ''}</title>
    <style>
        body {
            font-family: 'Hiragino Kaku Gothic ProN', 'Hiragino Sans', 'Yu Gothic', 'Meiryo', sans-serif;
            padding: 40px;
            background-color: #f5f5f5;
            line-height: 1.8;
            color: #333;
        }
        .review-sheet {
            max-width: 800px;
            margin: 0 auto;
            background: white;
            padding: 40px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            border-radius: 8px;
        }
        .header {
            text-align: center;
            margin-bottom: 30px;
            padding-bottom: 20px;
            border-bottom: 3px solid #2e7d32;
        }
        .header h1 {
            color: #2e7d32;
            font-size: 28px;
            margin-bottom: 10px;
        }
        .meta-info {
            display: flex;
            flex-wrap: wrap;
            gap: 20px;
            margin-bottom: 30px;
            padding: 20px;
            background: linear-gradient(135deg, #e8f5e9 0%, #f1f8e9 100%);
            border-radius: 12px;
            border-left: 4px solid #2e7d32;
        }
        .meta-item {
            display: flex;
            gap: 8px;
            align-items: center;
        }
        .meta-label {
            font-weight: bold;
            color: #2e7d32;
        }
        .content {
            color: #333;
        }
        .content h1, .content h2, .content h3, .content h4 {
            color: #2e7d32;
            margin-top: 2rem;
            margin-bottom: 1rem;
        }
        .content h2 {
            font-size: 1.4rem;
            border-bottom: 2px solid #4caf50;
            padding-bottom: 0.5rem;
            margin-top: 2.5rem;
        }
        .content h3 {
            font-size: 1.2rem;
            border-left: 4px solid #4caf50;
            padding-left: 12px;
            margin-top: 2rem;
        }
        .print-button {
            display: block;
            margin: 30px auto;
            padding: 12px 30px;
            background: linear-gradient(135deg, #4caf50 0%, #66bb6a 100%);
            color: white;
            border: none;
            border-radius: 25px;
            font-size: 16px;
            cursor: pointer;
        }
        .print-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(76, 175, 80, 0.4);
        }
        @media print {
            .print-button { display: none; }
            body { padding: 0; margin: 0; background: white; }
            .review-sheet { 
                max-width: 100%; margin: 0; padding: 20px; box-shadow: none; 
            }
            table { page-break-inside: auto; }
            tr { page-break-inside: avoid; page-break-after: auto; }
            thead { display: table-header-group; }
        }
    </style>
</head>
<body>
    <div class="review-sheet">
        <div class="header">
            <h1>成長の振り返りレポート</h1>
        </div>
        <div class="meta-info">
            <div class="meta-item">
                <span class="meta-label">児童名:</span>
                <span>${childName}</span>
            </div>
            <div class="meta-item">
                <span class="meta-label">評価期間:</span>
                <span>${reviewData.startDate || ''} 〜 ${reviewData.endDate || ''}</span>
            </div>
        </div>
        <div class="content">${formattedContent}</div>
        <button class="print-button" onclick="window.print()">印刷する</button>
    </div>
</body>
</html>`;
}

// モーダル外クリックで閉じる
window.onclick = function(event) {
    const modal = document.getElementById('modal');
    if (event.target === modal) {
        closeModal();
    }
}

// Gemini API関連の関数
function initializeGeminiAPI() {
    // APIキーを読み込み（config.jsから自動的に読み込まれる）
    geminiAPI.loadApiKey();
    console.log('Gemini API initialization completed. API key will be injected during deployment.');
}

// 記録の修正を依頼
async function refineRecord() {
    const refinementRequest = document.getElementById('recordRefinementRequest').value.trim();

    if (!refinementRequest) {
        showToast('修正・追加要望を入力してください');
        return;
    }

    if (!lastGeneratedRecord || !lastRecordData) {
        showToast('先に記録を生成してください');
        return;
    }

    // ローディング表示
    document.getElementById('recordContent').innerHTML = '<div class="ai-loading"><img src="soccerball.png" alt="読み込み中" class="ai-loading-ball"><span class="ai-loading-text">AIが記録を修正中...</span></div>';

    try {
        if (geminiAPI.isInitialized()) {
            const refinedText = await geminiAPI.refineContent(lastGeneratedRecord, refinementRequest, 'record');
            document.getElementById('recordContent').innerHTML = convertMarkdownToHTML(refinedText);

            // 修正後の内容で更新
            lastGeneratedRecord = refinedText;

            // 要望欄をクリア
            document.getElementById('recordRefinementRequest').value = '';
        } else {
            throw new Error('APIキーが設定されていません');
        }
    } catch (error) {
        console.error('記録修正エラー:', error);
        document.getElementById('recordContent').innerHTML = `
            <div style="color: #d32f2f;">
                エラーが発生しました: ${error.message}<br>
                <small>APIキーはVercel環境変数から自動的に注入されます。</small>
            </div>
        `;
    }
}

// 支援計画の修正を依頼
async function refinePlan() {
    const refinementRequest = document.getElementById('planRefinementRequest').value.trim();

    if (!refinementRequest) {
        showToast('修正・追加要望を入力してください');
        return;
    }

    if (!lastGeneratedPlan || !lastPlanData) {
        showToast('先に支援計画を生成してください');
        return;
    }

    // ローディング表示
    document.getElementById('planContent').innerHTML = '<div class="ai-loading"><img src="soccerball.png" alt="読み込み中" class="ai-loading-ball"><span class="ai-loading-text">AIが支援計画を修正中...</span></div>';

    try {
        if (geminiAPI.isInitialized()) {
            const refinedText = await geminiAPI.refineContent(lastGeneratedPlan, refinementRequest, 'plan');
            document.getElementById('planContent').innerHTML = convertMarkdownToHTML(refinedText);

            // 修正後の内容で更新
            lastGeneratedPlan = refinedText;

            // 要望欄をクリア
            document.getElementById('planRefinementRequest').value = '';
        } else {
            throw new Error('APIキーが設定されていません');
        }
    } catch (error) {
        console.error('支援計画修正エラー:', error);
        document.getElementById('planContent').innerHTML = `
            <div style="color: #d32f2f;">
                エラーが発生しました: ${error.message}<br>
                <small>APIキーはVercel環境変数から自動的に注入されます。</small>
            </div>
        `;
    }
}

// 支援計画を手動保存
async function saveSupportPlanManually() {
    if (!lastGeneratedPlan || !lastPlanData) {
        showToast('先に支援計画を生成してください');
        return;
    }

    const childName = lastPlanData.childName;
    const statusDiv = document.getElementById('planSaveStatus');

    const today = new Date().toISOString().split('T')[0];
    const fileName = `${childName}_支援計画_${today}.html`;
    await dataAdapter.saveSupportPlan(fileName, lastGeneratedPlan, childName, lastPlanData, 'support');
    statusDiv.innerHTML = '<div style="padding: 0.75rem; background: #e8f5e9; border-radius: 8px; color: #2e7d32;">保存しました</div>';
}

// 支援計画のHTMLを生成
function generateSupportPlanHTML(childName, planData, content) {
    const formattedContent = convertMarkdownToHTML(content);
    return `<!DOCTYPE html>
<html lang="ja">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${childName} 支援計画</title>
    <style>
        body {
            font-family: 'Hiragino Kaku Gothic ProN', 'Hiragino Sans', 'Yu Gothic', 'Meiryo', sans-serif;
            padding: 40px;
            background-color: #f5f5f5;
            line-height: 1.8;
            color: #333;
        }
        .plan-sheet {
            max-width: 800px;
            margin: 0 auto;
            background: white;
            padding: 40px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            border-radius: 8px;
        }
        .header {
            text-align: center;
            margin-bottom: 30px;
            padding-bottom: 20px;
            border-bottom: 3px solid #2e7d32;
        }
        .header h1 {
            color: #2e7d32;
            font-size: 28px;
            margin-bottom: 10px;
        }
        .meta-info {
            display: flex;
            flex-wrap: wrap;
            gap: 20px;
            margin-bottom: 30px;
            padding: 20px;
            background: linear-gradient(135deg, #e8f5e9 0%, #f1f8e9 100%);
            border-radius: 12px;
            border-left: 4px solid #2e7d32;
        }
        .meta-item {
            display: flex;
            gap: 8px;
            align-items: center;
        }
        .meta-label {
            font-weight: bold;
            color: #2e7d32;
        }
        .content {
            color: #333;
        }
        .content h1, .content h2, .content h3, .content h4 {
            color: #2e7d32;
            margin-top: 2rem;
            margin-bottom: 1rem;
        }
        .content h2 {
            font-size: 1.4rem;
            border-bottom: 2px solid #4caf50;
            padding-bottom: 0.5rem;
            margin-top: 2.5rem;
        }
        .content h3 {
            font-size: 1.2rem;
            border-left: 4px solid #4caf50;
            padding-left: 12px;
            margin-top: 2rem;
        }
        .print-button {
            display: block;
            margin: 30px auto;
            padding: 12px 30px;
            background: linear-gradient(135deg, #4caf50 0%, #66bb6a 100%);
            color: white;
            border: none;
            border-radius: 25px;
            font-size: 16px;
            cursor: pointer;
        }
        .print-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(76, 175, 80, 0.4);
        }
        @media print {
            .print-button { display: none; }
            body { padding: 0; margin: 0; background: white; }
            .plan-sheet { 
                max-width: 100%; margin: 0; padding: 20px; box-shadow: none; 
            }
            table { page-break-inside: auto; }
            tr { page-break-inside: avoid; page-break-after: auto; }
            thead { display: table-header-group; }
        }
    </style>
</head>
<body>
    <div class="plan-sheet">
        <div class="header">
            <h1>個別支援計画</h1>
        </div>
        <div class="meta-info">
            <div class="meta-item">
                <span class="meta-label">児童名:</span>
                <span>${childName}</span>
            </div>
            <div class="meta-item">
                <span class="meta-label">年齢:</span>
                <span>${planData.age || ''}歳</span>
            </div>
            <div class="meta-item">
                <span class="meta-label">作成日:</span>
                <span>${new Date().toLocaleDateString('ja-JP')}</span>
            </div>
        </div>
        <div class="content">${formattedContent}</div>
        <button class="print-button" onclick="window.print()">印刷する</button>
    </div>
</body>
</html>`;
}

// 支援計画を印刷
function printSupportPlan() {
    const planContent = document.getElementById('planContent').innerHTML;
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>支援計画</title>
            <style>
                body { font-family: 'Hiragino Kaku Gothic ProN', sans-serif; padding: 40px; line-height: 1.8; }
            </style>
        </head>
        <body>
            <h1 style="color: #2e7d32; text-align: center; border-bottom: 3px solid #2e7d32; padding-bottom: 10px;">個別支援計画</h1>
            ${planContent}
            <script>window.print(); window.close();</script>
        </body>
        </html>
    `);
    printWindow.document.close();
}

// 振り返りの修正を依頼
async function refineReview() {
    const refinementRequest = document.getElementById('reviewRefinementRequest').value.trim();

    if (!refinementRequest) {
        showToast('修正・追加要望を入力してください');
        return;
    }

    if (!lastGeneratedReview || !lastReviewData) {
        showToast('先に振り返りを生成してください');
        return;
    }

    // ローディング表示
    document.getElementById('reviewContent').innerHTML = '<div class="ai-loading"><img src="soccerball.png" alt="読み込み中" class="ai-loading-ball"><span class="ai-loading-text">AIが振り返りレポートを修正中...</span></div>';

    try {
        if (geminiAPI.isInitialized()) {
            const refinedText = await geminiAPI.refineContent(lastGeneratedReview, refinementRequest, 'review');
            document.getElementById('reviewContent').innerHTML = convertMarkdownToHTML(refinedText);

            // 修正後の内容で更新
            lastGeneratedReview = refinedText;

            // 要望欄をクリア
            document.getElementById('reviewRefinementRequest').value = '';
        } else {
            throw new Error('APIキーが設定されていません');
        }
    } catch (error) {
        console.error('振り返り修正エラー:', error);
        document.getElementById('reviewContent').innerHTML = `
            <div style="color: #d32f2f;">
                エラーが発生しました: ${error.message}<br>
                <small>APIキーはVercel環境変数から自動的に注入されます。</small>
            </div>
        `;
    }
}

// ========================================
// API設定モーダル関連の関数
// ========================================

// API設定モーダルを開く
function openApiSettingsModal() {
    const modal = document.getElementById('apiSettingsModal');
    modal.classList.remove('hidden');

    // 現在のステータスを更新
    updateApiStatus();

    // 保存済みのAPIキーがあれば入力欄に表示（マスク）
    const savedKey = localStorage.getItem('gemini_api_key');
    if (savedKey) {
        document.getElementById('geminiApiKeyInput').value = savedKey;
    }
}

// API設定モーダルを閉じる
function closeApiSettingsModal() {
    const modal = document.getElementById('apiSettingsModal');
    modal.classList.add('hidden');
}

// APIステータスを更新
function updateApiStatus() {
    const statusDiv = document.getElementById('apiStatus');
    const isConfigured = geminiAPI.isInitialized();

    if (isConfigured) {
        statusDiv.innerHTML = `
            <div style="padding: 1rem; background: #e8f5e9; border-radius: 8px; margin-bottom: 1rem; color: #2e7d32;">
                <strong>APIキーが設定されています</strong><br>
                <small>AI機能が利用可能です</small>
            </div>
        `;
    } else {
        statusDiv.innerHTML = `
            <div style="padding: 1rem; background: #fff3e0; border-radius: 8px; margin-bottom: 1rem; color: #e65100;">
                <strong>APIキーが未設定です</strong><br>
                <small>AI機能を使用するにはAPIキーを設定してください</small>
            </div>
        `;
    }
}

// APIキーを保存
function saveApiKey() {
    const apiKeyInput = document.getElementById('geminiApiKeyInput');
    const apiKey = apiKeyInput.value.trim();

    if (!apiKey) {
        showToast('APIキーを入力してください');
        return;
    }

    if (!apiKey.startsWith('AIza')) {
        showToast('無効なAPIキー形式です。Gemini APIキーは「AIza」で始まります。');
        return;
    }

    // APIキーを設定
    const success = geminiAPI.setApiKey(apiKey);

    if (success) {
        updateApiStatus();
        showToast('APIキーを保存しました');
    } else {
        showToast('APIキーの保存に失敗しました');
    }
}

// APIキーをテスト
async function testApiKey() {
    const apiKeyInput = document.getElementById('geminiApiKeyInput');
    const apiKey = apiKeyInput.value.trim();

    if (!apiKey) {
        showToast('APIキーを入力してください');
        return;
    }

    const statusDiv = document.getElementById('apiStatus');
    statusDiv.innerHTML = `
        <div style="padding: 1rem; background: #e3f2fd; border-radius: 8px; margin-bottom: 1rem; color: #1565c0;">
            <strong>APIキーをテスト中...</strong>
        </div>
    `;

    try {
        // 一時的にAPIキーを設定してテスト
        const originalKey = geminiAPI.apiKey;
        geminiAPI.apiKey = apiKey;
        geminiAPI.initialized = true;

        const testResult = await geminiAPI.generateContent('こんにちは、テストです。「OK」と返答してください。');

        // テスト成功
        statusDiv.innerHTML = `
            <div style="padding: 1rem; background: #e8f5e9; border-radius: 8px; margin-bottom: 1rem; color: #2e7d32;">
                <strong>APIキーは有効です！</strong><br>
                <small>テスト応答: ${testResult.substring(0, 50)}...</small>
            </div>
        `;

        // 元に戻す（保存は別途行う）
        if (!originalKey) {
            geminiAPI.apiKey = originalKey;
            geminiAPI.initialized = false;
        }

    } catch (error) {
        console.error('APIテストエラー:', error);
        statusDiv.innerHTML = `
            <div style="padding: 1rem; background: #ffebee; border-radius: 8px; margin-bottom: 1rem; color: #c62828;">
                <strong>APIキーが無効です</strong><br>
                <small>${error.message}</small>
            </div>
        `;
    }
}

// APIキーを削除
function clearApiKey() {
    if (confirm('APIキーを削除しますか？AI機能が使用できなくなります。')) {
        localStorage.removeItem('gemini_api_key');
        geminiAPI.apiKey = null;
        geminiAPI.initialized = false;

        document.getElementById('geminiApiKeyInput').value = '';
        updateApiStatus();
        showToast('APIキーを削除しました');
    }
}

// モーダル外クリックで閉じる（API設定モーダル用）
document.addEventListener('click', function(event) {
    const apiModal = document.getElementById('apiSettingsModal');
    if (event.target === apiModal) {
        closeApiSettingsModal();
    }
});

// ============================================
// 記録作成フォーム用の生徒選択機能
// ============================================

// 記録作成用の生徒選択肢をフィルタリング
async function filterRecordStudentOptions(searchText) {
    const select = document.getElementById('childNameSelect');
    const assessments = await dataAdapter.getAssessments();
    const allNames = [...new Set(Object.values(assessments).map(a => a.data?.childName).filter(Boolean))];

    // 検索テキストで絞り込み
    const filtered = searchText
        ? allNames.filter(name => name.includes(searchText))
        : allNames;

    // オプションを再構築
    let options = '<option value="">選択してください</option>';
    filtered.forEach(name => {
        options += `<option value="${name}">${name}</option>`;
    });
    options += '<option value="__manual__">手動で入力</option>';

    select.innerHTML = options;
}

// 記録作成用の生徒選択時の処理
async function onRecordStudentSelect(value) {
    const manualInput = document.getElementById('childName');
    const infoDiv = document.getElementById('recordAssessmentInfo');
    const supportPlanJson = document.getElementById('supportPlanDataJson');

    if (value === '__manual__') {
        // 手動入力モード
        manualInput.style.display = 'block';
        manualInput.required = true;
        document.getElementById('childNameSelect').required = false;
        infoDiv.style.display = 'none';
        supportPlanJson.value = '';
    } else if (value) {
        // 生徒を選択
        manualInput.style.display = 'none';
        manualInput.required = false;
        manualInput.value = value;
        document.getElementById('childNameSelect').required = true;

        // アセスメント情報を読み込み
        const assessments = await dataAdapter.getAssessments();
        const supportPlans = await dataAdapter.getSupportPlans();

        let assessmentData = null;
        for (const [key, assessment] of Object.entries(assessments)) {
            if (assessment.data?.childName === value) {
                assessmentData = assessment.data;
                break;
            }
        }

        // 支援計画を取得
        let supportPlanData = null;
        for (const [key, plan] of Object.entries(supportPlans)) {
            if (plan.childName === value) {
                supportPlanData = plan;
                break;
            }
        }

        if (assessmentData || supportPlanData) {
            let info = '<strong>読み込まれた情報:</strong><br>';
            if (assessmentData) {
                info += `• アセスメント: ${assessmentData.childName}`;
                if (assessmentData.birthDate) {
                    const age = calculateAge(assessmentData.birthDate);
                    info += ` (${age}歳)`;
                }
                info += '<br>';
            }
            if (supportPlanData) {
                info += `• 支援計画あり（目標連携可能）<br>`;
            }
            infoDiv.innerHTML = info;
            infoDiv.style.display = 'block';
        } else {
            infoDiv.style.display = 'none';
        }

        // 支援計画データを保存
        if (supportPlanData) {
            supportPlanJson.value = JSON.stringify(supportPlanData).replace(/'/g, "&apos;");
        } else {
            supportPlanJson.value = '';
        }
    } else {
        manualInput.style.display = 'none';
        manualInput.required = false;
        infoDiv.style.display = 'none';
        supportPlanJson.value = '';
    }
}

// ============================================
// 支援計画フォーム用の生徒選択機能
// ============================================

// 支援計画用の生徒選択肢をフィルタリング
async function filterPlanStudentOptions(searchText) {
    const select = document.getElementById('planChildNameSelect');
    const assessments = await dataAdapter.getAssessments();
    const allNames = [...new Set(Object.values(assessments).map(a => a.data?.childName).filter(Boolean))];

    // 検索テキストで絞り込み
    const filtered = searchText
        ? allNames.filter(name => name.includes(searchText))
        : allNames;

    // オプションを再構築
    let options = '<option value="">選択してください</option>';
    filtered.forEach(name => {
        options += `<option value="${name}">${name}</option>`;
    });
    options += '<option value="__manual__">手動で入力</option>';

    select.innerHTML = options;
}

// 支援計画用の生徒選択時の処理
async function onPlanStudentSelect(value) {
    const manualInput = document.getElementById('planChildName');
    const infoDiv = document.getElementById('planAssessmentInfo');
    const ageInput = document.getElementById('childAge');
    const assessmentJson = document.getElementById('assessmentDataJson');

    if (value === '__manual__') {
        // 手動入力モード
        manualInput.style.display = 'block';
        manualInput.required = true;
        document.getElementById('planChildNameSelect').required = false;
        infoDiv.style.display = 'none';
        assessmentJson.value = '';
        ageInput.value = '';
    } else if (value) {
        // 生徒を選択
        manualInput.style.display = 'none';
        manualInput.required = false;
        manualInput.value = value;
        document.getElementById('planChildNameSelect').required = true;

        // アセスメント情報を読み込み
        const assessments = await dataAdapter.getAssessments();

        let assessmentData = null;
        for (const [key, assessment] of Object.entries(assessments)) {
            if (assessment.data?.childName === value) {
                assessmentData = assessment.data;
                break;
            }
        }

        if (assessmentData) {
            let info = '<strong>アセスメント情報を読み込みました:</strong> ' + assessmentData.childName;

            // 年齢を計算して自動入力
            if (assessmentData.birthDate) {
                const age = calculateAge(assessmentData.birthDate);
                info += ` (${age}歳)`;
                ageInput.value = age;
            }

            infoDiv.innerHTML = info;
            infoDiv.style.display = 'block';

            // アセスメントデータを保存
            assessmentJson.value = JSON.stringify(assessmentData).replace(/'/g, "&apos;");
        } else {
            infoDiv.style.display = 'none';
            assessmentJson.value = '';
            ageInput.value = '';
        }
    } else {
        manualInput.style.display = 'none';
        manualInput.required = false;
        infoDiv.style.display = 'none';
        assessmentJson.value = '';
        ageInput.value = '';
    }
}

// 年齢計算ヘルパー関数
function calculateAge(birthDateStr) {
    const birthDate = new Date(birthDateStr);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    return age;
}

// ============================================
// ユーザー設定機能（シンプル版）
// ============================================

// 設定データのキー
const USER_SETTINGS_KEY = 'userSettings';

// 設定データを読み込み
function loadUserSettings() {
    try {
        const saved = localStorage.getItem(USER_SETTINGS_KEY);
        if (saved) {
            return JSON.parse(saved);
        }
    } catch (e) {
        console.error('設定読み込みエラー:', e);
    }
    return { email: '', folderId: '', folderName: '' };
}

// 設定データを保存
function saveUserSettings(settings) {
    try {
        localStorage.setItem(USER_SETTINGS_KEY, JSON.stringify(settings));
        console.log('設定を保存しました:', settings);
    } catch (e) {
        console.error('設定保存エラー:', e);
    }
}


// ============================================
// アプリ起動時の初期化
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    try {
        refreshStudentSelects();
    } catch (e) {
        console.error('refreshStudentSelectsエラー:', e);
    }
});

/**
 * 児童選択プルダウンを更新
 */
async function refreshStudentSelects() {
    // dataAdapterから最新のアセスメント一覧を取得
    const assessments = await dataAdapter.getAssessments();
    const assessmentNames = Object.values(assessments).map(a => a.data?.childName).filter(Boolean);

    // 児童一覧も取得
    const children = await dataAdapter.getChildren();
    const childrenNames = Object.keys(children);

    // 両方をマージして重複排除し、50音順でソート
    // ふりがなは児童マスタ、無ければアセスメントから引く
    const kanaByName = {};
    Object.values(assessments).forEach(a => { const n = a.data?.childName; if (n && a.data?.childNameKana) kanaByName[n] = a.data.childNameKana; });
    Object.entries(children).forEach(([n, c]) => { const k = c.childNameKana || c.metadata?.childNameKana; if (k) kanaByName[n] = k; });
    const studentNames = [...new Set([...assessmentNames, ...childrenNames])].sort((a, b) => compareByKana(a, kanaByName[a], b, kanaByName[b]));

    // 記録作成フォームの選択肢を更新
    const recordSelect = document.getElementById('childNameSelect');
    if (recordSelect) {
        let options = '<option value="">選択してください</option>';
        studentNames.forEach(name => {
            options += `<option value="${name}">${name}</option>`;
        });
        options += '<option value="__manual__">手動で入力</option>';
        recordSelect.innerHTML = options;
    }

    // 支援計画フォームの選択肢を更新
    const planSelect = document.getElementById('planChildNameSelect');
    if (planSelect) {
        let options = '<option value="">選択してください</option>';
        studentNames.forEach(name => {
            options += `<option value="${name}">${name}</option>`;
        });
        options += '<option value="__manual__">手動で入力</option>';
        planSelect.innerHTML = options;
    }

    // 振り返りフォームの選択肢を更新
    const reviewSelect = document.getElementById('reviewChildNameSelect');
    if (reviewSelect) {
        let options = '<option value="">選択してください</option>';
        studentNames.forEach(name => {
            options += `<option value="${name}">${name}</option>`;
        });
        options += '<option value="__manual__">手動で入力</option>';
        reviewSelect.innerHTML = options;
    }

    console.log('児童選択肢を更新しました:', studentNames.length, '名');
}

// ============================================
// 一括記録作成機能
// ============================================

// 一括記録のステップ管理用変数
let batchRecordState = {
    step: 1,
    date: '',
    activities: [],
    detailedActivities: [], // 詳細活動項目
    goals: [], // 目標項目
    selectedChildren: [],
    childrenMemos: {},
    sortBy: 'name' // 並び替え基準: 'name', 'grade', 'characteristic'
};

// 詳細活動項目の定義
const detailedActivityOptions = {
    warmup: [
        { id: 'warmup_jogging', label: 'ジョギング・ランニング' },
        { id: 'warmup_stretching', label: 'ストレッチ' },
        { id: 'warmup_dynamic', label: '動的ストレッチ' },
        { id: 'warmup_ball_handling', label: 'ボールハンドリング' },
        { id: 'warmup_coordination', label: 'コーディネーショントレーニング' },
        { id: 'warmup_full_body', label: '全身運動' }
    ],
    individual: [
        { id: 'individual_dribble', label: 'ドリブル練習' },
        { id: 'individual_pass', label: 'パス練習' },
        { id: 'individual_shoot', label: 'シュート練習' },
        { id: 'individual_receive', label: 'トラップ・レシーブ練習' },
        { id: 'individual_control', label: 'ボールコントロール' }
    ],
    group: [
        { id: 'group_pass_game', label: 'パスゲーム' },
        { id: 'group_possession', label: 'ポゼッションゲーム' },
        { id: 'group_small_game', label: 'スモールサイドゲーム' },
        { id: 'group_cooperation', label: '協力ゲーム' },
        { id: 'group_communication', label: 'コミュニケーション練習' },
        { id: 'group_team_practice', label: 'チーム練習' }
    ],
    game: [
        { id: 'game_3v3', label: '3対3ゲーム' },
        { id: 'game_4v4', label: '4対4ゲーム' },
        { id: 'game_futsal', label: 'フットサル形式' },
        { id: 'game_tournament', label: 'ミニトーナメント' },
        { id: 'game_fun', label: '楽しいゲーム' }
    ],
    skill: [
        { id: 'skill_technique', label: 'テクニック練習' },
        { id: 'skill_tactics', label: '戦術理解' },
        { id: 'skill_position', label: 'ポジショニング' },
        { id: 'skill_decision', label: '判断力向上' },
        { id: 'skill_creativity', label: '創造性発揮' }
    ],
    cooldown: [
        { id: 'cooldown_static', label: '静的ストレッチ' },
        { id: 'cooldown_breathing', label: '呼吸法' },
        { id: 'cooldown_reflection', label: '振り返り' },
        { id: 'cooldown_cool_down', label: 'クールダウン運動' }
    ],
    park: [
        { id: 'park_play', label: '遊具遊び' },
        { id: 'park_tag', label: '鬼ごっこ・かけっこ' },
        { id: 'park_walk', label: '散歩・自然観察' },
        { id: 'park_ball', label: 'ボール遊び' },
        { id: 'park_group', label: '集団遊び' }
    ],
    craft: [
        { id: 'craft_drawing', label: 'お絵かき・塗り絵' },
        { id: 'craft_paper', label: '折り紙・切り貼り' },
        { id: 'craft_making', label: '制作（工作物づくり）' },
        { id: 'craft_clay', label: '粘土・造形' },
        { id: 'craft_seasonal', label: '季節の制作' }
    ],
    cooking: [
        { id: 'cooking_prep', label: '材料の準備・計量' },
        { id: 'cooking_cut', label: '切る・混ぜる' },
        { id: 'cooking_cook', label: '加熱・仕上げ' },
        { id: 'cooking_serve', label: '盛り付け・配膳' },
        { id: 'cooking_cleanup', label: '片付け・洗い物' }
    ],
    club: [
        { id: 'club_sports', label: '運動系クラブ' },
        { id: 'club_culture', label: '文化系クラブ' },
        { id: 'club_game', label: 'ボードゲーム・カードゲーム' },
        { id: 'club_study', label: '学習・宿題' },
        { id: 'club_music', label: '音楽・ダンス' }
    ],
    outing: [
        { id: 'outing_shopping', label: '買い物' },
        { id: 'outing_eatout', label: '外食' },
        { id: 'outing_facility', label: '施設見学・社会科見学' },
        { id: 'outing_library', label: '図書館・児童館' },
        { id: 'outing_transport', label: '電車・バスでの移動' },
        { id: 'outing_walk', label: '散策・ドライブ' }
    ],
    event: [
        { id: 'event_tournament', label: '大会参加' },
        { id: 'event_friendly', label: '交流試合' },
        { id: 'event_demonstration', label: 'デモンストレーション' },
        { id: 'event_workshop', label: 'ワークショップ' }
    ],
    other: [
        { id: 'other_free_play', label: '自由遊び' },
        { id: 'other_skill_challenge', label: 'スキルチャレンジ' },
        { id: 'other_fun_activity', label: '楽しいアクティビティ' }
    ]
};

// 目標項目の定義（ユーザー提供リストから整理）
const goalOptions = [
    // 技術系
    { id: 'goal_dribble', label: 'ドリブル' },
    { id: 'goal_pass', label: 'パス' },
    { id: 'goal_shoot', label: 'シュート' },
    { id: 'goal_ball_control', label: 'ボールコントロール（止める・蹴る・運ぶ）' },
    { id: 'goal_kick_type', label: 'キックの種類（インサイド・インステップ）' },
    { id: 'goal_trap', label: 'トラップ' },
    { id: 'goal_floating_ball', label: '浮き玉' },
    { id: 'goal_spatial_trap', label: '空間認知トラップ' },

    // 戦術・判断系
    { id: 'goal_judgment', label: '判断（正確性・スピード性）' },
    { id: 'goal_positioning', label: 'ポジショニング' },
    { id: 'goal_body_direction', label: '体の向き（攻撃時・守備時）' },
    { id: 'goal_defense', label: '守備（対人・グループ）' },
    { id: 'goal_tactics', label: '駆け引き（ボール保持・非保持時）' },
    { id: 'goal_attack_defense_switch', label: '攻守の切り替え' },

    // メンタル・社会性系
    { id: 'goal_switching', label: '切り替え（メンタル面・攻守切り替え）' },
    { id: 'goal_communication', label: 'コミュニケーション' },
    { id: 'goal_challenge', label: 'チャレンジ精神' },
    { id: 'goal_concentration', label: '集中力' },
    { id: 'goal_order', label: '順番を守る' },
    { id: 'goal_cooperation', label: '協力意識' },
    { id: 'goal_scene_switch', label: '場面の切り替え' },

    // 身体能力・感覚系
    { id: 'goal_control', label: 'コントロール' },
    { id: 'goal_observation', label: '観察力（見る・聞く）' },
    { id: 'goal_core_strength', label: '体幹の強化' },
    { id: 'goal_balance', label: 'バランス力' },
    { id: 'goal_agility', label: '俊敏性' },
    { id: 'goal_explosive', label: '瞬発力' },
    { id: 'goal_physical_improvement', label: '体力向上' },
    { id: 'goal_athletic_improvement', label: '運動能力向上' },

    // 対人・グループ系
    { id: 'goal_one_on_one', label: '対人' },
    { id: 'goal_group_play', label: 'グループ活動' }
];

// 目標カテゴリ定義（IDベースで重複なし）
const goalCategoryDefinitions = {
    technical: {
        label: '技術系',
        color: '#2e7d32',
        goalIds: ['goal_dribble', 'goal_pass', 'goal_shoot', 'goal_ball_control', 'goal_kick_type', 'goal_trap', 'goal_floating_ball', 'goal_spatial_trap']
    },
    tactics: {
        label: '戦術・判断系',
        color: '#1565c0',
        goalIds: ['goal_judgment', 'goal_positioning', 'goal_body_direction', 'goal_defense', 'goal_tactics', 'goal_attack_defense_switch']
    },
    mental: {
        label: 'メンタル・社会性系',
        color: '#7b1fa2',
        goalIds: ['goal_switching', 'goal_communication', 'goal_challenge', 'goal_concentration', 'goal_order', 'goal_cooperation', 'goal_scene_switch']
    },
    physical: {
        label: '身体能力・感覚系',
        color: '#d84315',
        goalIds: ['goal_control', 'goal_observation', 'goal_core_strength', 'goal_balance', 'goal_agility', 'goal_explosive', 'goal_physical_improvement', 'goal_athletic_improvement']
    },
    interpersonal: {
        label: '対人・グループ系',
        color: '#00838f',
        goalIds: ['goal_one_on_one', 'goal_group_play']
    }
};

// 活動内容のラベル定義（グローバル定数）
const ACTIVITY_LABELS = {
    warmup: 'ウォーミングアップ',
    individual: '個別練習',
    group: 'グループ活動',
    game: 'ミニゲーム',
    skill: 'スキル練習',
    cooldown: 'クールダウン',
    park: '公園',
    craft: '工作',
    cooking: '料理',
    club: 'クラブ活動',
    outing: 'お出かけ',
    event: 'イベント',
    other: 'その他'
};

// 活動IDの配列をラベル文字列にする（お出かけ先があれば「お出かけ（〇〇）」にする）
function formatActivityLabels(activities, outingDetail) {
    return (activities || []).map(a => {
        const label = ACTIVITY_LABELS[a] || a;
        if (a === 'outing' && outingDetail) return `${label}（${outingDetail}）`;
        return label;
    }).join('、');
}

// サッカー系活動（これが含まれる日はサッカーの記録を残す）
const SOCCER_ACTIVITIES = ['warmup', 'individual', 'group', 'game', 'skill', 'cooldown'];

// 拠点のサッカー活動設定と当日の活動内容から「サッカーに言及しない」かを決める
//   none    : 常にサッカーに言及しない
//   partial : サッカー系の活動が選ばれた日だけサッカーに言及する（週2回など）
//   always  : 従来どおり（サッカー以外の活動のみの日だけ言及しない）
function resolveNonSoccer(locCtx, activities) {
    const mode = locCtx?.soccerMode || (locCtx?.noSoccer ? 'none' : 'always');
    const list = Array.isArray(activities) ? activities : [];
    if (mode === 'none') return true;
    if (mode === 'partial') return !list.some(a => SOCCER_ACTIVITIES.includes(a));
    return list.length > 0 && list.every(a => !SOCCER_ACTIVITIES.includes(a));
}

// 活動チェックボックスのHTMLを生成（一括記録・単発記録で共通）
function buildActivityCheckboxes(inputName) {
    return Object.entries(ACTIVITY_LABELS).map(([id, label]) =>
        `<label><input type="checkbox" name="${inputName}" value="${id}"><span>${label}</span></label>`
    ).join('\n                        ');
}

// 活動内容→関連する目標カテゴリのマッピング
const activityGoalMapping = {
    warmup: ['physical', 'mental'],
    individual: ['technical', 'physical'],
    group: ['interpersonal', 'mental', 'tactics'],
    game: ['technical', 'tactics', 'mental', 'physical', 'interpersonal'],
    skill: ['technical', 'tactics', 'physical'],
    cooldown: ['mental', 'physical'],
    park: ['physical', 'mental', 'interpersonal'],
    craft: ['mental', 'physical'],
    cooking: ['mental', 'interpersonal', 'physical'],
    club: ['mental', 'interpersonal'],
    outing: ['mental', 'interpersonal', 'physical'],
    event: ['mental', 'interpersonal'],
    other: ['technical', 'tactics', 'mental', 'physical', 'interpersonal']
};

// 並び替えオプション
const sortOptions = [
    { id: 'name', label: '名前順（50音）' },
    { id: 'grade', label: '学年順' },
    { id: 'characteristic', label: '特性順' },
    { id: 'location', label: '拠点順' },
    { id: 'recent', label: '最近追加順' }
];

// 学年マッピング
const gradeOrder = {
    '0歳児': 0, '1歳児': 0, '2歳児': 0,
    '年少': 1,
    '年中': 2,
    '年長': 3,
    '小1': 4, '小2': 5, '小3': 6, '小4': 7, '小5': 8, '小6': 9,
    '中1': 10, '中2': 11, '中3': 12,
    '高1': 13, '高2': 14, '高3': 15,
    '小学1年': 4,
    '小学2年': 5,
    '小学3年': 6,
    '小学4年': 7,
    '小学5年': 8,
    '小学6年': 9,
    '中学1年': 10,
    '中学2年': 11,
    '中学3年': 12,
    '高校1年': 13,
    '高校2年': 14,
    '高校3年': 15
};

// 特性マッピング
const characteristicOrder = {
    'ASD': 1,
    'ADHD': 2,
    'LD': 3,
    '知的障害': 4,
    '発達遅滞': 5,
    'その他': 6
};

/**
 * 生徒データを並び替え
 */
// あいうえお順の比較。ふりがな（無ければ名前がかなのときは名前）で比べる。
// 漢字だけでふりがなが無い児童は読みが分からないので、いちばん後ろにまとめる
function kanaKeyOf(name, kana) {
    const src = String(kana || '').trim() || String(name || '').trim();
    const k = src.replace(/[\s　]+/g, '').replace(/[ァ-ヶ]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0x60));
    return /^[ぁ-ゖー]/.test(k) ? k : '';
}
function compareByKana(nameA, kanaA, nameB, kanaB) {
    const ka = kanaKeyOf(nameA, kanaA);
    const kb = kanaKeyOf(nameB, kanaB);
    if (ka && !kb) return -1;
    if (!ka && kb) return 1;
    if (ka && kb) {
        const c = ka.localeCompare(kb, 'ja');
        if (c !== 0) return c;
    }
    return String(nameA || '').localeCompare(String(nameB || ''), 'ja');
}

function sortStudents(students, sortBy) {
    console.log('sortStudents: 生徒数', students.length, 'sortBy:', sortBy);
    const studentsCopy = [...students];

    // 50音順: ふりがながあればふりがな、無ければ漢字名で比較（漢字だけでは50音順にならないため）
    const byKana = (a, b) => compareByKana(a.name, a.kana, b.name, b.kana);

    switch(sortBy) {
        case 'name':
            return studentsCopy.sort(byKana);

        case 'grade':
            return studentsCopy.sort((a, b) => {
                const gradeA = gradeOrder[a.grade] || 99;
                const gradeB = gradeOrder[b.grade] || 99;
                if (gradeA !== gradeB) return gradeA - gradeB;
                return byKana(a, b);
            });

        case 'characteristic':
            return studentsCopy.sort((a, b) => {
                const charA = characteristicOrder[a.characteristic] || 99;
                const charB = characteristicOrder[b.characteristic] || 99;
                if (charA !== charB) return charA - charB;
                return byKana(a, b);
            });

        case 'location':
            return studentsCopy.sort((a, b) => {
                const locA = a.locationName || '未設定';
                const locB = b.locationName || '未設定';
                if (locA !== locB) return locA.localeCompare(locB, 'ja');
                return byKana(a, b);
            });

        case 'recent':
            return studentsCopy.sort((a, b) => {
                return new Date(b.createdAt) - new Date(a.createdAt);
            });

        default:
            return studentsCopy.sort(byKana);
    }
}

// ============================================================
// メモをためる（気づいたときに児童ごとのメモをためておき、一括記録でまとめて使う）
// ============================================================
let memoStockState = { date: '', row: '', picked: [], draft: '', students: [], stock: [] };

const memoEsc = t => String(t || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

async function showMemoStock() {
    const container = document.getElementById('memoStockContent');
    if (!container) return;
    if (!memoStockState.date) memoStockState.date = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().split('T')[0];
    container.innerHTML = '<div class="ai-loading"><img src="soccerball.png" alt="読み込み中" class="ai-loading-ball"><span class="ai-loading-text">読み込み中...</span></div>';
    try {
        const [children, assessments] = await Promise.all([dataAdapter.getChildren(), dataAdapter.getAssessments()]);
        const kana = {};
        Object.values(assessments).forEach(a => { const n = a.data?.childName; if (n) kana[n] = kana[n] || a.data.childNameKana || ''; });
        const myLoc = heartUpDB.isReady() ? (heartUpDB.getMyLocationId() || '') : '';
        const names = [...new Set([...Object.keys(children), ...Object.keys(kana)])];
        let students = names.map(name => ({ name, kana: children[name]?.childNameKana || kana[name] || '', locationId: children[name]?.locationId || '' }));
        // 自分の拠点の児童がいれば、その拠点だけにする
        if (myLoc && students.some(st => st.locationId === myLoc)) students = students.filter(st => st.locationId === myLoc);
        memoStockState.students = students.sort((a, b) => compareByKana(a.name, a.kana, b.name, b.kana));
        memoStockState.stock = await dataAdapter.getMemoStock(memoStockState.date);
    } catch (e) {
        console.error('メモの読み込みエラー:', e);
        container.innerHTML = `<div style="color:#d32f2f; padding:1rem;">読み込めませんでした: ${memoEsc(e.message)}</div><button class="btn-secondary" onclick="showMemoStock()">もう一度読み込む</button>`;
        return;
    }
    renderMemoStock();
}

function renderMemoStock() {
    const container = document.getElementById('memoStockContent');
    if (!container) return;
    const st = memoStockState;
    const countBy = {};
    st.stock.forEach(m => { countBy[m.childName] = (countBy[m.childName] || 0) + 1; });
    const rowHas = {};
    st.students.forEach(s => { rowHas[batchRowOf(s)] = true; });
    const rows = [['', '全部'], ['あ', 'あ'], ['か', 'か'], ['さ', 'さ'], ['た', 'た'], ['な', 'な'], ['は', 'は'], ['ま', 'ま'], ['や', 'や'], ['ら', 'ら'], ['わ', 'わ'], ['他', 'ほか']];
    const shown = st.students.filter(s => !st.row || batchRowOf(s) === st.row);

    const childButtons = shown.length === 0
        ? '<p style="color:#666; padding:0.5rem;">児童がいません。</p>'
        : shown.map(s => `<button type="button" class="memo-child-btn${st.picked.includes(s.name) ? ' active' : ''}" aria-pressed="${st.picked.includes(s.name)}" data-name="${memoEsc(s.name)}" onclick="memoStockPick(this.dataset.name)">
                <span class="memo-child-name">${memoEsc(s.name)}</span>${s.kana ? `<span class="memo-child-kana">${memoEsc(s.kana)}</span>` : ''}${countBy[s.name] ? `<span class="memo-child-count">${countBy[s.name]}件</span>` : ''}
            </button>`).join('');

    const inputArea = st.picked.length ? `
        <div class="memo-input-box">
            <p class="memo-input-title"><strong>${st.picked.map(memoEsc).join('、')}</strong> さんのメモ${st.picked.length > 1 ? `（${st.picked.length} 名に同じメモが入ります）` : ''}</p>
            <textarea id="memoStockText" oninput="memoStockState.draft = this.value" placeholder="気づいたことを書く、または「音声入力」を押して話す">${memoEsc(st.draft)}</textarea>
            <div class="memo-tools">
                ${typeof VoiceInput !== 'undefined' ? VoiceInput.button('memoStockText') : ''}
                <button type="button" class="btn-primary" id="memoStockSaveBtn" onclick="memoStockSave()">このメモをためる</button>
            </div>
        </div>` : '<p class="memo-input-hint">上の一覧から、メモを書く児童を押してください。何人でも選べます。</p>';

    const list = st.stock.length === 0
        ? '<p style="color:#666;">この日のメモは、まだありません。</p>'
        : st.stock.slice().reverse().map(m => {
            const t = m.createdAt ? new Date(m.createdAt).toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' }) : '';
            return `<div class="memo-item">
                <div class="memo-item-head"><strong>${memoEsc(m.childName)}</strong><span>${t}${m.staffName ? ` ${memoEsc(m.staffName)}` : ''}</span></div>
                <div class="memo-item-text">${memoEsc(m.text)}</div>
                <button type="button" class="btn-small" data-id="${memoEsc(m.id)}" onclick="memoStockDelete(this.dataset.id)">消す</button>
            </div>`;
        }).join('');

    container.innerHTML = `
        <div class="memo-stock">
            <div class="form-group">
                <label for="memoStockDate">日付</label>
                <input type="date" id="memoStockDate" value="${st.date}" onchange="memoStockSetDate(this.value)">
            </div>
            <div class="form-group">
                <label>児童を選ぶ（何人でも選べます。もう一度押すと外れます）</label>
                <div class="am-row-filter batch-row-filter" role="group" aria-label="名前の行でしぼる">
                    ${rows.map(([row, label]) => `<button type="button" class="am-row-btn${st.row === row ? ' active' : ''}" onclick="memoStockSetRow('${row}')"${row && !rowHas[row] ? ' disabled' : ''}>${label}</button>`).join('')}
                </div>
                <div class="memo-child-list">${childButtons}</div>
            </div>
            ${inputArea}
            <h4 class="memo-list-title">この日にためたメモ（${st.stock.length} 件）</h4>
            <div class="memo-list">${list}</div>
        </div>`;
}

// 書きかけのメモを覚えてから描き直す（児童を足したり行を変えたりしても消えないように）
function memoStockKeepDraft() {
    const ta = document.getElementById('memoStockText');
    if (ta) memoStockState.draft = ta.value;
}
// 録音している間に描き直すと、話した内容の入れ先が無くなる。先に録音を止めてもらう
function memoStockRecording() {
    if (typeof VoiceInput !== 'undefined' && VoiceInput._active) { showToast('録音を止めてから、児童を選び直してください'); return true; }
    return false;
}
function memoStockSetRow(row) { if (memoStockRecording()) return; memoStockKeepDraft(); memoStockState.row = row; renderMemoStock(); }
function memoStockPick(name) {
    if (memoStockRecording()) return;
    memoStockKeepDraft();
    const st = memoStockState;
    st.picked = st.picked.includes(name) ? st.picked.filter(n => n !== name) : [...st.picked, name];
    const list = document.querySelector('.memo-child-list');
    const y = list ? list.scrollTop : 0;
    renderMemoStock();
    const list2 = document.querySelector('.memo-child-list');
    if (list2) list2.scrollTop = y;
}
async function memoStockSetDate(date) {
    if (!date) return;
    memoStockState.date = date;
    await showMemoStock();
}
async function memoStockSave() {
    const ta = document.getElementById('memoStockText');
    const text = (ta?.value || '').trim();
    const picked = memoStockState.picked.slice();
    if (picked.length === 0) { showToast('児童を選んでください'); return; }
    if (!text) { showToast('メモを入力してください'); return; }
    const btn = document.getElementById('memoStockSaveBtn');
    if (btn) { btn.disabled = true; btn.textContent = '保存中...'; }
    try {
        // 1 人ずつ保存する。途中で失敗したら、保存できた児童は選択から外し、残りだけやり直せるようにする
        for (const name of picked) {
            await dataAdapter.addMemoStock({ childName: name, date: memoStockState.date, text });
            memoStockState.picked = memoStockState.picked.filter(n => n !== name);
        }
        memoStockState.stock = await dataAdapter.getMemoStock(memoStockState.date);
        showToast(picked.length > 1 ? `${picked.length} 名のメモをためました` : `${picked[0]} さんのメモをためました`);
        memoStockState.draft = '';
        renderMemoStock();
    } catch (e) {
        console.error('メモの保存エラー:', e);
        const left = memoStockState.picked.length;
        showToast(left < picked.length ? `${left} 名分を保存できませんでした。もう一度「このメモをためる」を押してください` : 'メモを保存できませんでした。もう一度お試しください');
        try { memoStockState.stock = await dataAdapter.getMemoStock(memoStockState.date); } catch (e2) { /* ignore */ }
        memoStockState.draft = text;
        renderMemoStock();
    }
}
async function memoStockDelete(id) {
    if (!confirm('このメモを消します。よろしいですか？')) return;
    try {
        await dataAdapter.deleteMemoStock(id);
        memoStockState.stock = memoStockState.stock.filter(m => String(m.id) !== String(id));
        renderMemoStock();
    } catch (e) {
        showToast('消せませんでした。もう一度お試しください');
    }
}

/**
 * 一括記録作成フォームを表示
 */
function showBatchRecordForm() {
    const container = document.getElementById('batchRecordContent');

    // 状態をリセット（並び替え設定はlocalStorageから復元）
    batchRecordState = {
        step: 1,
        date: new Date().toISOString().split('T')[0],
        activities: [],
        detailedActivities: [],
        goals: [],
        selectedChildren: [],
        childrenMemos: {},
        outingDetail: '', // お出かけ先・内容
        sortBy: localStorage.getItem('heartup_sortPreference') || 'name',
        locationFilter: null // null = 自拠点を自動選択
    };

    renderBatchRecordStep1(container);
}

/**
 * Step 1: 日付と活動内容の設定
 */
function renderBatchRecordStep1(container) {
    container.innerHTML = `
        <div class="batch-record-wizard">
            <div class="wizard-progress">
                <div class="progress-step active">1. 日付・活動</div>
                <div class="progress-step">2. 児童選択</div>
                <div class="progress-step">3. 記録入力</div>
            </div>

            <form onsubmit="batchRecordStep1Submit(event)">
                <div class="form-group">
                    <label>日付</label>
                    <input type="date" id="batchDate" required value="${batchRecordState.date}">
                </div>

                <div class="form-group">
                    <label>活動内容（複数選択可）</label>
                    <div class="activity-checkboxes" id="batchActivityCheckboxes">
                        ${buildActivityCheckboxes('batchActivity')}
                    </div>
                    <p style="font-size: 0.85rem; color: #666; margin-top: 0.5rem;">※1つ以上選択してください</p>
                </div>

                <div class="form-group" id="outingDetailContainer" style="display: none;">
                    <label>お出かけ先・内容</label>
                    <input type="text" id="batchOutingDetail" placeholder="例: 〇〇公園へ散歩、スーパーで買い物、水族館見学" value="${batchRecordState.outingDetail || ''}" style="width:100%;">
                    <p style="font-size: 0.85rem; color: #666; margin-top: 0.5rem;">※記録と連絡帳に「お出かけ（〇〇）」として反映されます</p>
                </div>

                <div class="form-group">
                    <label for="batchMenuSelect">今日の練習メニュー（作ってあるメニューから選ぶ・選ばなくてもよい）</label>
                    <select id="batchMenuSelect" style="width:100%;">
                        <option value="">選ばない</option>
                    </select>
                    <label for="batchSupportSelect" style="margin-top:1rem;">今日の専門支援（作ってあるメニューから選ぶ・選ばなくてもよい）</label>
                    <select id="batchSupportSelect" style="width:100%;">
                        <option value="">選ばない</option>
                    </select>
                    <p id="batchMenuHint" style="font-size: 0.85rem; color: #666; margin-top: 0.5rem;">※選ぶと、その日にやった内容として記録に入ります。メニューは「練習メニュー」のタブで作れます。</p>
                </div>

                <div class="form-group" id="detailedActivitiesContainer" style="display: none;">
                    <label>詳細活動項目（選択した活動に応じて表示）</label>
                    <div class="detailed-activity-checkboxes" id="detailedActivityCheckboxes">
                        <!-- 詳細活動項目はJavaScriptで動的に生成 -->
                    </div>
                </div>

                <div class="form-group" id="goalsContainer" style="display: none;">
                    <label>目標項目（選択した活動に応じて表示・複数選択可）</label>
                    <div class="goal-checkboxes" id="goalCheckboxes">
                        <!-- 目標項目はJavaScriptで動的に生成 -->
                    </div>
                    <p style="font-size: 0.85rem; color: #666; margin-top: 0.5rem;">※該当する目標を選択してください（複数選択可）</p>
                </div>

                <div class="wizard-buttons">
                    <button type="submit" class="btn-primary">次へ: 児童選択 →</button>
                </div>
            </form>
        </div>
    `;
    
    // 詳細活動項目の表示/非表示を制御するイベントリスナーを追加
    setTimeout(() => {
        const activityCheckboxes = document.querySelectorAll('#batchActivityCheckboxes input[type="checkbox"]');
        activityCheckboxes.forEach(cb => {
            cb.addEventListener('change', updateDetailedActivities);
        });
        
        // 初期状態で詳細活動項目を更新
        updateDetailedActivities();
    }, 100);

    loadBatchMenuOptions();
}

// 作ってある練習メニューを選択肢に入れる
let batchMenuCache = [];
async function loadBatchMenuOptions() {
    try {
        batchMenuCache = await dataAdapter.getGeneratedMenus();
    } catch (e) {
        batchMenuCache = [];
    }
    const sel = document.getElementById('batchMenuSelect');
    if (!sel) return;
    const esc = t => String(t || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const opts = (list, picked, fallback) => '<option value="">選ばない</option>' + list.map(m => {
        const d = m.createdAt ? String(m.createdAt).slice(0, 10) : '';
        return `<option value="${esc(m.id)}" ${picked === m.id ? 'selected' : ''}>${esc(m.title || fallback)}${d ? `（${d} 作成）` : ''}</option>`;
    }).join('');
    sel.innerHTML = opts(batchMenuCache.filter(m => m.kind !== 'support'), batchRecordState.menuId, '練習メニュー');
    const sup = document.getElementById('batchSupportSelect');
    if (sup) sup.innerHTML = opts(batchMenuCache.filter(m => m.kind === 'support'), batchRecordState.supportId, '専門支援');
    if (batchMenuCache.length === 0) {
        const hint = document.getElementById('batchMenuHint');
        if (hint) hint.textContent = '※まだ保存されたメニューがありません。「練習メニュー」のタブで作って保存すると、ここで選べます。';
    }
}

// 練習メニューを、記録を書く AI に渡す短い文章にする
function practiceMenuToText(menu) {
    if (!menu) return '';
    const lines = [`メニュー名: ${menu.title || ''}`];
    if (menu.purpose) lines.push(`ねらい: ${menu.purpose}`);
    if (Array.isArray(menu.aims) && menu.aims.length) lines.push(`ねらいの内訳: ${menu.aims.join(' / ')}`);
    (menu.sections || []).forEach(sec => {
        const head = [sec.label, sec.name].filter(Boolean).join(' ');
        const steps = (sec.steps || []).slice(0, 4).join(' / ');
        lines.push(`・${head}${sec.minutes ? `（${sec.minutes}分）` : ''}${steps ? `: ${steps}` : ''}`);
    });
    return lines.join('\n').slice(0, 1500);
}

/**
 * 詳細活動項目と目標項目を更新
 */
function updateDetailedActivities() {
    const detailedContainer = document.getElementById('detailedActivitiesContainer');
    const goalsContainer = document.getElementById('goalsContainer');
    const checkboxesContainer = document.getElementById('detailedActivityCheckboxes');
    const goalCheckboxesContainer = document.getElementById('goalCheckboxes');

    // 選択された活動を取得
    const selectedActivities = [];
    document.querySelectorAll('#batchActivityCheckboxes input:checked').forEach(cb => {
        selectedActivities.push(cb.value);
    });

    // お出かけ先の入力欄（お出かけ選択時のみ表示）
    const outingContainer = document.getElementById('outingDetailContainer');
    if (outingContainer) outingContainer.style.display = selectedActivities.includes('outing') ? 'block' : 'none';

    if (selectedActivities.length === 0) {
        detailedContainer.style.display = 'none';
        goalsContainer.style.display = 'none';
        return;
    }

    // 活動が選択されたら詳細項目と目標項目を表示
    detailedContainer.style.display = 'block';
    goalsContainer.style.display = 'block';

    // 現在チェックされている目標を保持
    const checkedGoals = new Set();
    document.querySelectorAll('#goalCheckboxes input[name="goal"]:checked').forEach(cb => {
        checkedGoals.add(cb.value);
    });

    // 選択された活動に対応する詳細項目を表示（活動ごとに明確にグループ化）
    let detailedHtml = '';
    
    selectedActivities.forEach(activity => {
        const activityLabel = ACTIVITY_LABELS[activity];
        const options = detailedActivityOptions[activity] || [];
        if (options.length > 0) {
            detailedHtml += `<div class="detailed-activity-group" style="margin-bottom: 1rem; padding: 0.8rem; background: #f8f9fa; border-radius: 6px; border-left: 4px solid #4CAF50;">
                <h4 style="margin: 0 0 0.5rem 0; font-size: 0.95rem; font-weight: bold; color: #2e7d32;">
                    ${activityLabel}の詳細活動項目:
                </h4>
                <div class="detailed-options" style="margin-left: 0.5rem;">`;

            options.forEach(option => {
                detailedHtml += `<label style="display: block; margin: 0.3rem 0; padding: 0.3rem 0.5rem; background: white; border-radius: 4px; border: 1px solid #e0e0e0;">
                    <input type="checkbox" name="detailedActivity" value="${option.id}" style="margin-right: 0.5rem;">
                    <span>${option.label}</span>
                </label>`;
            });

            detailedHtml += `</div></div>`;
        }
    });

    checkboxesContainer.innerHTML = detailedHtml;

    // 関連する目標項目を動的に生成（活動内容ごとにグループ化）
    let goalsHtml = '';

    selectedActivities.forEach(activity => {
        const activityLabel = ACTIVITY_LABELS[activity];
        const categories = activityGoalMapping[activity] || [];
        
        if (categories.length > 0) {
            goalsHtml += `<div class="goal-activity-group">
                <h4 style="margin: 0.8rem 0 0.3rem 0; font-size: 0.9rem; font-weight: bold; color: #2e7d32; border-left: 3px solid #2e7d32; padding-left: 0.5rem;">
                    ${activityLabel}の目標項目:
                </h4>`;
            
            // この活動に関連する目標カテゴリを表示
            const categoryOrder = ['technical', 'tactics', 'mental', 'physical', 'interpersonal'];
            categoryOrder.forEach(catKey => {
                if (!categories.includes(catKey)) return;
                const catDef = goalCategoryDefinitions[catKey];
                goalsHtml += `<div class="goal-category" style="margin-left: 1rem; margin-bottom: 0.5rem;">
                    <h5 style="margin: 0.3rem 0; font-size: 0.85rem; color: ${catDef.color};">${catDef.label}</h5>`;
                
                catDef.goalIds.forEach(goalId => {
                    const goal = goalOptions.find(g => g.id === goalId);
                    if (goal) {
                        const checked = checkedGoals.has(goal.id) ? ' checked' : '';
                        goalsHtml += `<label style="display: block; margin: 0.2rem 0 0.2rem 0.5rem;"><input type="checkbox" name="goal" value="${goal.id}"${checked}><span>${goal.label}</span></label>`;
                    }
                });
                
                goalsHtml += `</div>`;
            });
            
            goalsHtml += `</div>`;
        }
    });

    goalCheckboxesContainer.innerHTML = goalsHtml;
}

/**
 * Step 1 送信処理
 */
function batchRecordStep1Submit(event) {
    event.preventDefault();

    const date = document.getElementById('batchDate').value;
    const selectedActivities = [];
    document.querySelectorAll('#batchActivityCheckboxes input:checked').forEach(cb => {
        selectedActivities.push(cb.value);
    });

    if (selectedActivities.length === 0) {
        showToast('活動内容を1つ以上選択してください');
        return;
    }

    // 詳細活動項目を取得
    const selectedDetailedActivities = [];
    document.querySelectorAll('input[name="detailedActivity"]:checked').forEach(cb => {
        selectedDetailedActivities.push(cb.value);
    });
    
    // 目標項目を取得
    const selectedGoals = [];
    document.querySelectorAll('input[name="goal"]:checked').forEach(cb => {
        selectedGoals.push(cb.value);
    });

    batchRecordState.date = date;
    batchRecordState.activities = selectedActivities;
    batchRecordState.outingDetail = selectedActivities.includes('outing')
        ? (document.getElementById('batchOutingDetail')?.value || '').trim()
        : '';
    batchRecordState.detailedActivities = selectedDetailedActivities;
    batchRecordState.goals = selectedGoals;
    const menuId = document.getElementById('batchMenuSelect')?.value || '';
    const menu = batchMenuCache.find(m => String(m.id) === menuId) || null;
    batchRecordState.menuId = menu ? menu.id : '';
    batchRecordState.menuTitle = menu ? (menu.title || '練習メニュー') : '';
    batchRecordState.menuText = practiceMenuToText(menu);
    const supportId = document.getElementById('batchSupportSelect')?.value || '';
    const support = batchMenuCache.find(m => String(m.id) === supportId) || null;
    batchRecordState.supportId = support ? support.id : '';
    batchRecordState.supportTitle = support ? (support.title || '専門支援') : '';
    batchRecordState.supportText = practiceMenuToText(support);
    batchRecordState.step = 2;

    const container = document.getElementById('batchRecordContent');
    renderBatchRecordStep2(container);
}

/**
 * Step 2: 参加児童の選択
 */
async function renderBatchRecordStep2(container) {
    console.log('renderBatchRecordStep2 開始, sortBy:', batchRecordState.sortBy);
    
    // dataAdapterから児童一覧を取得（名前とメタデータ）
    const assessments = await dataAdapter.getAssessments();
    const children = await dataAdapter.getChildren();
    console.log('生徒データ取得:', Object.keys(children).length, '名');
    
    // 生徒データを構築（名前、メタデータ）
    const studentData = [];
    
    // アセスメントから生徒名を取得
    const assessmentNames = [...new Set(Object.values(assessments).map(a => a.data?.childName).filter(Boolean))];
    
    // すべての生徒を収集
    const allStudentNames = [...new Set([...assessmentNames, ...Object.keys(children)])];
    
    // 拠点情報を取得（可能な場合）
    let locationsMap = {};
    if (heartUpDB.isReady()) {
        try {
            const locations = await heartUpDB.getLocations();
            locations.forEach(loc => {
                locationsMap[loc.id] = loc.name;
            });
        } catch (e) {
            console.error('拠点情報取得エラー:', e);
        }
    }
    
    // アセスメントから最新の生年月日・ふりがなを引く（児童マスタに無い場合の補完）
    const latestAssessmentByChild = {};
    Object.values(assessments).forEach(a => {
        const n = a.data?.childName;
        if (!n) return;
        const cur = latestAssessmentByChild[n];
        if (!cur || new Date(a.createdAt || 0) > new Date(cur.createdAt || 0)) latestAssessmentByChild[n] = a;
    });

    allStudentNames.forEach(name => {
        const childData = children[name] || {};
        const metadata = childData.metadata || {};
        const formData = latestAssessmentByChild[name]?.data || {};
        const locationId = childData.locationId || latestAssessmentByChild[name]?.locationId || '';
        const locationName = locationId ? (locationsMap[locationId] || `拠点:${locationId}`) : '未設定';

        // 学年は生年月日から算出（assessment-manager.js の amCalculateGrade を利用）
        const rawBirth = childData.birthDate || metadata.birthDate || formData.birthDate || '';
        const birthDate = (typeof normalizeBirthDate === 'function' ? normalizeBirthDate(rawBirth) : '') || rawBirth;
        let grade = childData.grade || metadata.grade || '';
        if (!grade && birthDate && typeof amCalculateGrade === 'function') {
            grade = amCalculateGrade(birthDate) || '';
        }
        const kana = childData.childNameKana || metadata.childNameKana || formData.childNameKana || '';
        const characteristic = childData.characteristic || metadata.characteristic || childData.diagnosis || metadata.diagnosis || formData.diagnosis || '';

        studentData.push({
            name,
            kana,
            grade: grade || '未設定',
            characteristic: characteristic || '未設定',
            locationId,
            locationName,
            createdAt: childData.createdAt || latestAssessmentByChild[name]?.createdAt || new Date().toISOString(),
            attendDays: Array.isArray(childData.attendDays) ? childData.attendDays : [],
            metadata: metadata
        });
    });

    // 初回表示は自拠点の児童だけに絞る（他拠点の児童が混ざらないように）
    if (batchRecordState.locationFilter === undefined || batchRecordState.locationFilter === null) {
        const myLocName = (heartUpDB.isReady() && typeof heartUpDB.getMyLocationName === 'function') ? heartUpDB.getMyLocationName() : '';
        batchRecordState.locationFilter = (myLocName && studentData.some(s => s.locationName === myLocName)) ? myLocName : '';
    }
    
    // 拠点フィルタ用の拠点一覧を作成
    const locationNames = [...new Set(studentData.map(s => s.locationName).filter(n => n && n !== '未設定'))];
    locationNames.sort((a, b) => a.localeCompare(b, 'ja'));
    const hasUnsetLocation = studentData.some(s => s.locationName === '未設定');

    // 拠点フィルタを適用
    let filteredStudents = studentData;
    if (batchRecordState.locationFilter) {
        filteredStudents = studentData.filter(s => s.locationName === batchRecordState.locationFilter);
    }

    // 並び替えを適用
    const sortedStudents = sortStudents(filteredStudents, batchRecordState.sortBy);

    // その曜日に利用する児童を、最初から選んでおく（日付か拠点を変えたときに 1 回だけ。手で選び直した内容は消さない）
    const weekday = batchWeekdayOf(batchRecordState.date);
    const weekdayLabel = '日月火水木金土'[weekday];
    const dayMembers = filteredStudents.filter(s => s.attendDays.includes(weekday)).map(s => s.name);
    const autoKey = batchRecordState.date + '|' + (batchRecordState.locationFilter || '');
    if (batchRecordState.autoPickedFor !== autoKey) {
        batchRecordState.autoPickedFor = autoKey;
        if (batchRecordState.selectedChildren.length === 0 && dayMembers.length > 0) {
            batchRecordState.selectedChildren = dayMembers.slice();
            batchRecordState.autoPickedCount = dayMembers.length;
        } else {
            batchRecordState.autoPickedCount = 0;
        }
    }
    const weekdayNote = dayMembers.length > 0
        ? `${weekdayLabel}曜日に利用する児童として ${dayMembers.length} 名が登録されています。${batchRecordState.autoPickedCount ? '最初から選んであります。お休みの児童は外してください。' : ''}`
        : `${weekdayLabel}曜日に利用する児童は、まだ登録されていません。今日来た児童を選んで下のボタンを押すと、次の${weekdayLabel}曜日から自動で選ばれます。`;

    const activityLabels = ACTIVITY_LABELS;

    const selectedActivityLabels = batchRecordState.activities.map(a => activityLabels[a]).join('、');

    let childrenCheckboxes = '';
    const rowHas = {};   // その行（あ・か・さ…）に児童がいるか
    if (sortedStudents.length === 0) {
        childrenCheckboxes = '<p style="color: #666; padding: 1rem;">登録されている児童がいません。先にアセスメントを作成してください。</p>';
    } else {
        sortedStudents.forEach(student => {
            const checked = batchRecordState.selectedChildren.includes(student.name) ? 'checked' : '';
            
            // メタデータ表示用のバッジ
            const gradeBadge = student.grade !== '未設定' ? 
                `<span class="student-badge grade-badge" title="学年">${student.grade}</span>` : '';
            
            const charBadge = student.characteristic !== '未設定' ? 
                `<span class="student-badge char-badge" title="特性">${student.characteristic}</span>` : '';
            
            const locationBadge = student.locationName !== '未設定' ? 
                `<span class="student-badge location-badge" title="拠点">${student.locationName}</span>` : '';
            
            const row = batchRowOf(student);
            rowHas[row] = true;
            childrenCheckboxes += `
                <label class="child-checkbox-label" data-row="${row}"${batchRecordState.rowFilter && batchRecordState.rowFilter !== row ? ' hidden' : ''}>
                    <input type="checkbox" name="batchChild" value="${student.name}" ${checked} onchange="updateBatchSelectedCount()">
                    <div class="student-info">
                        <span class="student-name">${student.name}${student.kana ? `<span class="student-kana">${student.kana}</span>` : ''}</span>
                        <div class="student-metadata">
                            ${gradeBadge}
                            ${charBadge}
                            ${locationBadge}
                        </div>
                    </div>
                </label>
            `;
        });
    }

    container.innerHTML = `
        <div class="batch-record-wizard">
            <div class="wizard-progress">
                <div class="progress-step completed">1. 日付・活動</div>
                <div class="progress-step active">2. 児童選択</div>
                <div class="progress-step">3. 記録入力</div>
            </div>

            <div class="batch-summary">
                <p><strong>日付:</strong> ${batchRecordState.date}</p>
                <p><strong>活動:</strong> ${selectedActivityLabels}</p>
                ${batchRecordState.menuTitle ? `<p><strong>練習メニュー:</strong> ${batchRecordState.menuTitle}</p>` : ''}
                ${batchRecordState.supportTitle ? `<p><strong>専門支援:</strong> ${batchRecordState.supportTitle}</p>` : ''}
                ${batchRecordState.detailedActivities && batchRecordState.detailedActivities.length > 0 ? `<p><strong>詳細:</strong> ${batchRecordState.detailedActivities.map(id => {
                    for (const opts of Object.values(detailedActivityOptions)) {
                        const found = opts.find(o => o.id === id);
                        if (found) return found.label;
                    }
                    return id;
                }).join('、')}</p>` : ''}
                ${batchRecordState.goals && batchRecordState.goals.length > 0 ? `<p><strong>目標:</strong> ${batchRecordState.goals.map(id => {
                    const found = goalOptions.find(g => g.id === id);
                    return found ? found.label : id;
                }).join('、')}</p>` : ''}
            </div>

            <form onsubmit="batchRecordStep2Submit(event)">
                <div class="form-group">
                    <label>参加児童を選択</label>
                    
                    <!-- フィルタ・並び替えコントロール -->
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem; flex-wrap: wrap; gap: 0.5rem;">
                        <div style="display: flex; gap: 0.5rem;">
                            <button type="button" class="btn-small" onclick="selectAllBatchChildren()">全選択</button>
                            <button type="button" class="btn-small" onclick="deselectAllBatchChildren()">選択解除</button>
                            <button type="button" onclick="refreshBatchChildren()" style="padding: 0.3rem 0.8rem; font-size: 0.85rem; background: #4CAF50; color: white; border: none; border-radius: 4px; cursor: pointer;">更新</button>
                        </div>

                        <div style="display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap;">
                            <span style="font-size: 0.85rem; color: #666;">拠点:</span>
                            <select id="batchLocationFilter" onchange="changeBatchLocationFilter(this.value)" style="padding: 0.3rem 0.5rem; font-size: 0.85rem; border: 1px solid #ddd; border-radius: 4px;">
                                <option value="" ${!batchRecordState.locationFilter ? 'selected' : ''}>全拠点</option>
                                ${locationNames.map(name =>
                                    `<option value="${name}" ${batchRecordState.locationFilter === name ? 'selected' : ''}>${name}</option>`
                                ).join('')}
                                ${hasUnsetLocation ? `<option value="未設定" ${batchRecordState.locationFilter === '未設定' ? 'selected' : ''}>未設定</option>` : ''}
                            </select>
                            <span style="font-size: 0.85rem; color: #666;">並び替え:</span>
                            <select id="sortSelect" onchange="changeSortOrder(this.value)" style="padding: 0.3rem 0.5rem; font-size: 0.85rem; border: 1px solid #ddd; border-radius: 4px;">
                                ${sortOptions.map(option =>
                                    `<option value="${option.id}" ${batchRecordState.sortBy === option.id ? 'selected' : ''}>${option.label}</option>`
                                ).join('')}
                            </select>
                        </div>
                    </div>
                    
                    <div class="am-row-filter batch-row-filter" id="batchRowFilter" role="group" aria-label="名前の行でしぼる">
                        ${[['', '全部'], ['あ', 'あ'], ['か', 'か'], ['さ', 'さ'], ['た', 'た'], ['な', 'な'], ['は', 'は'], ['ま', 'ま'], ['や', 'や'], ['ら', 'ら'], ['わ', 'わ'], ['他', 'ほか']].map(([row, label]) =>
                            `<button type="button" class="am-row-btn${(batchRecordState.rowFilter || '') === row ? ' active' : ''}" data-row="${row}" onclick="batchSetRow('${row}')"${row && !rowHas[row] ? ' disabled' : ''}>${label}</button>`
                        ).join('')}
                    </div>

                    <div class="children-selection" id="batchChildrenList">
                        ${childrenCheckboxes}
                    </div>
                    <p class="batch-selected-count">えらんだ児童: <strong id="batchSelectedCount">${batchRecordState.selectedChildren.length}</strong> 名</p>
                    <div class="batch-weekday-box">
                        <p>${weekdayNote}</p>
                        <button type="button" class="btn-small" onclick="saveBatchWeekdayMembers()">いま選んでいる児童を「${weekdayLabel}曜日の児童」として登録する</button>
                    </div>
                </div>

                <div class="wizard-buttons">
                    <button type="button" class="btn-secondary" onclick="batchRecordGoBack(1)">← 戻る</button>
                    <button type="submit" class="btn-primary">次へ: 記録入力 →</button>
                </div>
            </form>
        </div>
    `;
}

// 日付（YYYY-MM-DD）の曜日。0 = 日曜
function batchWeekdayOf(dateStr) {
    const d = new Date(String(dateStr) + 'T00:00:00');
    return isNaN(d) ? new Date().getDay() : d.getDay();
}

// いま一覧に出ている児童について、「この曜日に利用する児童」を、チェックの付いている児童に合わせる
async function saveBatchWeekdayMembers() {
    const weekday = batchWeekdayOf(batchRecordState.date);
    const label = '日月火水木金土'[weekday];
    const boxes = Array.from(document.querySelectorAll('#batchChildrenList input[name="batchChild"]'));
    const checked = boxes.filter(b => b.checked).map(b => b.value);
    if (checked.length === 0) { showToast('児童を 1 名以上選んでから押してください'); return; }
    if (!confirm(`${label}曜日に利用する児童を、いま選んでいる ${checked.length} 名にします。よろしいですか？`)) return;
    const children = await dataAdapter.getChildren();
    let changed = 0, failed = 0;
    for (const box of boxes) {
        const name = box.value;
        const cur = Array.isArray(children[name]?.attendDays) ? children[name].attendDays : [];
        const has = cur.includes(weekday);
        if (box.checked === has) continue;
        const next = box.checked ? [...cur, weekday].sort() : cur.filter(d => d !== weekday);
        try {
            await dataAdapter.saveChild(name);   // アセスメントにしかいない児童は、ここで児童として登録される
            await dataAdapter.updateChildBasicInfo(name, { attendDays: next });
            changed++;
        } catch (e) {
            console.error('曜日の登録に失敗:', name, e);
            failed++;
        }
    }
    batchRecordState.selectedChildren = checked;
    showToast(failed ? `${failed} 名は登録できませんでした。もう一度お試しください` : `${label}曜日の児童を登録しました（${checked.length} 名）`);
    renderBatchRecordStep2(document.getElementById('batchRecordContent'));
}

/**
 * 名前の行（あ行・か行…）を求める。ふりがながあればふりがな、なければ名前の最初の文字で見る
 */
function batchRowOf(student) {
    if (typeof amRowOf === 'function') return amRowOf({ childNameKana: student.kana, name: student.name });
    return '他';
}

/**
 * 行でしぼる（表示を切りかえるだけ。ほかの行でえらんだ児童はそのまま残る）
 */
function batchSetRow(row) {
    batchRecordState.rowFilter = row;
    document.querySelectorAll('#batchRowFilter .am-row-btn').forEach(b => b.classList.toggle('active', b.dataset.row === row));
    document.querySelectorAll('#batchChildrenList .child-checkbox-label').forEach(label => {
        label.hidden = !!row && label.dataset.row !== row;
    });
    const list = document.getElementById('batchChildrenList');
    if (list) list.scrollTop = 0;
}

/**
 * えらんだ人数の表示を更新
 */
function updateBatchSelectedCount() {
    const el = document.getElementById('batchSelectedCount');
    if (el) el.textContent = document.querySelectorAll('#batchChildrenList input[type="checkbox"]:checked').length;
}

/**
 * 全選択（いま表示している児童だけ）
 */
function selectAllBatchChildren() {
    document.querySelectorAll('#batchChildrenList .child-checkbox-label:not([hidden]) input[type="checkbox"]').forEach(cb => {
        cb.checked = true;
    });
    updateBatchSelectedCount();
}

/**
 * 選択解除（いま表示している児童だけ）
 */
function deselectAllBatchChildren() {
    document.querySelectorAll('#batchChildrenList .child-checkbox-label:not([hidden]) input[type="checkbox"]').forEach(cb => {
        cb.checked = false;
    });
    updateBatchSelectedCount();
}

/**
 * 拠点フィルタを変更（一括記録作成Step2用）
 */
async function changeBatchLocationFilter(locationName) {
    // 現在のチェック状態を保存してから再描画
    const currentChecked = [];
    document.querySelectorAll('#batchChildrenList input[type="checkbox"]:checked').forEach(cb => {
        currentChecked.push(cb.value);
    });
    if (currentChecked.length > 0) {
        batchRecordState.selectedChildren = currentChecked;
    }

    batchRecordState.locationFilter = locationName;
    batchRecordState.rowFilter = '';   // 拠点を変えたら行のしぼりこみは解く（その行に児童がいないことがあるため）

    const container = document.getElementById('batchRecordContent');
    await renderBatchRecordStep2(container);
}

/**
 * 並び替え順序を変更
 */
async function changeSortOrder(sortBy) {
    // 現在のチェック状態を保存してから再描画
    const currentChecked = [];
    document.querySelectorAll('#batchChildrenList input[type="checkbox"]:checked').forEach(cb => {
        currentChecked.push(cb.value);
    });
    if (currentChecked.length > 0) {
        batchRecordState.selectedChildren = currentChecked;
    }

    batchRecordState.sortBy = sortBy;
    localStorage.setItem('heartup_sortPreference', sortBy);

    const container = document.getElementById('batchRecordContent');
    await renderBatchRecordStep2(container);
}

/**
 * 同期して児童リストを更新
 */
async function refreshBatchChildren() {
    // 現在のチェック状態を保存
    const currentChecked = [];
    document.querySelectorAll('#batchChildrenList input[type="checkbox"]:checked').forEach(cb => {
        currentChecked.push(cb.value);
    });
    if (currentChecked.length > 0) {
        batchRecordState.selectedChildren = currentChecked;
    }

    refreshStudentSelects();
    const container = document.getElementById('batchRecordContent');
    await renderBatchRecordStep2(container);
}

/**
 * Step 2 送信処理
 */
async function batchRecordStep2Submit(event) {
    event.preventDefault();

    const selectedChildren = [];
    document.querySelectorAll('#batchChildrenList input:checked').forEach(cb => {
        selectedChildren.push(cb.value);
    });

    if (selectedChildren.length === 0) {
        showToast('参加児童を1名以上選択してください');
        return;
    }

    batchRecordState.selectedChildren = selectedChildren;
    batchRecordState.step = 3;

    // 各児童のメモを初期化
    selectedChildren.forEach(name => {
        if (!batchRecordState.childrenMemos[name]) {
            batchRecordState.childrenMemos[name] = { memo: '', noIssue: false };
        }
    });

    // この日にためてあるメモを、メモ欄が空の児童に入れる（同じメモを二度は入れない）
    try {
        const stock = await dataAdapter.getMemoStock(batchRecordState.date);
        batchRecordState.stockApplied = batchRecordState.stockApplied || {};
        selectedChildren.forEach(name => {
            const mine = stock.filter(m => m.childName === name && !batchRecordState.stockApplied[m.id]);
            if (mine.length === 0) return;
            const memoData = batchRecordState.childrenMemos[name];
            memoData.memo = [memoData.memo, ...mine.map(m => m.text)].filter(Boolean).join('\n');
            memoData.stockCount = (memoData.stockCount || 0) + mine.length;
            memoData.stockStaff = [...new Set([...(memoData.stockStaff || []), ...mine.map(m => m.staffName).filter(Boolean)])];
            mine.forEach(m => { batchRecordState.stockApplied[m.id] = true; });
        });
    } catch (e) {
        console.error('ためたメモの読み込みに失敗:', e);
    }

    const container = document.getElementById('batchRecordContent');
    renderBatchRecordStep3(container);
}

/**
 * 前のステップに戻る
 */
function batchRecordGoBack(step) {
    batchRecordState.step = step;
    const container = document.getElementById('batchRecordContent');

    if (step === 1) {
        renderBatchRecordStep1(container);
    } else if (step === 2) {
        renderBatchRecordStep2(container);
    }
}

/**
 * Step 3: 個別メモ入力（一覧形式）
 */
function renderBatchRecordStep3(container) {
    const selectedActivityLabels = formatActivityLabels(batchRecordState.activities, batchRecordState.outingDetail);

    let childrenInputs = '';
    batchRecordState.selectedChildren.forEach((name, index) => {
        const memoData = batchRecordState.childrenMemos[name] || { memo: '', noIssue: false };
        childrenInputs += `
            <div class="batch-child-input">
                <div class="batch-child-header">
                    <span class="batch-child-number">${index + 1}</span>
                    <span class="batch-child-name">${name}</span>
                </div>
                <textarea
                    id="memo_${index}"
                    placeholder="本日の様子を入力（できたこと・課題・気になった行動など、書いた内容はそのまま記録と連絡帳に反映されます）"
                    oninput="updateBatchMemo('${name}', this.value)"
                >${memoData.memo}</textarea>
                <div class="memo-tools">
                    ${typeof VoiceInput !== 'undefined' ? VoiceInput.button(`memo_${index}`) : ''}
                </div>
                ${memoData.stockCount ? `<p class="memo-stock-note">ためてあったメモ ${memoData.stockCount} 件を入れました${memoData.stockStaff && memoData.stockStaff.length ? `（${memoData.stockStaff.join('・')}）` : ''}</p>` : ''}
                <label class="no-issue-label">
                    <input type="checkbox" id="noIssue_${index}"
                        ${memoData.noIssue ? 'checked' : ''}
                        onchange="updateBatchNoIssue('${name}', this.checked)">
                    <span>特に問題なし（定型文を使用）</span>
                </label>
            </div>
        `;
    });

    container.innerHTML = `
        <div class="batch-record-wizard">
            <div class="wizard-progress">
                <div class="progress-step completed">1. 日付・活動</div>
                <div class="progress-step completed">2. 児童選択</div>
                <div class="progress-step active">3. 記録入力</div>
            </div>

            <div class="batch-summary">
                <p><strong>日付:</strong> ${batchRecordState.date}</p>
                <p><strong>活動:</strong> ${selectedActivityLabels}</p>
                ${batchRecordState.menuTitle ? `<p><strong>練習メニュー:</strong> ${batchRecordState.menuTitle}</p>` : ''}
                ${batchRecordState.supportTitle ? `<p><strong>専門支援:</strong> ${batchRecordState.supportTitle}</p>` : ''}
                ${batchRecordState.detailedActivities && batchRecordState.detailedActivities.length > 0 ? `<p><strong>詳細:</strong> ${batchRecordState.detailedActivities.map(id => {
                    for (const opts of Object.values(detailedActivityOptions)) {
                        const found = opts.find(o => o.id === id);
                        if (found) return found.label;
                    }
                    return id;
                }).join('、')}</p>` : ''}
                ${batchRecordState.goals && batchRecordState.goals.length > 0 ? `<p><strong>目標:</strong> ${batchRecordState.goals.map(id => {
                    const found = goalOptions.find(g => g.id === id);
                    return found ? found.label : id;
                }).join('、')}</p>` : ''}
                <p><strong>参加児童:</strong> ${batchRecordState.selectedChildren.length}名</p>
            </div>

            <div class="batch-children-inputs">
                ${childrenInputs}
            </div>

            <div class="wizard-buttons">
                <button type="button" class="btn-secondary" onclick="batchRecordGoBack(2)">← 戻る</button>
                <button type="button" class="btn-primary" onclick="generateBatchRecords()">一括生成</button>
            </div>
        </div>
    `;
}

/**
 * メモを更新
 */
function updateBatchMemo(name, value) {
    if (!batchRecordState.childrenMemos[name]) {
        batchRecordState.childrenMemos[name] = { memo: '', noIssue: false };
    }
    batchRecordState.childrenMemos[name].memo = value;
}

/**
 * 問題なしフラグを更新
 */
function updateBatchNoIssue(name, checked) {
    if (!batchRecordState.childrenMemos[name]) {
        batchRecordState.childrenMemos[name] = { memo: '', noIssue: false };
    }
    batchRecordState.childrenMemos[name].noIssue = checked;
}

/**
 * 一括記録生成
 */
async function generateBatchRecords() {
    const container = document.getElementById('batchRecordContent');

    const selectedActivityLabels = formatActivityLabels(batchRecordState.activities, batchRecordState.outingDetail);

    // ローディング表示
    container.innerHTML = `
        <div class="ai-loading">
            <img src="soccerball.png" alt="読み込み中" class="ai-loading-ball">
            <span class="ai-loading-text" id="batchProgressText">記録と連絡帳を作成中... (${batchRecordState.selectedChildren.length}名分)</span>
        </div>
    `;

    const results = [];

    // 拠点設定（サッカー活動の頻度・連絡帳の文体ルール）を児童ごとに参照
    const nonSoccerByChild = {};
    const styleByChild = {};
    for (const childName of batchRecordState.selectedChildren) {
        try {
            const ctx = await dataAdapter.getChildLocationContext(childName);
            nonSoccerByChild[childName] = resolveNonSoccer(ctx, batchRecordState.activities);
            styleByChild[childName] = ctx.parentNoteStyle || '';
        } catch (e) {
            nonSoccerByChild[childName] = resolveNonSoccer(null, batchRecordState.activities);
            styleByChild[childName] = '';
        }
    }

    try {
        for (const childName of batchRecordState.selectedChildren) {
            const memoData = batchRecordState.childrenMemos[childName] || { memo: '', noIssue: false };

            let observation = memoData.memo;
            if (memoData.noIssue && !observation) {
                observation = '本日も元気に参加しました。特に問題なく、活動に取り組みました。';
            }

            // 詳細活動項目のラベルを解決
            const detailedLabels = (batchRecordState.detailedActivities || []).map(id => {
                for (const opts of Object.values(detailedActivityOptions)) {
                    const found = opts.find(o => o.id === id);
                    if (found) return found.label;
                }
                return id;
            });

            // 目標項目のラベルを解決
            const goalLabels = (batchRecordState.goals || []).map(id => {
                const found = goalOptions.find(g => g.id === id);
                return found ? found.label : id;
            });

            const recordData = {
                date: batchRecordState.date,
                childName,
                activityType: selectedActivityLabels,
                activities: batchRecordState.activities,
                detailedActivities: detailedLabels.join('、'),
                goals: goalLabels.join('、'),
                observation,
                notes: memoData.noIssue ? '特に問題なし' : '',
                outingDetail: batchRecordState.outingDetail || '',
                nonSoccer: nonSoccerByChild[childName] === true,
                parentNoteStyle: styleByChild[childName] || '',
                practiceMenu: batchRecordState.menuText || '',
                supportMenu: batchRecordState.supportText || ''
            };

            let generatedText = '';
            let parentNote = '';

            const progress = document.getElementById('batchProgressText');
            if (progress) progress.textContent = `記録と連絡帳を作成中... (${results.length + 1} / ${batchRecordState.selectedChildren.length} 名)`;

            if (geminiAPI.isInitialized()) {
                // 記録と連絡帳を同時に作る（連絡帳だけ失敗しても、記録は残す。あとで作り直せる）
                const noteJob = geminiAPI.generateParentNote({
                    staffNote: observation,
                    childName,
                    activities: selectedActivityLabels,
                    date: batchRecordState.date,
                    nonSoccer: recordData.nonSoccer || batchRecordState.activities.every(a => GeminiAPI.NON_SOCCER_ACTIVITIES.includes(a)),
                    styleRules: recordData.parentNoteStyle
                }).catch(e => { console.error(`連絡帳生成エラー (${childName}):`, e); return ''; });
                [generatedText, parentNote] = await Promise.all([geminiAPI.generateRecord(recordData), noteJob]);
            } else {
                generatedText = `【活動記録】\n\n日付: ${batchRecordState.date}\n対象児童: ${childName}\n活動内容: ${selectedActivityLabels}\n\n◆ 活動の様子\n${observation}\n\n※ Gemini APIを設定すると、より詳細な記録が自動生成されます`;
            }

            // マークダウンをHTMLに変換して保存（読みやすい形式で永続化）
            const renderedHtml = `<div class="record-rendered" style="line-height:1.8;color:#333;">${convertMarkdownToHTML(generatedText)}</div>`;

            // dataAdapterに保存（連絡帳も同じ記録に入れる）
            const reportKey = `${childName}_記録_${batchRecordState.date}_batch.html`;
            const reportData = {
                activity: recordData.activityType,
                observation: recordData.observation,
                rawMarkdown: generatedText,
                practiceMenuTitle: batchRecordState.menuTitle || '',
                supportMenuTitle: batchRecordState.supportTitle || ''
            };
            if (parentNote) reportData.parentNote = parentNote;
            const saveResult = await dataAdapter.saveDailyReport(reportKey, renderedHtml + (parentNote ? parentNoteBlockHtml(parentNote) : ''), childName, batchRecordState.date, reportData);

            results.push({
                childName,
                recordData,
                generatedText,
                parentNote,
                renderedHtml,
                reportKey,
                reportId: saveResult?.id || null
            });

        }

        // 結果表示
        renderBatchRecordResults(container, results);

    } catch (error) {
        console.error('一括記録生成エラー:', error);
        container.innerHTML = `
            <div style="color: #d32f2f; padding: 1rem;">
                エラーが発生しました: ${error.message}
            </div>
            <button class="btn-secondary" onclick="showBatchRecordForm()">最初からやり直す</button>
        `;
    }
}

// 保存する記録の下に付ける、連絡帳のかたまり
function parentNoteBlockHtml(note) {
    const escaped = String(note).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return `\n<div class="saved-parent-note" style="background:#fff8e1;border:2px solid #ffb300;padding:16px 18px;margin-top:24px;border-radius:8px;">\n<div style="color:#f57c00;font-weight:bold;font-size:1.05rem;margin-bottom:10px;border-left:4px solid #f57c00;padding-left:10px;">保護者向け連絡帳</div>\n<div style="white-space:pre-wrap;line-height:1.8;color:#333;">${escaped}</div>\n</div>`;
}

/**
 * 一括記録結果を表示
 */
function renderBatchRecordResults(container, results) {
    // 結果をグローバルに保存（連絡帳生成用）
    window.batchRecordResults = results;

    // タブHTML生成
    let tabsHTML = '';
    results.forEach((result, index) => {
        tabsHTML += `<button class="batch-tab${index === 0 ? ' active' : ''}" onclick="switchBatchTab(${index})">${result.childName}</button>`;
    });

    // 各児童のコンテンツパネル生成
    let panelsHTML = '';
    results.forEach((result, index) => {
        panelsHTML += `
            <div class="batch-tab-panel${index === 0 ? ' active' : ''}" id="batchPanel_${index}">
                <div class="batch-result-content" id="batchResult_${index}">
                    ${convertMarkdownToHTML(result.generatedText)}
                </div>
                <div class="parent-note-section" id="parentNote_${index}" style="display: ${result.parentNote ? 'block' : 'none'};">
                    <div class="parent-note-header">
                        <strong>保護者向け連絡帳</strong>
                    </div>
                    <div class="parent-note-content">${result.parentNote ? String(result.parentNote).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') : ''}</div>
                    <button class="btn-small" onclick="copyParentNote(${index})">コピー</button>
                </div>
                <!-- 直したいときは、この画面のままAIに頼める（これまでは成長記録一覧から開き直す必要があった） -->
                <div class="am-refine-panel batch-refine-panel">
                    <h4>AIに記録の修正を依頼</h4>
                    <p class="am-refine-hint">直したい点を書いてください。修正後は上書き保存されます（連絡帳の文章はそのまま残ります）。</p>
                    <textarea id="batchRefineRequest_${index}" rows="3" placeholder="例: やっていない行動が書かれているので削除して"></textarea>
                    <div class="am-refine-actions">
                        <button type="button" class="am-btn am-btn-secondary" id="batchRefineBtn_${index}" onclick="batchRefineRecord(${index})">修正を依頼して保存</button>
                    </div>
                </div>
            </div>
        `;
    });

    container.innerHTML = `
        <div class="batch-record-wizard">
            <div class="wizard-progress">
                <div class="progress-step completed">1. 日付・活動</div>
                <div class="progress-step completed">2. 児童選択</div>
                <div class="progress-step completed">3. 記録入力</div>
            </div>

            <div class="batch-summary" style="background: #e8f5e9; border-color: #4CAF50;">
                <h3 style="color: #2e7d32; margin-bottom: 0.5rem;">一括生成完了</h3>
                <p>${results.length}名分の記録と連絡帳を保存しました。${results.some(r => !r.parentNote) ? '連絡帳を作れなかった児童がいます。下の「連絡帳を作り直す」を押してください。' : ''}</p>
            </div>

            <div class="batch-tabs-container">
                <div class="batch-tabs">
                    ${tabsHTML}
                </div>
            </div>

            <div class="batch-tab-panels">
                ${panelsHTML}
            </div>

            <div class="wizard-buttons">
                <button type="button" class="btn-secondary" onclick="generateAllParentNotes()">
                    連絡帳を作り直す
                </button>
                <button type="button" class="btn-primary" onclick="showBatchRecordForm()">新しい一括記録を作成</button>
            </div>
        </div>
    `;
}

/**
 * 一括記録の結果画面から、その児童の記録の修正を AI に頼む（保存済みの記録を上書きし、画面の文章も入れ替える）
 */
async function batchRefineRecord(index) {
    const result = (window.batchRecordResults || [])[index];
    const reqEl = document.getElementById(`batchRefineRequest_${index}`);
    const btn = document.getElementById(`batchRefineBtn_${index}`);
    if (!result || !reqEl || !btn) return;
    const request = (reqEl.value || '').trim();
    if (!request) { showToast('修正内容を入力してください'); return; }
    if (!geminiAPI.isInitialized()) { showToast('Gemini APIが設定されていません'); return; }
    if (typeof amRefineDailyReport !== 'function') { showToast('修正の準備ができませんでした。ページを読み込み直してください', 'error'); return; }

    const key = result.reportId || result.reportKey;
    const originalLabel = btn.textContent;
    btn.disabled = true;
    btn.textContent = 'AIが修正中...';
    try {
        await amRefineDailyReport(key, request);
        const saved = await dataAdapter.getDailyReportWithHtml(key);
        const rd = (saved && (saved.report_data || saved.data)) || {};
        if (rd.rawMarkdown) {
            result.generatedText = rd.rawMarkdown;
            const body = document.getElementById(`batchResult_${index}`);
            if (body) body.innerHTML = convertMarkdownToHTML(rd.rawMarkdown);
        }
        reqEl.value = '';
        showToast('記録を修正して保存しました');
    } catch (error) {
        console.error('一括記録の修正依頼エラー:', error);
        showToast('修正に失敗しました。時間をおいて、やり直してください' + (error.message ? '（' + error.message + '）' : ''), 'error');
    } finally {
        btn.disabled = false;
        btn.textContent = originalLabel;
    }
}

/**
 * 一括記録結果のタブを切り替え
 */
function switchBatchTab(index) {
    // タブのactive切り替え
    document.querySelectorAll('.batch-tab').forEach(tab => tab.classList.remove('active'));
    const tabs = document.querySelectorAll('.batch-tab');
    if (tabs[index]) tabs[index].classList.add('active');

    // パネルのactive切り替え
    document.querySelectorAll('.batch-tab-panel').forEach(panel => panel.classList.remove('active'));
    const panel = document.getElementById(`batchPanel_${index}`);
    if (panel) panel.classList.add('active');
}

/**
 * 全児童の連絡帳文章を一括生成
 */
async function generateAllParentNotes() {
    if (!window.batchRecordResults || window.batchRecordResults.length === 0) {
        showToast('生成する記録がありません');
        return;
    }

    const btn = document.querySelector('.wizard-buttons .btn-secondary');
    const originalText = btn.textContent;
    btn.textContent = '生成中...';
    btn.disabled = true;

    // サッカーボール回転ローディングを表示
    const resultsArea = document.querySelector('.batch-results');
    const loadingEl = document.createElement('div');
    loadingEl.className = 'ai-loading';
    loadingEl.id = 'parentNoteLoading';
    loadingEl.innerHTML = '<img src="soccerball.png" alt="読み込み中" class="ai-loading-ball"><span class="ai-loading-text">連絡帳文章を一括生成中...</span>';
    if (resultsArea) resultsArea.parentNode.insertBefore(loadingEl, resultsArea);

    try {
        const records = window.batchRecordResults.map(r => ({
            childName: r.childName,
            observation: r.recordData.observation,
            activities: r.recordData.activities,
            activityType: r.recordData.activityType,
            date: r.recordData.date,
            nonSoccer: r.recordData.nonSoccer === true
                || (Array.isArray(r.recordData.activities) && r.recordData.activities.length > 0
                    && r.recordData.activities.every(a => GeminiAPI.NON_SOCCER_ACTIVITIES.includes(a))),
            styleRules: r.recordData.parentNoteStyle || ''
        }));

        if (geminiAPI.isInitialized()) {
            const parentNotes = await geminiAPI.generateBatchParentNotes(records);

            // 各連絡帳を表示 & 保存済み記録に追記
            for (let index = 0; index < parentNotes.length; index++) {
                const note = parentNotes[index];
                const section = document.getElementById(`parentNote_${index}`);
                if (section && note.success) {
                    const content = section.querySelector('.parent-note-content');
                    content.textContent = note.parentNote;
                    section.style.display = 'block';
                    const result = window.batchRecordResults[index];
                    result.parentNote = note.parentNote;

                    // 保存済み記録に連絡帳文章を追記
                    try {
                        const targetKey = result.reportId || result.reportKey;
                        if (targetKey) {
                            const parentNoteHtml = parentNoteBlockHtml(note.parentNote);
                            const baseHtml = result.renderedHtml || `<div class="record-rendered" style="line-height:1.8;color:#333;">${convertMarkdownToHTML(result.generatedText)}</div>`;
                            const newHtml = baseHtml + parentNoteHtml;
                            await dataAdapter.updateDailyReport(targetKey, {
                                html: newHtml,
                                reportData: {
                                    activity: result.recordData.activityType,
                                    observation: result.recordData.observation,
                                    rawMarkdown: result.generatedText,
                                    practiceMenuTitle: batchRecordState.menuTitle || '',
                                    supportMenuTitle: batchRecordState.supportTitle || '',
                                    parentNote: note.parentNote
                                }
                            });
                        }
                    } catch (e) {
                        console.error(`連絡帳の記録への保存エラー (${result.childName}):`, e);
                    }
                }
            }

            showToast('連絡帳文章の生成が完了し、記録に保存されました');
        } else {
            showToast('Gemini APIが設定されていません。設定画面からAPIキーを設定してください。');
        }
    } catch (error) {
        console.error('連絡帳生成エラー:', error);
        showToast('連絡帳の生成に失敗しました: ' + error.message);
    } finally {
        btn.textContent = originalText;
        btn.disabled = false;
        const loading = document.getElementById('parentNoteLoading');
        if (loading) loading.remove();
    }
}

// ========================================
// 公式様式レンダリング関数
// ========================================

/**
 * 専門的支援実施計画のHTMLをレンダリング
 */
function renderOfficialSupportPlan(childName, data) {
    const today = new Date().toLocaleDateString('ja-JP');
    const items = data.items || [];

    let itemsHTML = '';
    items.forEach(item => {
        itemsHTML += `
            <tr>
                <td style="text-align:center; font-weight:bold; width:120px;">${item.category || ''}</td>
                <td style="width:180px;">${item.goal || ''}</td>
                <td>${item.content || ''}</td>
                <td style="width:180px;">${item.method || ''}</td>
                <td style="text-align:center; width:80px;">${item.period || ''}</td>
            </tr>
        `;
    });

    return `
        <div class="official-plan-container" style="font-family: 'Hiragino Kaku Gothic ProN', sans-serif; background: white; padding: 20px;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 15px;">
                <div>
                    <h2 style="color: #d35400; margin: 0;">${childName}さんの専門的支援実施計画</h2>
                </div>
                <div style="text-align: right; font-size: 11pt;">
                    <p style="margin: 3px 0;">施設名：カラーズFC鳥栖</p>
                    <p style="margin: 3px 0;">利用サービス：放課後等デイサービス</p>
                    <p style="margin: 3px 0;">作成日：${today}</p>
                </div>
            </div>

            <div style="margin-bottom: 15px; background: #f8f9fa; padding: 12px; border-radius: 8px;">
                <h4 style="color: #d35400; margin: 0 0 8px 0;">アセスメント結果</h4>
                <p style="margin: 5px 0;"><strong>本人：</strong>${data.assessmentSelf || ''}</p>
                <p style="margin: 5px 0;"><strong>家族：</strong>${data.assessmentFamily || ''}</p>
            </div>

            <div style="margin-bottom: 15px; background: #f8f9fa; padding: 12px; border-radius: 8px;">
                <h4 style="color: #d35400; margin: 0 0 8px 0;">総合的な支援の方針</h4>
                <p style="margin: 0;">${data.supportPolicy || ''}</p>
            </div>

            <table style="width: 100%; border-collapse: collapse; margin-bottom: 15px;">
                <tr>
                    <td style="background: #f8f9fa; padding: 10px; border: 1px solid #ddd; font-weight: bold; color: #d35400; width: 100px;">長期目標</td>
                    <td style="padding: 10px; border: 1px solid #ddd;">${data.longTermGoal || ''}</td>
                </tr>
                <tr>
                    <td style="background: #f8f9fa; padding: 10px; border: 1px solid #ddd; font-weight: bold; color: #d35400;">短期目標</td>
                    <td style="padding: 10px; border: 1px solid #ddd;">${data.shortTermGoal || ''}</td>
                </tr>
            </table>

            <table style="width: 100%; border-collapse: collapse; margin-bottom: 15px;">
                <thead>
                    <tr style="background: #f8f9fa;">
                        <th style="border: 1px solid #ddd; padding: 10px; font-size: 10pt;">特に支援を要する項目</th>
                        <th style="border: 1px solid #ddd; padding: 10px; font-size: 10pt;">目指すべき達成目標</th>
                        <th style="border: 1px solid #ddd; padding: 10px; font-size: 10pt;">具体的な支援の内容</th>
                        <th style="border: 1px solid #ddd; padding: 10px; font-size: 10pt;">実施方法</th>
                        <th style="border: 1px solid #ddd; padding: 10px; font-size: 10pt;">達成時期</th>
                    </tr>
                </thead>
                <tbody>
                    ${itemsHTML}
                </tbody>
            </table>
        </div>
    `;
}

/**
 * 個別支援計画のHTMLをレンダリング
 */
function renderOfficialIndividualPlan(childName, data) {
    const today = new Date().toLocaleDateString('ja-JP');
    const selfSupport = data.selfSupport || [];
    const familySupport = data.familySupport || {};
    const transitionSupport = data.transitionSupport || {};

    let selfSupportHTML = '';
    selfSupport.forEach((item, index) => {
        const rowspanAttr = index === 0 ? `rowspan="${selfSupport.length}"` : '';
        const categoryCell = index === 0 ? `<td style="text-align:center; font-weight:bold; width:60px; vertical-align:middle; background:#fafafa;" ${rowspanAttr}>本人支援</td>` : '';

        selfSupportHTML += `
            <tr>
                ${categoryCell}
                <td style="width:130px;">${item.needs || ''}</td>
                <td style="width:140px;">${item.goal || ''}</td>
                <td>${item.content || ''}</td>
                <td style="text-align:center; width:60px;">${item.period || ''}</td>
                <td style="width:90px;">${item.staff || ''}</td>
                <td style="width:130px;">${item.notes || ''}</td>
                <td style="text-align:center; width:40px;">${item.priority || ''}</td>
            </tr>
        `;
    });

    return `
        <div class="official-plan-container" style="font-family: 'Hiragino Kaku Gothic ProN', sans-serif; background: white; padding: 20px;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 15px;">
                <div>
                    <h2 style="color: #d35400; margin: 0;">${childName}さんの個別支援計画</h2>
                    <p style="color: #666; margin: 5px 0 0 0;">（代替支援用）</p>
                </div>
                <div style="text-align: right; font-size: 11pt;">
                    <p style="margin: 3px 0;">施設名：カラーズFC鳥栖</p>
                    <p style="margin: 3px 0;">利用サービス：放課後等デイサービス</p>
                    <p style="margin: 3px 0;">作成日：${today}</p>
                </div>
            </div>

            <div style="margin-bottom: 15px; background: #f8f9fa; padding: 12px; border-radius: 8px;">
                <h4 style="color: #d35400; margin: 0 0 8px 0;">利用児及び家族の生活に対する意向</h4>
                <p style="margin: 5px 0;"><strong>本人：</strong>${data.intentSelf || ''}</p>
                <p style="margin: 5px 0;"><strong>家族：</strong>${data.intentFamily || ''}</p>
            </div>

            <div style="margin-bottom: 15px; background: #f8f9fa; padding: 12px; border-radius: 8px;">
                <h4 style="color: #d35400; margin: 0 0 8px 0;">総合的な支援の方針</h4>
                <p style="margin: 0;">${data.supportPolicy || ''}</p>
            </div>

            <table style="width: 100%; border-collapse: collapse; margin-bottom: 15px;">
                <tr>
                    <td style="background: #f8f9fa; padding: 10px; border: 1px solid #ddd; font-weight: bold; color: #d35400; width: 150px;">長期目標<br><span style="font-size:9pt;color:#666;">（内容・期間等）</span></td>
                    <td style="padding: 10px; border: 1px solid #ddd;">${data.longTermGoal || ''}</td>
                    <td style="padding: 10px; border: 1px solid #ddd; width: 200px; background: #fafafa;">
                        <div style="font-size: 9pt; color: #666; margin-bottom: 5px;">支援の標準的な提供時間等</div>
                        ${data.scheduleInfo || ''}
                    </td>
                </tr>
                <tr>
                    <td style="background: #f8f9fa; padding: 10px; border: 1px solid #ddd; font-weight: bold; color: #d35400;">短期目標<br><span style="font-size:9pt;color:#666;">（内容・期間等）</span></td>
                    <td style="padding: 10px; border: 1px solid #ddd;" colspan="2">${data.shortTermGoal || ''}</td>
                </tr>
            </table>

            <table style="width: 100%; border-collapse: collapse; font-size: 10pt;">
                <thead>
                    <tr style="background: #f8f9fa;">
                        <th style="border: 1px solid #ddd; padding: 8px;" colspan="2">項目（本人のニーズ等）</th>
                        <th style="border: 1px solid #ddd; padding: 8px;">具体的な達成目標</th>
                        <th style="border: 1px solid #ddd; padding: 8px;">支援内容</th>
                        <th style="border: 1px solid #ddd; padding: 8px;">達成時期</th>
                        <th style="border: 1px solid #ddd; padding: 8px;">担当者</th>
                        <th style="border: 1px solid #ddd; padding: 8px;">留意事項</th>
                        <th style="border: 1px solid #ddd; padding: 8px;">優先順位</th>
                    </tr>
                </thead>
                <tbody>
                    ${selfSupportHTML}
                    <tr>
                        <td style="text-align:center; font-weight:bold; width:60px; vertical-align:middle; background:#fafafa;">家族支援</td>
                        <td>${familySupport.needs || ''}</td>
                        <td>${familySupport.goal || ''}</td>
                        <td>${familySupport.content || ''}</td>
                        <td style="text-align:center;">${familySupport.period || ''}</td>
                        <td>${familySupport.staff || ''}</td>
                        <td>${familySupport.notes || ''}</td>
                        <td></td>
                    </tr>
                    <tr>
                        <td style="text-align:center; font-weight:bold; width:60px; vertical-align:middle; background:#fafafa;">移行支援</td>
                        <td>${transitionSupport.needs || ''}</td>
                        <td>${transitionSupport.goal || ''}</td>
                        <td>${transitionSupport.content || ''}</td>
                        <td style="text-align:center;">${transitionSupport.period || ''}</td>
                        <td>${transitionSupport.staff || ''}</td>
                        <td>${transitionSupport.notes || ''}</td>
                        <td></td>
                    </tr>
                </tbody>
            </table>
        </div>
    `;
}

/**
 * 連絡帳文章をクリップボードにコピー
 */
function copyParentNote(index) {
    const content = document.querySelector(`#parentNote_${index} .parent-note-content`);
    if (content) {
        navigator.clipboard.writeText(content.textContent).then(() => {
            showToast('連絡帳文章をコピーしました');
        }).catch(err => {
            console.error('コピーエラー:', err);
            // フォールバック
            const textarea = document.createElement('textarea');
            textarea.value = content.textContent;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
            showToast('連絡帳文章をコピーしました');
        });
    }
}

/**
 * 振り返り用の生徒選択肢をフィルタリング
 */
async function filterReviewStudentOptions(searchText) {
    const select = document.getElementById('reviewChildNameSelect');
    if (!select) return;

    const assessments = await dataAdapter.getAssessments();
    const allNames = [...new Set(Object.values(assessments).map(a => a.data?.childName).filter(Boolean))];

    // 検索テキストで絞り込み
    const filtered = searchText
        ? allNames.filter(name => name.includes(searchText))
        : allNames;

    // オプションを再構築
    let options = '<option value="">選択してください</option>';
    filtered.forEach(name => {
        options += `<option value="${name}">${name}</option>`;
    });
    options += '<option value="__manual__">手動で入力</option>';

    select.innerHTML = options;
}

// ========================================
// CSVインポート機能
// ========================================

/**
 * CSVインポートフォームを表示
 */
function showCsvImportForm() {
    const container = document.getElementById('csvImportContent');
    if (!container) return;

    container.innerHTML = `
        <div class="csv-import-container">
            <div class="import-type-selector">
                <h4>インポートするデータの種類を選択</h4>
                <div class="import-type-buttons">
                    <button class="import-type-btn active" data-type="childInfo" onclick="selectImportType('childInfo')">
                        <span class="import-type-icon"><svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/></svg></span>
                        <span class="import-type-label">児童基本情報</span>
                    </button>
                    <button class="import-type-btn" data-type="supportPlan" onclick="selectImportType('supportPlan')">
                        <span class="import-type-icon"><svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3h-4.2c-.4-1.2-1.5-2-2.8-2s-2.4.8-2.8 2H5c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.6 0 1 .4 1 1s-.4 1-1 1-1-.4-1-1 .4-1 1-1zm-5 6h10v2H7V9zm0 4h10v2H7v-2zm0 4h7v2H7v-2z"/></svg></span>
                        <span class="import-type-label">支援計画</span>
                    </button>
                    <button class="import-type-btn" data-type="record" onclick="selectImportType('record')">
                        <span class="import-type-icon"><svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 17.25V21h3.75L17.8 9.94l-3.75-3.75L3 17.25zM20.7 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34a.996.996 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg></span>
                        <span class="import-type-label">活動記録</span>
                    </button>
                </div>
            </div>

            <div class="csv-import-form">
                <div id="importTypeInfo" class="import-type-info">
                    <h4>児童基本情報のインポート</h4>
                    <p>CSVファイルに以下のフィールドを含めてください：</p>
                    <div class="required-fields">
                        <span class="field-badge required">氏名（必須）</span>
                        <span class="field-badge">ふりがな</span>
                        <span class="field-badge">生年月日</span>
                        <span class="field-badge">性別</span>
                        <span class="field-badge">診断名</span>
                        <span class="field-badge">受給者証番号</span>
                        <span class="field-badge">保護者名</span>
                        <span class="field-badge">学校・園名</span>
                    </div>
                </div>

                <div class="file-upload-area" id="fileUploadArea">
                    <input type="file" id="csvFileInput" accept=".csv,.xlsx,.xls,.xlsm" onchange="handleCsvFileSelect(event)" style="display:none;">
                    <div class="upload-icon"><svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM14 13v4h-4v-4H7l5-5 5 5h-3z"/></svg></div>
                    <p>クリックしてCSV / Excelファイルを選択<br>またはドラッグ＆ドロップ</p>
                    <p class="file-hint">対応形式: CSV（UTF-8 / Shift_JIS）、Excel（.xlsx）</p>
                </div>

                <div id="selectedFileInfo" class="selected-file-info" style="display:none;">
                    <span class="file-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg></span>
                    <span id="selectedFileName" class="file-name"></span>
                    <button class="btn-remove-file" onclick="clearCsvFile()">×</button>
                </div>

                <div class="import-actions">
                    <button class="btn-download-template" onclick="downloadCsvTemplate()">
                        テンプレートをダウンロード
                    </button>
                    <button id="importBtn" class="btn-primary" onclick="executeImport()" disabled>
                        インポート実行
                    </button>
                </div>
            </div>

            <div id="importResult" class="import-result" style="display:none;">
                <!-- インポート結果がここに表示 -->
            </div>
        </div>
    `;

    // ドラッグ＆ドロップ設定
    const uploadArea = document.getElementById('fileUploadArea');
    uploadArea.addEventListener('click', () => {
        document.getElementById('csvFileInput').click();
    });
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.classList.add('dragover');
    });
    uploadArea.addEventListener('dragleave', () => {
        uploadArea.classList.remove('dragover');
    });
    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.classList.remove('dragover');
        const files = e.dataTransfer.files;
        if (files.length > 0 && /\.(csv|xlsx|xls|xlsm)$/i.test(files[0].name)) {
            handleCsvFile(files[0]);
        } else {
            showToast('CSVまたはExcelファイルを選択してください');
        }
    });

    // 現在の選択タイプを保存
    window.currentImportType = 'childInfo';
}

// 現在選択されているCSVファイル
window.selectedCsvFile = null;
window.currentImportType = 'childInfo';

/**
 * インポートタイプを選択
 */
function selectImportType(type) {
    window.currentImportType = type;

    // ボタンのアクティブ状態を更新
    document.querySelectorAll('.import-type-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.type === type);
    });

    // 情報パネルを更新
    const infoPanel = document.getElementById('importTypeInfo');
    const typeInfo = {
        childInfo: {
            title: '児童基本情報のインポート',
            description: 'CSVファイルに以下のフィールドを含めてください：',
            fields: [
                { name: '氏名', required: true },
                { name: 'ふりがな', required: false },
                { name: '生年月日', required: false },
                { name: '性別', required: false },
                { name: '診断名', required: false },
                { name: '受給者証番号', required: false },
                { name: '保護者名', required: false },
                { name: '学校・園名', required: false }
            ]
        },
        supportPlan: {
            title: '支援計画のインポート',
            description: 'CSVファイルに以下のフィールドを含めてください：',
            fields: [
                { name: '児童名', required: true },
                { name: '作成日', required: false },
                { name: '支援期間', required: false },
                { name: '長期目標', required: false },
                { name: '短期目標', required: false },
                { name: '支援内容', required: false },
                { name: '家族支援', required: false },
                { name: '備考', required: false }
            ]
        },
        record: {
            title: '活動記録のインポート',
            description: 'CSVまたはExcel（.xlsx）の1行目に以下の列名を入れてください（HUG形式の縦型CSVも可）：',
            fields: [
                { name: '日付', required: true },
                { name: '児童名', required: true },
                { name: '活動内容', required: false },
                { name: '様子', required: false },
                { name: '備考', required: false }
            ]
        }
    };

    const info = typeInfo[type];
    const fieldsHTML = info.fields.map(f =>
        `<span class="field-badge${f.required ? ' required' : ''}">${f.name}${f.required ? '（必須）' : ''}</span>`
    ).join('');

    infoPanel.innerHTML = `
        <h4>${info.title}</h4>
        <p>${info.description}</p>
        <div class="required-fields">${fieldsHTML}</div>
    `;
}

/**
 * CSVファイル選択時の処理
 */
async function handleCsvFileSelect(event) {
    const file = event.target.files[0];
    if (file) {
        await handleCsvFile(file);
    }
}

/**
 * CSVファイルを処理
 */
async function handleCsvFile(file) {
    window.selectedCsvFile = file;

    // ファイル情報を表示
    document.getElementById('fileUploadArea').style.display = 'none';
    const fileInfo = document.getElementById('selectedFileInfo');
    fileInfo.style.display = 'flex';
    document.getElementById('selectedFileName').textContent = file.name;

    // フォルダ選択UIを表示
    await showFolderSelection();
}

// フォルダ選択は不要（localStorageのみで動作）
async function showFolderSelection() {
    // CSVインポートはlocalStorageに直接保存するため、フォルダ選択は不要
    document.getElementById('importBtn').disabled = false;
}

/**
 * 選択したCSVファイルをクリア
 */
function clearCsvFile() {
    resetCsvSelection();
    document.getElementById('importResult').style.display = 'none';
}

/**
 * CSV選択状態をリセット（結果表示は維持）
 */
function resetCsvSelection() {
    window.selectedCsvFile = null;
    document.getElementById('csvFileInput').value = '';
    document.getElementById('fileUploadArea').style.display = 'flex';
    document.getElementById('selectedFileInfo').style.display = 'none';
    document.getElementById('importBtn').disabled = true;
}

/**
 * CSVテンプレートをダウンロード
 */
function downloadCsvTemplate() {
    const templates = {
        childInfo: {
            filename: '児童基本情報_テンプレート.csv',
            headers: ['氏名', 'ふりがな', '生年月日', '性別', '診断名', '受給者証番号', '保護者名', '学校・園名', '学年'],
            sample: ['山田太郎', 'やまだたろう', '2015-04-01', '男', 'ASD', '1234567890', '山田花子', '○○小学校', '3年']
        },
        supportPlan: {
            filename: '支援計画_テンプレート.csv',
            headers: ['児童名', '作成日', '支援期間', '長期目標', '短期目標', '支援内容', '家族支援', '備考'],
            sample: ['山田太郎', '2024-04-01', '2024年4月〜2024年9月', '集団活動への参加', 'ルールを守って活動できる', '視覚的支援を用いた説明', '家庭での様子の共有', '']
        },
        record: {
            filename: '活動記録_テンプレート.csv',
            headers: ['日付', '児童名', '活動内容', '様子', '備考'],
            sample: ['2024-04-15', '山田太郎', 'ウォーミングアップ、ミニゲーム', '積極的に参加できた', '']
        }
    };

    const template = templates[window.currentImportType];
    const bom = '\uFEFF'; // UTF-8 BOM for Excel compatibility
    const content = bom + [template.headers.join(','), template.sample.join(',')].join('\n');

    const blob = new Blob([content], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = template.filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

/**
 * インポートを実行
 */
async function executeImport() {
    try {
        if (!window.selectedCsvFile) {
            showToast('CSVファイルを選択してください');
            return;
        }

        const btn = document.getElementById('importBtn');
        if (!btn) {
            showToast('インポートボタンが見つかりません');
            return;
        }
        const originalText = btn.textContent;
        btn.textContent = 'インポート中...';
        btn.disabled = true;

        try {
            // CSVの内容を先読みしてデータ種別を自動検出
            // Excel は先頭シートを CSV に変換、CSV は文字コードを自動判定して読む
            const csvText = await csvImporter.readFile(window.selectedCsvFile);

            const detectedType = csvImporter.detectContentType(csvText);
            const importType = detectedType || window.currentImportType;

            // 自動検出でタイプが変わった場合、UIのタイプも更新
            if (detectedType && detectedType !== window.currentImportType) {
                console.log(`CSVの内容を自動検出: ${window.currentImportType} → ${detectedType}`);
                window.currentImportType = detectedType;
            }

            let result;
            const options = {};

            switch (importType) {
                case 'childInfo':
                    result = await csvImporter.importChildInfo(window.selectedCsvFile, options);
                    break;
                case 'supportPlan':
                    result = await csvImporter.importSupportPlan(window.selectedCsvFile, options);
                    break;
                case 'record':
                    result = await csvImporter.importRecords(window.selectedCsvFile, options);
                    break;
                default:
                    throw new Error('不明なインポートタイプ: ' + importType);
            }

            if (!result) {
                throw new Error('インポート結果が返されませんでした');
            }

            // 成功メッセージをアラートで表示
            showToast(result.success ? result.message : 'インポートに失敗しました: ' + result.message);

            // 結果を表示
            showImportResult(result);

            // 結果が見えるようにスクロール
            const resultDiv = document.getElementById('importResult');
            if (resultDiv) resultDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });

        } catch (error) {
            console.error('インポートエラー:', error);
            showToast('インポートエラー: ' + error.message);
            try {
                showImportResult({
                    success: false,
                    message: error.message
                });
                const resultDiv = document.getElementById('importResult');
                if (resultDiv) resultDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
            } catch (displayError) {
                console.error('結果表示エラー:', displayError);
            }
        } finally {
            btn.textContent = originalText;
            btn.disabled = false;
        }
    } catch (outerError) {
        console.error('executeImport 外側エラー:', outerError);
        showToast('予期しないエラー: ' + outerError.message);
    }
}

/**
 * インポート結果を表示
 */
function showImportResult(result) {
    const resultDiv = document.getElementById('importResult');
    resultDiv.style.display = 'block';

    if (result.success) {
        const namesHTML = result.importedNames
            ? result.importedNames.map(name => `<span class="imported-name">${name}</span>`).join('')
            : '';

        resultDiv.innerHTML = `
            <div class="import-success">
                <div class="success-icon">✓</div>
                <h4>インポート完了</h4>
                <p>${result.message}</p>
                ${namesHTML ? `<div class="imported-names">${namesHTML}</div>` : ''}
            </div>
        `;

        // 成功時は自動でファイル選択をリセット（続けて別のファイルをインポート可能に）
        resetCsvSelection();
    } else {
        resultDiv.innerHTML = `
            <div class="import-error">
                <div class="error-icon">✗</div>
                <h4>インポート失敗</h4>
                <p>${result.message}</p>
            </div>
            <div class="import-result-actions">
                <button class="btn-secondary" onclick="clearCsvFile()">やり直す</button>
            </div>
        `;
    }
}

// ========================================
// 練習メニューアップロード機能
// ========================================

// 練習メニューの管理は招待制のGoogleログイン（auth-guard）で担保されるため、
// 共有パスワード方式は廃止（他事業所フィードバック対応）

/**
 * 練習メニューアップロードフォームを表示
 */
function showPracticeUploadForm() {
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modalBody');

    modalBody.innerHTML = `
        <h2 style="color: #2e7d32; margin-bottom: 1.5rem;">練習メニューを追加</h2>
        <form id="practiceUploadForm" onsubmit="submitPracticeUpload(event)">
            <div class="form-group">
                <label for="uploadTitle">タイトル <span style="color: #e74c3c;">*</span></label>
                <input type="text" id="uploadTitle" required placeholder="例：ラダートレーニング">
            </div>
            <div class="form-group">
                <label for="uploadDescription">説明</label>
                <textarea id="uploadDescription" rows="3" placeholder="メニューの説明を入力"></textarea>
            </div>
            <div class="form-group">
                <label for="uploadCategory">カテゴリ</label>
                <select id="uploadCategory">
                    <option value="warmup">ウォーミングアップ</option>
                    <option value="dribble">ドリブル</option>
                    <option value="shoot">シュート</option>
                    <option value="match">対人・試合</option>
                    <option value="game">ゲーム</option>
                    <option value="concentration">集中力強化</option>
                    <option value="switching">切り替え強化</option>
                    <option value="competition">勝ち負け</option>
                    <option value="vestibular">前庭覚刺激</option>
                    <option value="proprioceptive">固有覚刺激</option>
                    <option value="tactile">触覚刺激</option>
                    <option value="flexibility">柔軟性（稼働域）</option>
                    <option value="bodyimage">ボディイメージ</option>
                    <option value="balance">バランス</option>
                </select>
            </div>
            <div class="form-group">
                <label for="uploadDifficulty">難易度</label>
                <select id="uploadDifficulty">
                    <option value="☆">☆（初級）</option>
                    <option value="★☆">★☆（中級）</option>
                    <option value="★★">★★（上級）</option>
                </select>
            </div>
            <div class="form-group">
                <label for="uploadVideoUrl">動画URL（YouTube等）</label>
                <input type="url" id="uploadVideoUrl" placeholder="https://www.youtube.com/watch?v=...">
            </div>
            <div class="form-group">
                <label for="uploadPdfUrl">PDFファイルURL</label>
                <input type="url" id="uploadPdfUrl" placeholder="https://example.com/file.pdf">
            </div>
            <div style="display: flex; gap: 1rem; justify-content: flex-end; margin-top: 1.5rem;">
                <button type="button" class="btn-secondary" onclick="closeModal()">キャンセル</button>
                <button type="submit" class="btn-primary">保存</button>
            </div>
        </form>
    `;

    modal.classList.remove('hidden');
}

/**
 * 練習メニューアップロードを保存
 */
function submitPracticeUpload(event) {
    event.preventDefault();

    const title = document.getElementById('uploadTitle').value.trim();
    if (!title) {
        showToast('タイトルを入力してください。');
        return;
    }

    const menu = {
        id: 'uploaded_' + Date.now(),
        title: title,
        description: document.getElementById('uploadDescription').value.trim() || '',
        category: document.getElementById('uploadCategory').value,
        categories: [document.getElementById('uploadCategory').value],
        difficulty: document.getElementById('uploadDifficulty').value,
        videoUrl: document.getElementById('uploadVideoUrl').value.trim() || '',
        pdfUrl: document.getElementById('uploadPdfUrl').value.trim() || '',
        isUploaded: true,
        createdAt: new Date().toISOString()
    };

    const uploaded = JSON.parse(localStorage.getItem('uploadedPracticeMenus') || '[]');
    uploaded.push(menu);
    localStorage.setItem('uploadedPracticeMenus', JSON.stringify(uploaded));

    closeModal();
    displayPracticeMenus();
    showToast('練習メニューを追加しました！');
}

/**
 * YouTube URLからVideo IDを抽出
 */
function getYouTubeVideoId(url) {
    if (!url) return null;
    const patterns = [
        /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
        /youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/
    ];
    for (const pattern of patterns) {
        const match = url.match(pattern);
        if (match) return match[1];
    }
    return null;
}

/**
 * YouTube動画をモーダルで表示
 */
function showYouTubeEmbed(videoId, title) {
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modalBody');

    modalBody.innerHTML = `
        <h3 style="color: #2e7d32; margin-bottom: 1rem;">${title}</h3>
        <div style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; border-radius: 12px;">
            <iframe
                src="https://www.youtube.com/embed/${videoId}?autoplay=1"
                style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: none;"
                allow="autoplay; encrypted-media"
                allowfullscreen>
            </iframe>
        </div>
    `;

    modal.classList.remove('hidden');
}

/**
 * アップロードされた練習メニューを削除
 */
function deleteUploadedMenu(menuId) {
    if (!confirm('このメニューを削除しますか？')) return;

    const uploaded = JSON.parse(localStorage.getItem('uploadedPracticeMenus') || '[]');
    const filtered = uploaded.filter(m => m.id !== menuId);
    localStorage.setItem('uploadedPracticeMenus', JSON.stringify(filtered));

    displayPracticeMenus();
    showToast('メニューを削除しました。');
}

/**
 * 既存メニューに動画を追加/編集
 */
function editMenuVideo(menuId, menuTitle) {
    const menuVideos = JSON.parse(localStorage.getItem('practiceMenuVideos') || '{}');
    const currentUrl = menuVideos[menuId] || '';

    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modalBody');

    modalBody.innerHTML = `
        <h2 style="color: #2e7d32; margin-bottom: 1rem;">「${menuTitle}」に動画を設定</h2>
        <div class="form-group">
            <label for="editVideoUrl">動画URL（YouTube等）</label>
            <input type="url" id="editVideoUrl" value="${currentUrl}" placeholder="https://www.youtube.com/watch?v=...">
        </div>
        <div style="display: flex; gap: 1rem; justify-content: flex-end; margin-top: 1.5rem;">
            ${currentUrl ? `<button class="btn-danger" style="margin-right:auto;" onclick="removeMenuVideo(${menuId}); closeModal();">削除</button>` : ''}
            <button class="btn-secondary" onclick="closeModal()">キャンセル</button>
            <button class="btn-primary" onclick="saveMenuVideo(${menuId})">保存</button>
        </div>
    `;

    modal.classList.remove('hidden');
}

/**
 * 既存メニューの動画URLを保存
 */
function saveMenuVideo(menuId) {
    const url = document.getElementById('editVideoUrl').value.trim();
    const menuVideos = JSON.parse(localStorage.getItem('practiceMenuVideos') || '{}');

    if (url) {
        menuVideos[menuId] = url;
    } else {
        delete menuVideos[menuId];
    }

    localStorage.setItem('practiceMenuVideos', JSON.stringify(menuVideos));
    closeModal();
    displayPracticeMenus();
}

/**
 * 既存メニューの動画URLを削除
 */
function removeMenuVideo(menuId) {
    const menuVideos = JSON.parse(localStorage.getItem('practiceMenuVideos') || '{}');
    delete menuVideos[menuId];
    localStorage.setItem('practiceMenuVideos', JSON.stringify(menuVideos));
    displayPracticeMenus();
}

/**
 * アップロード済みメニューを編集
 */
function editUploadedMenu(menuId) {
    const uploaded = JSON.parse(localStorage.getItem('uploadedPracticeMenus') || '[]');
    const menu = uploaded.find(m => m.id === menuId);
    if (!menu) {
        showToast('メニューが見つかりません。');
        return;
    }

    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modalBody');

    modalBody.innerHTML = `
        <h2 style="color: #2e7d32; margin-bottom: 1rem;">メニューを編集</h2>
        <form onsubmit="saveUploadedMenuEdit('${menuId}', event)">
            <div class="form-group">
                <label for="editUpTitle">タイトル</label>
                <input type="text" id="editUpTitle" value="${menu.title.replace(/"/g, '&quot;')}" required>
            </div>
            <div class="form-group">
                <label for="editUpDescription">説明</label>
                <textarea id="editUpDescription" rows="3">${menu.description || ''}</textarea>
            </div>
            <div class="form-group">
                <label for="editUpCategory">カテゴリ</label>
                <select id="editUpCategory">
                    <option value="warmup" ${menu.category === 'warmup' ? 'selected' : ''}>ウォーミングアップ</option>
                    <option value="dribble" ${menu.category === 'dribble' ? 'selected' : ''}>ドリブル</option>
                    <option value="shoot" ${menu.category === 'shoot' ? 'selected' : ''}>シュート</option>
                    <option value="match" ${menu.category === 'match' ? 'selected' : ''}>対人・試合</option>
                    <option value="game" ${menu.category === 'game' ? 'selected' : ''}>ゲーム</option>
                    <option value="concentration" ${menu.category === 'concentration' ? 'selected' : ''}>集中力強化</option>
                    <option value="switching" ${menu.category === 'switching' ? 'selected' : ''}>切り替え強化</option>
                    <option value="competition" ${menu.category === 'competition' ? 'selected' : ''}>勝ち負け</option>
                    <option value="vestibular" ${menu.category === 'vestibular' ? 'selected' : ''}>前庭覚刺激</option>
                    <option value="proprioceptive" ${menu.category === 'proprioceptive' ? 'selected' : ''}>固有覚刺激</option>
                    <option value="tactile" ${menu.category === 'tactile' ? 'selected' : ''}>触覚刺激</option>
                    <option value="flexibility" ${menu.category === 'flexibility' ? 'selected' : ''}>柔軟性（稼働域）</option>
                    <option value="bodyimage" ${menu.category === 'bodyimage' ? 'selected' : ''}>ボディイメージ</option>
                    <option value="balance" ${menu.category === 'balance' ? 'selected' : ''}>バランス</option>
                </select>
            </div>
            <div class="form-group">
                <label for="editUpDifficulty">難易度</label>
                <select id="editUpDifficulty">
                    <option value="☆" ${menu.difficulty === '☆' ? 'selected' : ''}>☆（初級）</option>
                    <option value="★☆" ${menu.difficulty === '★☆' ? 'selected' : ''}>★☆（中級）</option>
                    <option value="★★" ${menu.difficulty === '★★' ? 'selected' : ''}>★★（上級）</option>
                </select>
            </div>
            <div class="form-group">
                <label for="editUpVideoUrl">動画URL（YouTube等）</label>
                <input type="url" id="editUpVideoUrl" value="${menu.videoUrl || ''}" placeholder="https://www.youtube.com/watch?v=...">
            </div>
            <div class="form-group">
                <label for="editUpPdfUrl">PDFファイルURL</label>
                <input type="url" id="editUpPdfUrl" value="${menu.pdfUrl || ''}" placeholder="https://example.com/file.pdf">
            </div>
            <div style="display: flex; gap: 1rem; justify-content: flex-end; margin-top: 1.5rem;">
                <button type="button" class="btn-secondary" onclick="closeModal()">キャンセル</button>
                <button type="submit" class="btn-primary">保存</button>
            </div>
        </form>
    `;

    modal.classList.remove('hidden');
}

/**
 * アップロード済みメニューの編集を保存
 */
function saveUploadedMenuEdit(menuId, event) {
    event.preventDefault();

    const title = document.getElementById('editUpTitle').value.trim();
    if (!title) {
        showToast('タイトルを入力してください。');
        return;
    }

    const uploaded = JSON.parse(localStorage.getItem('uploadedPracticeMenus') || '[]');
    const index = uploaded.findIndex(m => m.id === menuId);
    if (index === -1) {
        showToast('メニューが見つかりません。');
        return;
    }

    uploaded[index].title = title;
    uploaded[index].description = document.getElementById('editUpDescription').value.trim() || '';
    uploaded[index].category = document.getElementById('editUpCategory').value;
    uploaded[index].categories = [document.getElementById('editUpCategory').value];
    uploaded[index].difficulty = document.getElementById('editUpDifficulty').value;
    uploaded[index].videoUrl = document.getElementById('editUpVideoUrl').value.trim() || '';
    uploaded[index].pdfUrl = document.getElementById('editUpPdfUrl').value.trim() || '';

    localStorage.setItem('uploadedPracticeMenus', JSON.stringify(uploaded));
    closeModal();
    displayPracticeMenus();
    showToast('メニューを更新しました。');
}