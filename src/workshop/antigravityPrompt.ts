import type { Locale } from '../i18n/translations';

export const CAPSULE_TERMS: Record<Locale, string> = {
  'zh-CN': '胶囊角色可署名用于非商业宣传。商业推广及其他商用须事先取得原作者书面授权。',
  'zh-TW': '膠囊角色可署名用於非商業宣傳。商業推廣及其他商用須事先取得原作者書面授權。',
  'en': 'Capsule characters may be used for non-commercial promotion with credit. Commercial promotion and other commercial uses require the original creator’s prior written permission.',
  'ja': '原作者を明記すれば、カプセルのキャラクターを非営利の宣伝に使用できます。商業広告を含む商用利用には、事前に原作者の書面による許諾が必要です。',
  'ko': '원작자를 명시하면 캡슐 캐릭터를 비상업적 홍보에 사용할 수 있습니다. 상업 광고 등 영리 목적의 사용에는 원작자의 사전 서면 허가가 필요합니다.'
};

export const SLOT_COPY: Record<
  Locale,
  { label: string; title: string; dialogTitle: string; dialogBody: string; dialogOk: string }
> = {
  'zh-CN': {
    label: '申请入驻',
    title: '想把你的角色放进这个胶囊？点一下复制 Prompt',
    dialogTitle: '提示词复制成功',
    dialogBody: '打开 Antigravity，把这段提示词发给它。它会先向你要角色设定图。通过角色胶囊申请表提交完整人设、设定图和原作者授权声明，获维护者特批后再开 PR。',
    dialogOk: '好的',
  },
  'zh-TW': {
    label: '申請入駐',
    title: '想把你的角色放進這個膠囊？點一下複製 Prompt',
    dialogTitle: '提示詞複製成功',
    dialogBody: '打開 Antigravity，把這段提示詞發給它。它會先向你索取角色設定圖。透過角色膠囊申請表提交完整人設、設定圖及原作者授權聲明，獲維護者特批後再開 PR。',
    dialogOk: '好的',
  },
  en: {
    label: 'Apply to join',
    title: 'Want your character in this capsule? Click to copy the prompt',
    dialogTitle: 'Prompt copied',
    dialogBody: 'Open Antigravity and paste this prompt. It will ask you for a character design sheet first. Use the capsule application to submit a complete bio, design sheet and rights declaration from the original creator. Wait for maintainer approval before opening a PR.',
    dialogOk: 'Got it',
  },
  ja: {
    label: '掲載申請',
    title: 'このカプセルにキャラを載せたい？クリックでプロンプトをコピー',
    dialogTitle: 'プロンプトをコピーしました',
    dialogBody: 'Antigravity を開いて、このプロンプトを送ってください。先にキャラクター設定画を求めます。カプセル申請フォームに詳しいプロフィール、設定画、原作者の権利・許諾声明を添えてください。メンテナの承認後に PR を出してください。',
    dialogOk: 'OK',
  },
  ko: {
    label: '입점 신청',
    title: '이 캡슐에 캐릭터를 올리고 싶다면 클릭해서 프롬프트를 복사하세요',
    dialogTitle: '프롬프트를 복사했습니다',
    dialogBody: 'Antigravity를 열고 이 프롬프트를 붙여넣으세요. 먼저 캐릭터 설정 그림을 요청합니다. 캡슐 신청서에 상세 프로필, 설정화, 원작자의 권리 및 이용 허락 선언을 첨부하세요. 관리자의 승인 후 PR을 열어 주세요.',
    dialogOk: '확인',
  },
};

