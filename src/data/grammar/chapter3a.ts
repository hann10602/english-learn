import type { GrammarTopicGroup } from '../../types/grammar';
import { q } from './helpers';

export const chapter3GroupsA: GrammarTopicGroup[] = [
  {
    id: '3.1',
    chapterId: '3',
    code: '3.1',
    titleVi: 'Danh từ (Nouns) & Hòa hợp S–V',
    titleEn: 'Nouns & Subject–Verb Agreement',
    lessons: [
      {
        id: '3.1.1',
        groupId: '3.1',
        chapterId: '3',
        code: '3.1.1',
        titleVi: 'Thành lập số nhiều & Phát âm -s/-es',
        titleEn: 'Plural Nouns & -s/-es Pronunciation',
        keywords: ['danh từ số nhiều', 'phát âm s es', 'bất quy tắc', 'ves', 'ies'],
        blocks: [
          {
            type: 'ruleList',
            items: [
              {
                label: 'Quy tắc thêm `-s/-es`',
                text: 'Thêm `-es` sau `s, sh, ch, x, z` và phụ âm + `o` (*tomatoes, potatoes, heroes*; ngoại trừ *radios, pianos*). Đuôi `f/fe` ở một số từ (*calf, half, knife, leaf, life, loaf, self, chef, thief, wife, wolf, sheaf*) đổi thành `-ves`. Phụ âm + `y` → `-ies` (danh từ riêng chỉ thêm `s`: *Marys*).',
              },
              {
                label: 'Số nhiều bất quy tắc',
                text: 'Đổi nguyên âm (*man → men, woman → women, foot → feet, tooth → teeth, mouse → mice, goose → geese, louse → lice*); thêm `-en` (*child → children, ox → oxen*); giữ nguyên (*sheep, deer, fish, swine, craft, means, works, series, species, barracks*); danh từ mượn (*formula → formulae, focus → foci, bacterium → bacteria, criterion → criteria, phenomenon → phenomena, basis → bases, crisis → crises*).',
              },
              {
                label: 'Phát âm `-s/-es`',
                text: 'Đọc `/s/` sau âm vô thanh `k, p, t, f, /θ/`; đọc `/ɪz/` sau `s, x, ch, sh, z`; đọc `/z/` sau âm hữu thanh còn lại và nguyên âm.',
              },
            ],
          },
        ],
        exercises: [
          q('3.1.1-q1', 'We need three', 'to make the soup.', ['tomatoes'], 'tomato'),
          q('3.1.1-q2', 'There are two sharp', 'on the table.', ['knives'], 'knife'),
          q('3.1.1-q3', 'The', 'are playing happily in the park.', ['children'], 'child'),
          q('3.1.1-q4', 'She brushed her', 'before going to bed.', ['teeth'], 'tooth'),
          q('3.1.1-q5', 'Many', 'were grazing on the hill.', ['sheep'], 'sheep'),
          q('3.1.1-q6', 'Several', 'were caught in the kitchen.', ['mice'], 'mouse'),
          q('3.1.1-q7', 'Autumn', 'are falling from the trees.', ['leaves'], 'leaf'),
          q('3.1.1-q8', 'These', 'are very interesting natural events.', ['phenomena'], 'phenomenon'),
          q('3.1.1-q9', 'He bought two new', 'for the living room.', ['pianos'], 'piano'),
          q('3.1.1-q10', 'All the', 'in the city are closed today.', ['libraries'], 'library'),
        ],
      },
      {
        id: '3.1.2',
        groupId: '3.1',
        chapterId: '3',
        code: '3.1.2',
        titleVi: 'Sở hữu cách (Possessive Case)',
        titleEn: 'Possessive Case',
        keywords: ['sở hữu cách', 'possessive', "'s", 'of'],
        blocks: [
          {
            type: 'paragraph',
            text: 'Dùng `\'s` cho danh từ số ít và số nhiều không tận cùng bằng `s` (*the men\'s room*); chỉ thêm dấu `\'` cho danh từ số nhiều tận cùng bằng `s` (*the boys\' house*); dùng `of` cho sự vật, ý tưởng (*the roof of the garage*). Có thể dùng `\'s` cho tổ chức, nơi chốn và thời gian (*yesterday\'s newspaper, ten minutes\' walk*).',
          },
        ],
        exercises: [
          q('3.1.2-q1', 'This is my', 'car.', ["father's"], 'father'),
          q('3.1.2-q2', 'The', 'uniforms are blue.', ["students'"], 'students (số nhiều)'),
          q('3.1.2-q3', 'Where is the', 'room?', ["men's"], 'men'),
          q('3.1.2-q4', 'Have you read', 'newspaper?', ["yesterday's"], 'yesterday'),
          q('3.1.2-q5', 'It is a ten', 'walk from here.', ["minutes'"], 'minutes'),
          q('3.1.2-q6', 'The roof', 'the garage needs repairing.', ['of'], 'sự vật'),
          q('3.1.2-q7', 'The', 'toys are scattered everywhere.', ["children's"], 'children'),
          q('3.1.2-q8', 'That is', 'notebook.', ["Lan's"], 'Lan'),
          q('3.1.2-q9', 'The', 'meeting will start at 9 a.m.', ["teachers'"], 'teachers (số nhiều)'),
          q('3.1.2-q10', 'The title', 'the book is very catchy.', ['of'], 'sự vật'),
        ],
      },
      {
        id: '3.1.3',
        groupId: '3.1',
        chapterId: '3',
        code: '3.1.3',
        titleVi: 'Sự tương hợp Chủ ngữ – Động từ (Subject–Verb Agreement)',
        titleEn: 'Subject–Verb Agreement',
        keywords: ['tương hợp chủ ngữ động từ', 'subject verb agreement', 'a number of', 'the number of', 'neither nor'],
        blocks: [
          {
            type: 'ruleList',
            items: [
              {
                label: 'Chia số ít',
                text: 'Hai danh từ chỉ cùng một người/ý tưởng; `Each / Every / Either / Neither (+ of) + N`; `Each/Every + N(ít) and each/every + N(ít)`; tên sách/bài báo; mệnh đề hoặc danh động từ làm chủ ngữ; `The number of + N(nhiều)`.',
              },
              {
                label: 'Chia số nhiều',
                text: 'Hai danh từ chỉ hai người/vật khác nhau; `The + Adj` chỉ nhóm người (*The rich*); `People, police, poultry, cattle`; `Some, a few, both + N(nhiều)`; `A number of + N(nhiều)`.',
              },
              {
                label: 'Phụ thuộc danh từ gần nhất hoặc danh từ gốc',
                text: '`Either... or / Neither... nor / Not only... but also` chia theo **N2**; `N1 + giới từ + N2` chia theo **N1**; `All, Some, None, Plenty, Half, Most, The rest, A lot/Lots + of + N` và `No + N` chia theo danh từ `N`.',
              },
            ],
          },
        ],
        exercises: [
          q('3.1.3-q1', 'The number of students in this class', 'forty.', ['is'], 'be (hiện tại)'),
          q('3.1.3-q2', 'A number of students', 'absent today.', ['are'], 'be (hiện tại)'),
          q('3.1.3-q3', 'Neither John nor his friends', 'to the party.', ['are going', 'go'], 'be going / go'),
          q('3.1.3-q4', 'The teacher, along with her students,', 'visiting the museum.', ['is'], 'be'),
          q('3.1.3-q5', 'Each of the boys', 'a new bicycle.', ['has'], 'have'),
          q('3.1.3-q6', 'Swimming', 'good for your health.', ['is'], 'be'),
          q('3.1.3-q7', 'The police', 'looking for the thief.', ['are'], 'be'),
          q('3.1.3-q8', 'The rich', 'not always happy.', ['are'], 'be'),
          q('3.1.3-q9', 'Most of the water', 'polluted.', ['is'], 'be'),
          q('3.1.3-q10', 'Either you or she', 'to attend the meeting.', ['has'], 'have'),
        ],
      },
    ],
  },
  {
    id: '3.2',
    chapterId: '3',
    code: '3.2',
    titleVi: 'Đại từ (Pronouns)',
    titleEn: 'Pronouns',
    lessons: [
      {
        id: '3.2.1',
        groupId: '3.2',
        chapterId: '3',
        code: '3.2.1',
        titleVi: 'Đại từ nhân xưng (It giả) & Đại từ sở hữu',
        titleEn: 'Personal & Possessive Pronouns',
        keywords: ['đại từ nhân xưng', 'đại từ sở hữu', 'it giả', 'mine', 'yours'],
        blocks: [
          {
            type: 'ruleList',
            items: [
              {
                label: 'Đại từ nhân xưng',
                text: 'Chủ ngữ (`I, we, you, he, she, it, they`) vs tân ngữ (`me, us, you, him, her, it, them`). **`It`** dùng làm chủ ngữ giả (thời tiết, thời gian, khoảng cách) và tân ngữ giả (*"I found it difficult to explain..."*).',
              },
              {
                label: 'Đại từ sở hữu',
                formula: 'mine, ours, yours, his, hers, its, theirs',
                text: 'Đứng độc lập không có danh từ theo sau; có thể dùng sở hữu kép với `of` (*"a friend of mine"*).',
              },
            ],
          },
        ],
        exercises: [
          q('3.2.1-q1', 'I found', 'difficult to solve this problem.', ['it'], 'tân ngữ giả'),
          q('3.2.1-q2', 'He is a good friend of', '.', ['mine'], 'I → đại từ sở hữu'),
          q('3.2.1-q3', 'This is my book, and that one is', '.', ['yours'], 'you → đại từ sở hữu'),
          q('3.2.1-q4', 'My bike is broken. Can I borrow', '?', ['hers', 'his', 'yours'], 'của cô ấy/anh ấy/bạn'),
          q('3.2.1-q5', 'Please give', 'the pen on the desk.', ['me', 'him', 'her', 'us', 'them'], 'tân ngữ'),
          q('3.2.1-q6', '', 'is about 5 km from my house to school.', ['It'], 'khoảng cách'),
          q('3.2.1-q7', 'Our house is small, but', 'is huge.', ['theirs'], 'they → đại từ sở hữu'),
          q('3.2.1-q8', 'She invited', 'to her birthday party.', ['us', 'me', 'them', 'him'], 'tân ngữ'),
          q('3.2.1-q9', 'Whose bag is this? — It is', '.', ['hers'], 'she → đại từ sở hữu'),
          q('3.2.1-q10', '', 'was raining heavily when we left.', ['It'], 'thời tiết'),
        ],
      },
      {
        id: '3.2.2',
        groupId: '3.2',
        chapterId: '3',
        code: '3.2.2',
        titleVi: 'Đại từ phản thân & Đại từ chỉ định',
        titleEn: 'Reflexive & Demonstrative Pronouns',
        keywords: ['đại từ phản thân', 'myself', 'himself', 'by myself', 'this', 'those'],
        blocks: [
          {
            type: 'ruleList',
            items: [
              {
                label: 'Đại từ phản thân',
                formula: 'myself, yourself, himself, herself, itself, ourselves, yourselves, themselves',
                text: 'Dùng khi chủ ngữ và tân ngữ là một người, hoặc để nhấn mạnh; cụm `by + đại từ phản thân = alone` (*một mình*).',
              },
              {
                label: 'Đại từ chỉ định',
                text: '`this/these` (gần, hoặc điều sắp nói), `that/those` (xa, hoặc thay thế danh từ đã nói), `such`, `the same`.',
              },
            ],
          },
        ],
        exercises: [
          q('3.2.2-q1', 'She looked at', 'in the mirror.', ['herself'], 'she'),
          q('3.2.2-q2', 'He lives by', 'in a small apartment.', ['himself'], 'một mình'),
          q('3.2.2-q3', 'We enjoyed', 'at the concert last night.', ['ourselves'], 'we'),
          q('3.2.2-q4', 'Be careful! You might hurt', '.', ['yourself'], 'you (số ít)'),
          q('3.2.2-q5', 'The climate of Dalat is cooler than', 'of Hanoi.', ['that'], 'thay thế climate'),
          q('3.2.2-q6', 'The streets in Hanoi are narrower than', 'in Ho Chi Minh City.', ['those'], 'thay thế streets'),
          q('3.2.2-q7', 'They repaired the roof', '.', ['themselves'], 'they'),
          q('3.2.2-q8', 'The cat is washing', '.', ['itself'], 'it'),
          q('3.2.2-q9', 'I taught', 'how to play the guitar.', ['myself'], 'I'),
          q('3.2.2-q10', 'Help', 'to the fruit on the table, everyone!', ['yourselves'], 'you (số nhiều)'),
        ],
      },
      {
        id: '3.2.3',
        groupId: '3.2',
        chapterId: '3',
        code: '3.2.3',
        titleVi: 'Đại từ bất định (some-/any-, both/either/neither, all/none)',
        titleEn: 'Indefinite Pronouns',
        keywords: ['đại từ bất định', 'some', 'any', 'both', 'either', 'neither', 'none', 'everyone'],
        blocks: [
          {
            type: 'paragraph',
            text: 'Nhóm `some-` (khẳng định, lời mời/yêu cầu, câu hỏi mong *Yes*); nhóm `any-` (phủ định, nghi vấn, mệnh đề `If`); `both / either / neither` dùng cho **2** đối tượng, còn `all / any / none` dùng cho **hơn 2** đối tượng. `Everyone / everybody / everything` luôn đi với động từ số ít.',
          },
        ],
        exercises: [
          q('3.2.3-q1', 'Everyone', 'ready for the trip.', ['is'], 'be'),
          q('3.2.3-q2', 'I have two pens, and', 'of them are blue.', ['both'], 'cả hai'),
          q('3.2.3-q3', 'Would you like', 'coffee?', ['some'], 'lời mời'),
          q('3.2.3-q4', 'She doesn\'t have', 'friends in this city.', ['any'], 'phủ định'),
          q('3.2.3-q5', 'I tried two shirts, but', 'of them fit me.', ['neither'], 'không cái nào trong 2'),
          q('3.2.3-q6', 'Everything', 'very clean.', ['looks', 'is'], 'look / be'),
          q('3.2.3-q7', 'All three answers are wrong;', 'of them is correct.', ['none'], 'không cái nào (>2)'),
          q('3.2.3-q8', 'If', 'calls, please tell them I am out.', ['anyone', 'anybody'], 'mệnh đề If'),
          q('3.2.3-q9', 'There is', 'at the door; go and open it.', ['someone', 'somebody'], 'ai đó'),
          q('3.2.3-q10', 'You can take', 'of the two seats.', ['either'], '1 trong 2'),
        ],
      },
    ],
  },
  {
    id: '3.3',
    chapterId: '3',
    code: '3.3',
    titleVi: 'Tính từ (Adjectives) & So sánh',
    titleEn: 'Adjectives & Comparisons',
    lessons: [
      {
        id: '3.3.1',
        groupId: '3.3',
        chapterId: '3',
        code: '3.3.1',
        titleVi: 'Phân từ làm tính từ (-ing/-ed), Vị trí & Trật tự tính từ',
        titleEn: 'Participle Adjectives, Position & Order',
        keywords: ['tính từ', 'ing ed', 'trật tự tính từ', 'something adj'],
        blocks: [
          {
            type: 'ruleList',
            items: [
              {
                label: 'Phân từ làm tính từ',
                text: 'Đuôi `-ing` chỉ bản chất sự vật/công việc (*"politics is interesting"*); đuôi `-ed` chỉ cảm xúc/trạng thái con người (*"Julia is interested"*).',
              },
              {
                label: 'Vị trí đặc biệt',
                text: 'Đứng trước danh từ hoặc sau động từ liên kết (`be, get, look, become, seem, feel, taste, sound`), nhưng đứng **sau** đại từ bất định (`something, someone, anything, everything...`).',
              },
              {
                label: 'Trật tự tính từ miêu tả',
                text: '**Số → Chất lượng → Kích thước → Tuổi tác → Màu sắc → Xuất xứ/Quốc gia → Chất liệu → Danh từ** (*"a small black plastic bag"*).',
              },
            ],
          },
        ],
        exercises: [
          q('3.3.1-q1', 'Julia is very', 'in politics.', ['interested'], 'interest'),
          q('3.3.1-q2', 'This book is really', '.', ['interesting'], 'interest'),
          q('3.3.1-q3', 'We were', 'by the long journey.', ['tired', 'exhausted'], 'tire'),
          q('3.3.1-q4', 'The movie was so', 'that we left early.', ['boring'], 'bore'),
          q('3.3.1-q5', 'Is there', 'new in today\'s newspaper?', ['anything'], 'đại từ bất định'),
          q('3.3.1-q6', 'She carried a small', 'bag. (black / plastic)', ['black plastic'], 'màu sắc + chất liệu'),
          q('3.3.1-q7', 'The news was very', '.', ['surprising', 'exciting'], 'surprise'),
          q('3.3.1-q8', 'He felt', 'when he heard the result.', ['disappointed', 'excited'], 'disappoint'),
          q('3.3.1-q9', 'I want to buy something', 'for my mother.', ['special', 'nice'], 'tính từ sau something'),
          q('3.3.1-q10', 'She bought a', 'car. (new / Japanese)', ['new Japanese'], 'tuổi tác + xuất xứ'),
        ],
      },
      {
        id: '3.3.2',
        groupId: '3.3',
        chapterId: '3',
        code: '3.3.2',
        titleVi: 'So sánh bằng, So sánh hơn & So sánh nhất',
        titleEn: 'Positive, Comparative & Superlative',
        keywords: ['so sánh bằng', 'so sánh hơn', 'so sánh nhất', 'as as', 'more', 'the most'],
        blocks: [
          {
            type: 'ruleList',
            items: [
              {
                label: 'So sánh bằng',
                formula: 'S + V + as + adj/adv + as + ... | the same + (noun) + as',
                text: 'Câu phủ định có thể thay `as` đầu bằng `so`. Cặp tương ứng: *heavy/light–weight, wide/narrow–width, deep/shallow–depth, long/short–length, big/small–size, old–age*.',
              },
              {
                label: 'So sánh hơn',
                text: 'Thêm `-er` cho từ ngắn; `more + adj/adv` cho từ dài (≥ 3 âm tiết hoặc tận cùng `-ed, -ful, -ing, -ish, -ous`).',
              },
              {
                label: 'So sánh nhất',
                formula: 'the + short adj/adv-est | the most / least + long adj/adv',
                text: 'Đi với `in + danh từ số ít` hoặc `of + danh từ số nhiều`.',
              },
            ],
          },
        ],
        exercises: [
          q('3.3.2-q1', 'Lan is as', 'as her sister.', ['tall'], 'tall'),
          q('3.3.2-q2', 'This exercise is', 'than the previous one.', ['easier'], 'easy'),
          q('3.3.2-q3', 'She is', 'girl in our class.', ['the most intelligent'], 'intelligent'),
          q('3.3.2-q4', 'Your bag is the same', 'mine.', ['as'], 'so sánh bằng'),
          q('3.3.2-q5', 'He runs', 'than his brother.', ['faster'], 'fast'),
          q('3.3.2-q6', 'This is', 'building in the city.', ['the tallest', 'the highest'], 'tall'),
          q('3.3.2-q7', 'Gold is', 'expensive than silver.', ['more'], 'so sánh hơn'),
          q('3.3.2-q8', 'My room is not', 'big as yours.', ['so', 'as'], 'phủ định'),
          q('3.3.2-q9', 'She is the youngest', 'the three sisters.', ['of'], 'of + số nhiều'),
          q('3.3.2-q10', 'This test is', 'difficult than I expected.', ['more'], 'so sánh hơn'),
        ],
      },
      {
        id: '3.3.3',
        groupId: '3.3',
        chapterId: '3',
        code: '3.3.3',
        titleVi: 'So sánh kép & Ngoại lệ bất quy tắc',
        titleEn: 'Double Comparatives & Irregular Forms',
        keywords: ['so sánh kép', 'the more the more', 'more and more', 'better', 'worse'],
        blocks: [
          {
            type: 'ruleList',
            items: [
              {
                label: 'Đồng tiến (*càng... càng*)',
                formula: 'The + comparative + S + V, the + comparative + S + V',
                text: '*"The hotter it is, the more miserable I feel"*',
              },
              {
                label: 'Lũy tiến (*càng ngày càng*)',
                formula: 'adj/adv-er and adj/adv-er | more and more + adj/adv',
                text: 'Áp dụng tương ứng cho từ ngắn và từ dài.',
              },
            ],
          },
          {
            type: 'callout',
            variant: 'exception',
            title: 'Ngoại lệ bất quy tắc',
            items: [
              '`good/well → better → best`; `bad/badly → worse → worst`; `many/much → more → most`; `little → less → least`; `far → farther/further → farthest/furthest`; `near → nearer → nearest` (khoảng cách) / `next` (thứ tự); `late → later → latest` (thời gian) / `last` (thứ tự); `old → older/elder → oldest/eldest`.',
            ],
          },
        ],
        exercises: [
          q('3.3.3-q1', 'The hotter it is, the', 'miserable I feel.', ['more'], 'so sánh kép'),
          q('3.3.3-q2', 'The', 'you study, the better your grades will be.', ['harder'], 'hard'),
          q('3.3.3-q3', 'Life is becoming', 'expensive.', ['more and more'], 'càng ngày càng'),
          q('3.3.3-q4', 'It is getting', 'and colder.', ['colder'], 'cold'),
          q('3.3.3-q5', 'Her English is much', 'than mine.', ['better'], 'good'),
          q('3.3.3-q6', 'Today\'s weather is', 'than yesterday\'s.', ['worse'], 'bad'),
          q('3.3.3-q7', 'He has', 'money than his brother.', ['less'], 'little'),
          q('3.3.3-q8', 'Which is the', 'planet from the Sun?', ['farthest', 'furthest'], 'far'),
          q('3.3.3-q9', 'My', 'brother works in Hanoi.', ['elder', 'older'], 'old'),
          q('3.3.3-q10', 'The more we read, the', 'we know.', ['more'], 'many/much'),
        ],
      },
    ],
  },
];
