import type { GrammarChapter } from '../../types/grammar';
import { q } from './helpers';

export const chapter6: GrammarChapter = {
  id: '6',
  order: 6,
  titleVi: 'Cấu Tạo Từ, Thành Ngữ & Từ Viết Tắt',
  descriptionVi:
    'Phần cuối của tài liệu trang bị kỹ năng làm bài tập từ loại (Word Forms) thông qua quy tắc ghép phụ tố và nhận diện vị trí từ trong câu, đồng thời cung cấp kho thành ngữ cấu trúc V + N + Prep và từ viết tắt (Acronyms).',
  groups: [
    {
      id: '6.1',
      chapterId: '6',
      code: '6.1',
      titleVi: 'Cấu tạo từ & Mẹo nhận biết từ loại',
      titleEn: 'Word Formations & Word Forms',
      lessons: [
        {
          id: '6.1.1',
          groupId: '6.1',
          chapterId: '6',
          code: '6.1.1',
          titleVi: 'Cấu tạo từ (Word Formations — tiền tố & hậu tố)',
          titleEn: 'Word Formations',
          keywords: ['cấu tạo từ', 'word formations', 'tiền tố', 'hậu tố'],
          blocks: [
            {
              type: 'ruleList',
              items: [
                {
                  label: 'Tạo Danh từ',
                  text: 'Thêm hậu tố vào động từ (`-tion/-ation, -ment, -er, -or, -ant, -ing, -age`); vào danh từ (`-ship, -ism`); vào tính từ (`-ity, -ism, -ness`); hoặc tiền tố (`super-, under-, sur-, sub-`).',
                },
                {
                  label: 'Tạo Tính từ',
                  text: 'Thêm hậu tố vào danh từ (`-ful, -less, -ly, -like, -y, -ish, -al, -ous`); vào động từ (`-ive, -able`); tiền tố phủ định (`un-, in-, im-` trước *m/p*, `ir-` trước *r*, `il-` trước *l*); tiền tố mức độ (`super-, under-, over-, sub-`); ghép `N + V3` (*man-made*) và `well/ill + V3` (*well-known, ill-prepared*).',
                },
                {
                  label: 'Tạo Động từ',
                  text: 'Tiền tố `out-`, `en-` (*enrich, endanger*), `over-, under-, super-`, hoặc hậu tố `-ize/-ise` (*socialize, symbolize*).',
                },
                {
                  label: 'Tạo Trạng từ',
                  text: 'Thêm `-ly` sau tính từ (ngoại lệ: `good → well, fast → fast, ill → ill, late → late/lately`).',
                },
              ],
            },
          ],
          exercises: [
            q('6.1.1-q1', 'Reading books helps', 'our vocabulary.', ['enrich'], 'rich → động từ'),
            q('6.1.1-q2', 'Smoking is', 'to your health.', ['harmful'], 'harm → tính từ'),
            q('6.1.1-q3', 'It is', 'to drive without a license.', ['illegal'], 'legal → phủ định'),
            q('6.1.1-q4', 'She was praised for her', '.', ['kindness'], 'kind → danh từ'),
            q('6.1.1-q5', 'It is', 'for me to finish this in 5 minutes.', ['impossible'], 'possible → phủ định'),
            q('6.1.1-q6', 'The company made an important', 'today.', ['announcement'], 'announce → danh từ'),
            q('6.1.1-q7', 'This chair is very', 'to sit on.', ['comfortable'], 'comfort → tính từ'),
            q('6.1.1-q8', 'He plays the violin very', '.', ['well'], 'good → trạng từ'),
            q('6.1.1-q9', 'She is an', 'person; she always tells the truth.', ['honest'], 'honest'),
            q('6.1.1-q10', 'We need to', 'our production process.', ['modernize', 'modernise'], 'modern → động từ'),
          ],
        },
        {
          id: '6.1.2',
          groupId: '6.1',
          chapterId: '6',
          code: '6.1.2',
          titleVi: 'Mẹo nhận biết vị trí từ loại (Word Forms)',
          titleEn: 'Identifying Word Forms by Position',
          keywords: ['word forms', 'vị trí từ loại', 'danh từ', 'tính từ', 'trạng từ'],
          blocks: [
            {
              type: 'ruleList',
              items: [
                {
                  label: 'Danh từ',
                  text: 'Chủ ngữ; sau tính từ/tính từ sở hữu; sau `enough`; sau mạo từ (`a, an, the`) hoặc từ chỉ định; sau giới từ; sau lượng từ (`few, little, many, most...`).',
                },
                {
                  label: 'Tính từ',
                  text: 'Trước danh từ (`adj + N`); sau hệ từ (`be, seem, appear, feel, taste, look, keep`) và sau `keep/make + O`; sau `too`; trước `enough`; trong `so... that` và so sánh.',
                },
                {
                  label: 'Trạng từ',
                  text: 'Giữa trợ động từ và động từ thường; trước tính từ (`adv + adj`); trong `V(thường) + so + adv + that`; cuối câu (`S + V + (O) + adv`); hoặc đầu/giữa câu ngăn bởi dấu phẩy.',
                },
                {
                  label: 'Động từ',
                  text: 'Đứng sau chủ ngữ (chú ý chia đúng thì theo ngữ cảnh).',
                },
              ],
            },
          ],
          exercises: [
            q('6.1.2-q1', 'Their', 'lasted for more than twenty years.', ['friendship'], 'friend → danh từ'),
            q('6.1.2-q2', 'She looked', 'at the news.', ['happy', 'surprised'], 'happy'),
            q('6.1.2-q3', 'He answered the question', '.', ['correctly'], 'correct → trạng từ'),
            q('6.1.2-q4', 'We had a very', 'evening together.', ['enjoyable'], 'enjoy → tính từ'),
            q('6.1.2-q5', 'The', 'of the Internet changed the world.', ['invention'], 'invent → danh từ'),
            q('6.1.2-q6', 'She is', 'intelligent.', ['extremely'], 'extreme → trạng từ'),
            q('6.1.2-q7', 'Thank you for your', '.', ['generosity'], 'generous → danh từ'),
            q('6.1.2-q8', 'This exercise is', 'easy for him.', ['surprisingly'], 'surprising → trạng từ'),
            q('6.1.2-q9', 'Regular exercise will', 'your health.', ['improve'], 'improve → động từ'),
            q('6.1.2-q10', 'There is a great', 'between the two cities.', ['difference'], 'different → danh từ'),
          ],
        },
      ],
    },
    {
      id: '6.2',
      chapterId: '6',
      code: '6.2',
      titleVi: 'Thành ngữ & Từ viết tắt',
      titleEn: 'Idioms & Acronyms',
      lessons: [
        {
          id: '6.2.1',
          groupId: '6.2',
          chapterId: '6',
          code: '6.2.1',
          titleVi: 'Thành ngữ thông dụng (Verb + Noun + Preposition)',
          titleEn: 'Common Idioms (V + N + Prep)',
          keywords: ['thành ngữ', 'idioms', 'catch sight of', 'pay attention to', 'take advantage of'],
          blocks: [
            {
              type: 'ruleList',
              items: [
                {
                  label: 'Nhóm chú ý / nhận thức',
                  text: '`catch sight of` (*bắt gặp*), `lose sight of` (*mất hút*), `lose track of` (*mất dấu*), `take account of` (*lưu tâm*), `take notice of / take note of` (*lưu ý, ghi chép*), `pay attention to` (*chú ý tới*), `have a look at` (*nhìn ngắm*), `take interest in` (*quan tâm, thích thú*).',
                },
                {
                  label: 'Nhóm hành động / thay đổi',
                  text: '`give way to` (*nhượng bộ*), `give place to` (*nhường chỗ*), `make room for` (*dọn chỗ cho*), `make use of` (*sử dụng*), `take advantage of` (*tận dụng*), `put a stop to / put an end to` (*chấm dứt*), `set fire to` (*đốt cháy*), `keep pace with / keep up with` (*bắt kịp*), `make a contribution to` (*góp phần*), `make a decision on / make up one\'s mind` (*quyết định*).',
                },
                {
                  label: 'Nhóm tình cảm / giao tiếp',
                  text: '`make fun of` (*chế nhạo*), `make a fuss over/about` (*làm om sòm*), `make allowance for` (*chiếu cố*), `make complaint about` (*phàn nàn*), `take care of` (*chăm sóc*), `take leave of` (*từ biệt*), `lose touch with` (*mất liên lạc*), `keep correspondence with` (*liên lạc thư từ*), `show affection for` (*có cảm tình*), `feel pity for / take (have) pity on` (*thương xót*), `feel regret for` (*hối tiếc*), `feel sympathy for` (*thông cảm*), `feel shame at` (*xấu hổ*), `have faith in` (*tin tưởng*), `get victory over` (*chiến thắng*), `play an influence over` (*có ảnh hưởng*).',
                },
              ],
            },
          ],
          exercises: [
            q('6.2.1-q1', 'Please pay attention', 'what the teacher is saying.', ['to'], 'giới từ'),
            q('6.2.1-q2', 'We should take advantage', 'this opportunity.', ['of'], 'giới từ'),
            q('6.2.1-q3', 'She takes good care', 'her younger brother.', ['of'], 'giới từ'),
            q('6.2.1-q4', "Don't make fun", 'other people.', ['of'], 'giới từ'),
            q('6.2.1-q5', 'We need to make room', 'the new sofa.', ['for'], 'giới từ'),
            q('6.2.1-q6', 'I lost touch', 'my primary school friends.', ['with'], 'giới từ'),
            q('6.2.1-q7', 'He caught sight', 'his friend in the crowd.', ['of'], 'giới từ'),
            q('6.2.1-q8', 'It is hard to keep pace', 'rapid technological changes.', ['with'], 'giới từ'),
            q('6.2.1-q9', 'We must put an end', 'this bad habit.', ['to'], 'giới từ'),
            q('6.2.1-q10', 'I have great faith', 'your ability.', ['in'], 'giới từ'),
          ],
        },
        {
          id: '6.2.2',
          groupId: '6.2',
          chapterId: '6',
          code: '6.2.2',
          titleVi: 'Từ viết tắt (Acronyms)',
          titleEn: 'Common Acronyms',
          keywords: ['từ viết tắt', 'acronyms', 'LASER', 'UNICEF', 'WHO', 'RADAR', 'VIP'],
          blocks: [
            {
              type: 'callout',
              variant: 'note',
              title: 'Từ viết tắt thông dụng (Acronyms)',
              items: [
                '**Acronyms** (từ viết tắt ghép từ chữ cái đầu của cụm từ) thường gặp trong tài liệu: `LASER`, `AIDS`, `UNICEF`, `NATO`, `WHO`, `VAT`, `VIP`, `BBC`, `FIFA`, `IMF` và `RADAR`.',
              ],
            },
          ],
          exercises: [
            q('6.2.2-q1', 'The', 'is the World Health Organization.', ['WHO'], 'World Health Organization'),
            q('6.2.2-q2', 'The', 'organizes the Football World Cup.', ['FIFA'], 'Liên đoàn bóng đá thế giới'),
            q('6.2.2-q3', 'A', 'is a Very Important Person.', ['VIP'], 'Very Important Person'),
            q('6.2.2-q4', 'In Vietnam, the standard Value-Added Tax is called', '.', ['VAT'], 'Value-Added Tax'),
            q('6.2.2-q5', '', 'works to protect children\'s rights worldwide.', ['UNICEF'], 'Quỹ Nhi đồng LHQ'),
            q('6.2.2-q6', 'Ships and planes use', 'to detect objects at a distance.', ['RADAR', 'radar'], 'Radio Detection and Ranging'),
            q('6.2.2-q7', 'The', 'is the British Broadcasting Corporation.', ['BBC'], 'British Broadcasting Corporation'),
            q('6.2.2-q8', 'Doctors sometimes use a', 'beam in eye surgery.', ['LASER', 'laser'], 'Light Amplification...'),
            q('6.2.2-q9', 'The', 'is the International Monetary Fund.', ['IMF'], 'International Monetary Fund'),
            q('6.2.2-q10', '', 'stands for North Atlantic Treaty Organization.', ['NATO'], 'North Atlantic Treaty Organization'),
          ],
        },
      ],
    },
  ],
};