export const SPLIT_GUIDE: Record<Locale, string> = {
  'zh-CN': '已有透明分层时先检查对齐。任务编排与代码绑定可由任意 Agent 或 Orchestrator 调度，但母图重绘与图层拆件应使用 Nano Banana 3（优先运行 scripts/nb3-batch-split/batch_split.py 四轮原生透明拆件），不要擅自降级为其他生图模型或黑底 JPG 抠图硬拼。若当前环境未检测到可用的 Nano Banana 3 且未配置 GEMINI_API_KEY，请先暂停拆件并友好提醒用户（说明非 NB3 或抠图方案容易导致五官走样、错位和黑边），同时给出配置 GEMINI_API_KEY 后运行 uv sync 与 uv run scripts/nb3-batch-split/batch_split.py 的调用步骤，询问用户希望先配置 API Key 还是知晓风险后直接硬建，待确认后再继续。平面全身图用四轮拆件生成最多 21 个角色部件和 1 张背景。首轮补齐遮挡区，脸后沿用后颈发色的暗部。每次替换图层都检查 rear_hair.png，再看 compare.jpg 的左右眼和发根，补齐口型与闭眼后测试转头。',
  'zh-TW': '已有透明分層時先檢查對齊。任務編排與程式碼綁定可由任意 Agent 或 Orchestrator 調度，但母圖重繪與圖層拆件應使用 Nano Banana 3（優先執行 scripts/nb3-batch-split/batch_split.py 四輪原生透明拆件），不要擅自降級為其他生圖模型或黑底 JPG 摳圖硬拼。若當前環境未偵測到可用的 Nano Banana 3 且未設定 GEMINI_API_KEY，請先暫停拆件並友善提醒使用者（說明非 NB3 或摳圖方案容易導致五官走樣、錯位與黑邊），同時給出設定 GEMINI_API_KEY 後執行 uv sync 與 uv run scripts/nb3-batch-split/batch_split.py 的呼叫步驟，詢問使用者希望先設定 API Key 還是知曉風險後直接硬建，待確認後再繼續。平面全身圖用四輪拆件產生最多 21 個角色部件和 1 張背景。首輪補齊遮擋區，臉後沿用後頸髮色的暗部。每次替換圖層都檢查 rear_hair.png，再看 compare.jpg 的左右眼和髮根，補齊口型與閉眼後測試轉頭。',
  en: 'Check existing layers first. Any coding or orchestrator agent may coordinate the workflow, while master redraws and layer splitting should use Nano Banana 3 (prefer scripts/nb3-batch-split/batch_split.py for native 4-pass RGBA splitting); do not silently fall back to non-NB3 generators or opaque JPG keying. If Nano Banana 3 is unavailable and GEMINI_API_KEY is not set, pause splitting first, give a friendly warning (non-NB3 or keyed layers risk facial misalignment and dark fringes), show the exact GEMINI_API_KEY + uv sync + uv run scripts/nb3-batch-split/batch_split.py setup commands, and ask the user whether to configure GEMINI_API_KEY (recommended) or proceed anyway with a best-effort fallback. For flat art, use four passes for up to 21 parts and one background. Paint through occlusions from the first pass, matching the nape shadow behind the face. Check rear_hair.png after each replacement and compare.jpg for eyes and roots. Add mouth shapes and closed eyes, then test head turns.',
  ja: '既存のレイヤーを確認。タスクの進行管理やコード実装は任意の Agent や Orchestrator で構いませんが、原画の描き直しとパーツ分割には Nano Banana 3（scripts/nb3-batch-split/batch_split.py のネイティブ透過 4 パス分割を優先）を使用し、他モデルや不透明 JPG の切り抜きへ無断でフォールバックしないでください。Nano Banana 3 が利用できず GEMINI_API_KEY も未設定の場合は、まず分割を一時停止して丁寧に注意喚起し（非 NB3 や切り抜きでは顔の崩れ・ズレ・黒縁が起きやすい）、GEMINI_API_KEY 設定後に uv sync と uv run scripts/nb3-batch-split/batch_split.py を実行する手順を示したうえで、API Key を設定して続行するかリスク承知で強行するかをユーザーに確認してください。全身絵は4パスで最大21パーツと背景1枚に分割します。最初から隠れた部分を補い、顔の裏の髪は襟足の陰に合わせます。差し替えごとに rear_hair.png、次に compare.jpg で目と髪の根元を確認し、口形と閉じ目を追加して首振りを試します。',
  ko: '기존 레이어를 먼저 확인하세요. 작업 오케스트레이션과 코드 바인딩은 어떤 Agent나 Orchestrator가 맡아도 되지만, 마스터 리드로우와 레이어 분리는 Nano Banana 3(scripts/nb3-batch-split/batch_split.py 네이티브 RGBA 4패스 분리 권장)를 사용해야 하며 다른 생성 모델이나 불투명 JPG 누끼로 임의 대체하지 마세요. 현재 환경에 Nano Banana 3가 없고 GEMINI_API_KEY도 설정되지 않았다면 먼저 분리를 멈추고 친절하게 안내한 뒤(비 NB3나 누끼 방식은 얼굴 틀어짐과 검은 테두리 위험이 큼), GEMINI_API_KEY 설정 후 uv sync 및 uv run scripts/nb3-batch-split/batch_split.py 실행 방법을 제시하고 API Key를 설정할지 위험을 감수하고 그대로 진행할지 사용자에게 확인하세요. 전신 그림은 4단계로 최대 21개 부품과 배경 한 장으로 분리합니다. 첫 단계부터 가린 부분을 채우고 얼굴 뒤 머리색은 목덜미의 음영에 맞추세요. 교체할 때마다 rear_hair.png를 확인하고 compare.jpg에서 눈과 모근을 확인하세요. 입 모양과 감은 눈을 추가한 뒤 고개를 돌려 보세요.',
};

