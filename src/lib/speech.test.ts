import { describe, expect, it } from 'vitest'
import { computeTurnGapMs, speechText, splitSpeechChunks } from './speech'
import { toSpeechForm } from './furigana'

describe('toSpeechForm & speechText — Japanese TTS normalization', () => {
  it('fixes the numeric-drop bug and preserves numbers before counters', () => {
    expect(speechText('山田（やまだ）さんは毎朝（まいあさ）6時（じ）に起（お）きます。')).toBe(
      '山田さんは毎朝6時に起きます。',
    )
    expect(speechText('毎晩（まいばん）30分（ぷん）くらい勉強（べんきょう）しています。')).toBe(
      '毎晩30分くらい勉強しています。',
    )
    expect(speechText('家（いえ）には かわいい 犬（いぬ）が 1匹（ぴき）と 猫（ねこ）が 2匹（ひき） います。')).toBe(
      'いえにはかわいい犬が1匹と猫が2匹います。',
    )
    expect(speechText('誕生日（たんじょうび）は 8月（がつ） 15日（にち）です。')).toBe(
      '誕生日は8月15日です。',
    )
  })

  it('keeps comma-formatted yen amounts intact without duplicating the leading digits', () => {
    expect(speechText('5,240円（ごせんにひゃくよんじゅうえん）です。')).toBe('5,240円です。')
    expect(
      speechText('12,000円（いちまんにせんえん）ですが、今週（こんしゅう）は 2割引（にわりびき）で 9,600円（きゅうせんろっぴゃくえん）です。'),
    ).toBe('12,000円ですが、今週はにわりびきで9,600円です。')
  })

  it('uses irregular numeric counter readings cleanly when needed', () => {
    expect(speechText('私（わたし）は 20才（はたち）です。')).toBe('わたしははたちです。')
    expect(speechText('家族（かぞく）は 2人（ふたり）と 1人（ひとり）です。')).toBe('家族はふたりとひとりです。')
    expect(speechText('毎月（まいつき） 3日（みっか）に 払（はら）います。')).toBe('毎月みっかに払います。')
  })

  it('preserves regular Kanji for pitch accent while resolving ambiguous Kanji via furigana', () => {
    expect(toSpeechForm('明日（あした） 何（なに）を 買（か）いますか？')).toBe('あした なにを 買いますか？')
    expect(speechText('今日（きょう）の 授業（じゅぎょう）は 何時（なんじ）ですか？')).toBe(
      'きょうの授業はなんじですか？',
    )
  })

  it('strips wakachigaki spaces inside Japanese while keeping spaces between English words', () => {
    expect(speechText('私（わたし）は 図書館（としょかん）で 本（ほん）を 読（よ）みます。')).toBe(
      'わたしは図書館で本を読みます。',
    )
    expect(speechText('Apple Pay で 支払（しはら）います。')).toBe('Apple Payで支払います。')
  })

  it('cleans special parentheticals, percentages, loanwords, speaker tags, and stage notes', () => {
    expect(speechText('深夜（しんや）手当（てあて）で 25%（にじゅうごパーセント） 上（あ）がるよ。')).toBe(
      '深夜手当でにじゅうごパーセントあがるよ。',
    )
    expect(speechText('Tシャツ（ティーシャツ）を 買（か）いました。')).toBe('ティーシャツを買いました。')
    expect(speechText('くに（国）は アメリカです。あ（っ）、（お）茶（ちゃ）を どうぞ。')).toBe(
      'くにはアメリカです。あっ、お茶をどうぞ。',
    )
    expect(speechText('これは 何（なん）ですか。（cầm một cái ví）')).toBe('これはなんですか。')
    expect(speechText('【山田先生）】 「小学生の とき」')).toBe('山田先生。「小学生のとき」')
  })
})

describe('splitSpeechChunks — breathing pauses & quote safety', () => {
  it('does not split punctuation inside Japanese quotation marks 「...」', () => {
    const chunks = splitSpeechChunks('両親は「ありがとう！」と大変喜んでくれました。')
    expect(chunks).toEqual([{ text: '両親は「ありがとう！」と大変喜んでくれました。', pauseAfterMs: 0 }])
  })

  it('splits multi-sentence passages and hesitation ellipsis with graduated pause timings', () => {
    const chunks = splitSpeechChunks('明日（あした）はちょっと……。土曜日（どようび）は？日曜日（にちようび）は大丈夫（だいじょうぶ）です。')
    const normalized = splitSpeechChunks(
      speechText('明日（あした）は ちょっと……。土曜日（どようび）は？日曜日（にちようび）は 大丈夫（だいじょうぶ）です。'),
    )
    expect(chunks.length).toBeGreaterThanOrEqual(3)
    expect(normalized).toEqual([
      { text: 'あしたはちょっと、', pauseAfterMs: 480 },
      { text: '土曜日は？', pauseAfterMs: 300 },
      { text: '日曜日は大丈夫です。', pauseAfterMs: 0 },
    ])
  })
})

describe('computeTurnGapMs — dynamic conversational turn-taking pacing', () => {
  it('uses tight gap for quick aizuchi backchannel responses', () => {
    expect(computeTurnGapMs('明日（あした）テストがあるんだ。', 'そうなんだ！大変（たいへん）だね。')).toBe(180)
    expect(computeTurnGapMs('わかりましたか？', 'はい！')).toBe(180)
  })

  it('uses longer thinking gap after trailing ellipsis or before hesitation fillers', () => {
    expect(computeTurnGapMs('明日（あした）の 予定（よてい）は……', 'えっと、まだです。')).toBe(520)
    expect(computeTurnGapMs('今（いま）よろしいですか。', 'あのう、ちょっと今忙しくて。')).toBe(520)
  })

  it('uses shorter continuation gap for consecutive lines from same speaker', () => {
    expect(computeTurnGapMs('こんにちは。', '今日（きょう）はいい天気（てんき）ですね。', true)).toBe(200)
  })

  it('uses standard natural gap after questions vs regular statements', () => {
    expect(computeTurnGapMs('お名前（なまえ）は 何（なん）ですか？', 'ナムです。')).toBe(340)
    expect(computeTurnGapMs('ここが図書館（としょかん）です。', '広（ひろ）いですね。')).toBe(300)
  })
})