export const WORKSHOP_DIALOG: Record<
  Locale,
  { dialogTitle: string; dialogBody: string; dialogOk: string }
> = {
  'zh-CN': {
    dialogTitle: '提示词复制成功',
    dialogBody:
      '打开 Antigravity，把这段提示词发给它。它会先向你要角色设定图。做好后把视频或图片发到 B 站或 X，在评论区 @ 作者。创意工坊这个展位先到先得。',
    dialogOk: '好的',
  },
  'zh-TW': {
    dialogTitle: '提示詞複製成功',
    dialogBody:
      '打開 Antigravity，把這段提示詞發給它。它會先向你索取角色設定圖。做好後把影片或圖片發到 B 站或 X，在留言區 @ 作者。創意工坊這個展位先到先得。',
    dialogOk: '好的',
  },
  en: {
    dialogTitle: 'Prompt copied',
    dialogBody:
      'Open Antigravity and paste this prompt. It will ask you for a character design sheet first. Then post a video or image on Bilibili or X and @ the author in the comments. The workshop spot is first come, first served.',
    dialogOk: 'Got it',
  },
  ja: {
    dialogTitle: 'プロンプトをコピーしました',
    dialogBody:
      'Antigravity を開いて、このプロンプトを送ってください。先にキャラクター設定画を求めます。できたら動画か画像を Bilibili か X に投稿し、コメントで作者を @ してください。工房の枠は先着順です。',
    dialogOk: 'OK',
  },
  ko: {
    dialogTitle: '프롬프트를 복사했습니다',
    dialogBody:
      'Antigravity를 열고 이 프롬프트를 붙여넣으세요. 먼저 캐릭터 설정 그림을 요청합니다. 끝나면 영상이나 이미지를 빌리빌리 또는 X에 올리고 댓글에서 작성자를 @ 하세요. 공방 자리는 선착순입니다.',
    dialogOk: '확인',
  },
};

export const ANTIGRAVITY_PROMPT: Record<Locale, string> = {
  'zh-CN':
    '克隆 https://github.com/Misakago/langcore-live2d-studio ，阅读并严格按照仓库里的 nb3-live2d-studio skill（.agents/skills/nb3-live2d-studio/SKILL.md）把角色做出来。开始之前先向我索要角色设定图。',
  'zh-TW':
    '克隆 https://github.com/Misakago/langcore-live2d-studio ，閱讀並嚴格按照倉庫裡的 nb3-live2d-studio skill（.agents/skills/nb3-live2d-studio/SKILL.md）把角色做出來。開始之前先向我索取角色設定圖。',
  en:
    'Clone https://github.com/Misakago/langcore-live2d-studio and follow the nb3-live2d-studio skill at .agents/skills/nb3-live2d-studio/SKILL.md exactly. Before you start, ask me for a character design sheet.',
  ja:
    'https://github.com/Misakago/langcore-live2d-studio をクローンし、.agents/skills/nb3-live2d-studio/SKILL.md の nb3-live2d-studio skill に厳密に従ってキャラを作ってください。始める前に、キャラクター設定画を私に求めてください。',
  ko:
    'https://github.com/Misakago/langcore-live2d-studio 를 클론하고 .agents/skills/nb3-live2d-studio/SKILL.md 의 nb3-live2d-studio skill을 그대로 따라 캐릭터를 만드세요. 시작하기 전에 캐릭터 설정 그림을 요청하세요.',
};

export const WORKSHOP_URL = 'https://github.com/Misakago/langcore-live2d-studio/discussions';
export const APPLICATION_URL = 'https://github.com/Misakago/langcore-live2d-studio/issues/new?template=05-capsule-slot.yml';

export function getPrompt(locale: Locale, variant: 'capsule' | 'workshop'): string {
  return variant === 'workshop'
    ? [ANTIGRAVITY_PROMPT[locale], SPLIT_GUIDE[locale]].join('\n')
    : [ANTIGRAVITY_PROMPT[locale], SPLIT_GUIDE[locale], CAPSULE_TERMS[locale]].join('\n');
}
