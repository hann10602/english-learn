import type { GrammarChapter } from '../../types/grammar';
import { q } from './helpers';

export const chapter1: GrammarChapter = {
  id: '1',
  order: 1,
  titleVi: 'Hệ thống 13 Thì & Sự Phối Hợp Thì',
  descriptionVi:
    'Việc nắm vững hệ thống thì và quy tắc phối hợp giữa các mệnh đề là nền tảng để chia động từ chính xác trong cả câu đơn lẫn câu phức. Tài liệu gốc phân chia hệ thống thì thành 13 mục (bao gồm cả Tương lai gần), kèm theo các nguyên tắc ràng buộc chặt chẽ với động từ tri giác và mệnh đề thời gian.',
  groups: [
    {
      id: '1.1',
      chapterId: '1',
      code: '1.1',
      titleVi: '13 Thì trong Tiếng Anh',
      titleEn: '13 English Tenses',
      lessons: [
        {
          id: '1.1.1',
          groupId: '1.1',
          chapterId: '1',
          code: '1.1.1',
          titleVi: 'Hiện tại đơn',
          titleEn: 'Present Simple',
          keywords: ['hiện tại đơn', 'present simple', 'chân lý', 'thói quen', 'always', 'usually', 'every day'],
          blocks: [
            {
              type: 'ruleList',
              items: [
                {
                  label: 'Công thức khẳng định',
                  formula: 'I/We/You/They + V(bare-inf) | He/She/It + V-s/es',
                  text: 'Thêm `-es` sau động từ tận cùng bằng `o, s, x, ch, sh`. Phủ định/nghi vấn dùng trợ động từ `do/does`.',
                },
                {
                  label: 'Cách dùng cốt lõi',
                  text: 'Diễn tả chân lý, sự thật hiển nhiên; thói quen hiện tại; lịch trình hoặc thời gian biểu tương lai.',
                },
                {
                  label: 'Dấu hiệu nhận biết',
                  text: '`often`, `usually`, `frequently`, `always`, `constantly`, `sometimes`, `occasionally`, `seldom`, `rarely`, `every day/week/month...`.',
                },
              ],
            },
          ],
          exercises: [
            q('1.1.1-q1', 'The sun', 'in the East.', ['rises'], 'rise'),
            q('1.1.1-q2', 'She', 'to school by bus every morning.', ['goes'], 'go'),
            q('1.1.1-q3', 'They usually', 'breakfast at 6:30 a.m.', ['have'], 'have'),
            q('1.1.1-q4', 'My father', 'coffee in the evening.', ["doesn't drink", 'does not drink'], 'not drink'),
            q('1.1.1-q5', 'Water', 'at 100 degrees Celsius.', ['boils'], 'boil'),
            q('1.1.1-q6', 'The train', 'at 8:00 tomorrow morning.', ['leaves'], 'leave'),
            q('1.1.1-q7', 'He often', 'his car on Sundays.', ['washes'], 'wash'),
            q('1.1.1-q8', 'We', 'in a small town near Hanoi.', ['live'], 'live'),
            q('1.1.1-q9', 'Lan', 'very hard before every exam.', ['studies'], 'study'),
            q('1.1.1-q10', 'Birds', 'south in winter.', ['fly'], 'fly'),
          ],
        },
        {
          id: '1.1.2',
          groupId: '1.1',
          chapterId: '1',
          code: '1.1.2',
          titleVi: 'Hiện tại tiếp diễn',
          titleEn: 'Present Continuous',
          keywords: ['hiện tại tiếp diễn', 'present continuous', 'now', 'at the moment', 'V-ing'],
          blocks: [
            {
              type: 'ruleList',
              items: [
                {
                  label: 'Công thức khẳng định',
                  formula: 'S + am/is/are + V-ing',
                  text: 'Dùng `am` với `I`, `is` với ngôi thứ 3 số ít, `are` với số nhiều và `you`.',
                },
                {
                  label: 'Cách dùng cốt lõi',
                  text: 'Hành động đang diễn ra ngay lúc nói; hành động nói chung đang diễn ra trong giai đoạn hiện tại; kế hoạch/sự sắp xếp ở tương lai gần.',
                },
                {
                  label: 'Dấu hiệu nhận biết',
                  text: '`now`, `right now`, `at the moment`, `at this time`, `at present`, `today`, `this week/term/year...`.',
                },
              ],
            },
          ],
          exercises: [
            q('1.1.2-q1', 'Listen! Someone', 'at the door.', ['is knocking'], 'knock'),
            q('1.1.2-q2', 'They', 'a new bridge across the river at present.', ['are building'], 'build'),
            q('1.1.2-q3', 'I', 'my homework right now.', ['am doing', "'m doing"], 'do'),
            q('1.1.2-q4', 'She', 'TV at the moment; she is reading.', ["isn't watching", 'is not watching'], 'not watch'),
            q('1.1.2-q5', 'We', 'to Da Nang next Friday as planned.', ['are flying', "'re flying"], 'fly'),
            q('1.1.2-q6', 'Look! The children', 'in the yard.', ['are playing'], 'play'),
            q('1.1.2-q7', 'He', 'for an international company this year.', ['is working', "'s working"], 'work'),
            q('1.1.2-q8', 'Be quiet! The baby', '.', ['is sleeping'], 'sleep'),
            q('1.1.2-q9', 'You', 'too fast; slow down please!', ['are driving'], 'drive'),
            q('1.1.2-q10', 'Minh and Nam', 'for the bus right now.', ['are waiting'], 'wait'),
          ],
        },
        {
          id: '1.1.3',
          groupId: '1.1',
          chapterId: '1',
          code: '1.1.3',
          titleVi: 'Hiện tại hoàn thành',
          titleEn: 'Present Perfect',
          keywords: ['hiện tại hoàn thành', 'present perfect', 'have has V3', 'since', 'for', 'already', 'yet'],
          blocks: [
            {
              type: 'ruleList',
              items: [
                {
                  label: 'Công thức khẳng định',
                  formula: 'S + have/has + V3/ed',
                  text: 'Dùng `has` cho `He/She/It` và danh từ số ít; `have` cho các ngôi còn lại.',
                },
                {
                  label: 'Cách dùng cốt lõi',
                  text: 'Hành động vừa mới xảy ra; lặp lại nhiều lần ở quá khứ và còn có thể lặp lại; bắt đầu ở quá khứ kéo dài đến hiện tại/tương lai; không rõ thời gian; quá khứ nhưng kết quả còn ở hiện tại.',
                },
                {
                  label: 'Dấu hiệu nhận biết',
                  text: '`just`, `recently`, `lately`, `ever`, `never`, `already`, `yet`, `since` (mốc thời gian), `for` (khoảng thời gian), `so far = until now = up to now = up to the present`.',
                },
              ],
            },
          ],
          exercises: [
            q('1.1.3-q1', 'She', 'in Ho Chi Minh City since 2018.', ['has lived', "'s lived"], 'live'),
            q('1.1.3-q2', 'I', 'this movie three times already.', ['have seen', "'ve seen"], 'see'),
            q('1.1.3-q3', 'They', 'their project yet.', ["haven't finished", 'have not finished'], 'not finish'),
            q('1.1.3-q4', 'He', 'from his business trip.', ['has just returned'], 'just / return'),
            q('1.1.3-q5', 'We', 'each other for over ten years.', ['have known', "'ve known"], 'know'),
            q('1.1.3-q6', 'So far, the team', 'five matches.', ['has won'], 'win'),
            q('1.1.3-q7', 'Someone', 'my bicycle; it is gone!', ['has stolen'], 'steal'),
            q('1.1.3-q8', 'I', 'sushi before.', ['have never eaten'], 'never / eat'),
            q('1.1.3-q9', 'My sister', 'her keys, so she cannot open the door.', ['has lost'], 'lose'),
            q('1.1.3-q10', 'Up to now, we', 'many useful lessons.', ['have learned', 'have learnt'], 'learn'),
          ],
        },
        {
          id: '1.1.4',
          groupId: '1.1',
          chapterId: '1',
          code: '1.1.4',
          titleVi: 'Hiện tại hoàn thành tiếp diễn',
          titleEn: 'Present Perfect Continuous',
          keywords: ['hiện tại hoàn thành tiếp diễn', 'present perfect continuous', 'have has been V-ing'],
          blocks: [
            {
              type: 'ruleList',
              items: [
                {
                  label: 'Công thức khẳng định',
                  formula: 'S + have/has + been + V-ing',
                  text: 'Nhấn mạnh tính liên tục của hành động.',
                },
                {
                  label: 'Cách dùng cốt lõi',
                  text: 'Hành động bắt đầu trong quá khứ và kéo dài *liên tục* đến hiện tại; hoặc hành động vừa kết thúc nhưng kết quả còn ở hiện tại (*"You\'re out of breath. Have you been running?"*).',
                },
                {
                  label: 'Dấu hiệu nhận biết',
                  text: 'Thường đi với `since + mốc thời gian`, `for + khoảng thời gian`, `all day`, `all morning`.',
                },
              ],
            },
          ],
          exercises: [
            q('1.1.4-q1', "You're out of breath. You", '?', ['have been running'], 'run'),
            q('1.1.4-q2', 'It', 'non-stop since early morning.', ['has been raining'], 'rain'),
            q('1.1.4-q3', 'They', 'English for three hours without a break.', ['have been studying'], 'study'),
            q('1.1.4-q4', 'She', 'for the bus for 40 minutes.', ['has been waiting'], 'wait'),
            q('1.1.4-q5', 'I', 'this novel all afternoon.', ['have been reading'], 'read'),
            q('1.1.4-q6', 'His hands are dirty because he', 'the car.', ['has been repairing'], 'repair'),
            q('1.1.4-q7', 'We', 'here since 2020.', ['have been living'], 'live'),
            q('1.1.4-q8', 'She', 'the piano all day.', ['has been practicing', 'has been practising'], 'practice'),
            q('1.1.4-q9', 'How long', 'for me?', ['have you been waiting'], 'you / wait'),
            q('1.1.4-q10', 'The children', 'video games since 2 p.m.', ['have been playing'], 'play'),
          ],
        },
        {
          id: '1.1.5',
          groupId: '1.1',
          chapterId: '1',
          code: '1.1.5',
          titleVi: 'Quá khứ đơn',
          titleEn: 'Past Simple',
          keywords: ['quá khứ đơn', 'past simple', 'V2/ed', 'yesterday', 'ago', 'last'],
          blocks: [
            {
              type: 'ruleList',
              items: [
                {
                  label: 'Công thức khẳng định',
                  formula: 'S + V2/ed',
                  text: 'Phủ định và nghi vấn dùng `did` + động từ nguyên mẫu (`V(bare-inf)`). Động từ `to be` chia `was/were`.',
                },
                {
                  label: 'Cách dùng cốt lõi',
                  text: 'Hành động đã xảy ra, chấm dứt và biết rõ thời gian trong quá khứ; hoặc xảy ra suốt một khoảng thời gian trong quá khứ nay đã chấm dứt hoàn toàn.',
                },
                {
                  label: 'Dấu hiệu nhận biết',
                  text: '`last week/month/year...`, `ago`, `yesterday`, `in + năm quá khứ`.',
                },
              ],
            },
          ],
          exercises: [
            q('1.1.5-q1', 'We', 'a wonderful museum yesterday.', ['visited'], 'visit'),
            q('1.1.5-q2', 'She', 'to the party last night.', ["didn't go", 'did not go'], 'not go'),
            q('1.1.5-q3', 'They', 'in London five years ago.', ['lived'], 'live'),
            q('1.1.5-q4', 'He', 'his leg during the match last Sunday.', ['broke'], 'break'),
            q('1.1.5-q5', 'I', 'my old teacher at the supermarket yesterday.', ['met'], 'meet'),
            q('1.1.5-q6', 'The students', 'very happy with their test results.', ['were'], 'be'),
            q('1.1.5-q7', 'My mother', 'a delicious cake for my birthday.', ['made'], 'make'),
            q('1.1.5-q8', 'He', 'his homework before 9 p.m. last night.', ['finished'], 'finish'),
            q('1.1.5-q9', 'Uncle Ho', 'born in 1890.', ['was'], 'be'),
            q('1.1.5-q10', 'We', 'any emails from them last week.', ["didn't receive", 'did not receive'], 'not receive'),
          ],
        },
        {
          id: '1.1.6',
          groupId: '1.1',
          chapterId: '1',
          code: '1.1.6',
          titleVi: 'Quá khứ tiếp diễn',
          titleEn: 'Past Continuous',
          keywords: ['quá khứ tiếp diễn', 'past continuous', 'was were V-ing', 'while'],
          blocks: [
            {
              type: 'ruleList',
              items: [
                {
                  label: 'Công thức khẳng định',
                  formula: 'S + was/were + V-ing',
                  text: '`was` đi với `I/He/She/It`; `were` đi với `We/You/They`.',
                },
                {
                  label: 'Cách dùng cốt lõi',
                  text: 'Hành động xảy ra và kéo dài một thời gian ở quá khứ; đang xảy ra tại một thời điểm quá khứ; đang xảy ra (*Past Continuous*) thì có hành động khác xen vào (*Past Simple*); hai hành động xảy ra đồng thời ở quá khứ.',
                },
                {
                  label: 'Dấu hiệu nhận biết',
                  text: '`at + giờ + yesterday`, `at this time yesterday`, `while` (*"I was cooking while my sister was washing..."*).',
                },
              ],
            },
          ],
          exercises: [
            q('1.1.6-q1', 'At 8 p.m. yesterday, I', 'dinner with my family.', ['was having'], 'have'),
            q('1.1.6-q2', 'I was cooking while my sister', 'the dishes.', ['was washing'], 'wash'),
            q('1.1.6-q3', 'When the phone rang, she', 'a book.', ['was reading'], 'read'),
            q('1.1.6-q4', 'They', 'football when it suddenly started to rain.', ['were playing'], 'play'),
            q('1.1.6-q5', 'At this time last week, we', 'on the beach.', ['were lying'], 'lie'),
            q('1.1.6-q6', 'He', 'fast when the police stopped him.', ['was driving'], 'drive'),
            q('1.1.6-q7', 'While the teacher was explaining, some boys', '.', ['were talking'], 'talk'),
            q('1.1.6-q8', 'She', 'at 10 o\'clock last night; she was still studying.', ["wasn't sleeping", 'was not sleeping'], 'not sleep'),
            q('1.1.6-q9', 'What', 'at 7 a.m. yesterday?', ['were you doing'], 'you / do'),
            q('1.1.6-q10', 'We', 'TV when the lights went out.', ['were watching'], 'watch'),
          ],
        },
        {
          id: '1.1.7',
          groupId: '1.1',
          chapterId: '1',
          code: '1.1.7',
          titleVi: 'Quá khứ hoàn thành',
          titleEn: 'Past Perfect',
          keywords: ['quá khứ hoàn thành', 'past perfect', 'had V3', 'before', 'after', 'already'],
          blocks: [
            {
              type: 'ruleList',
              items: [
                {
                  label: 'Công thức khẳng định',
                  formula: 'S + had + V3/ed',
                  text: 'Dùng `had` cho tất cả các ngôi.',
                },
                {
                  label: 'Cách dùng cốt lõi',
                  text: 'Hành động quá khứ xảy ra trước một thời điểm quá khứ hoặc trước một hành động quá khứ khác (hành động trước dùng *Past Perfect*, hành động sau dùng *Simple Past*).',
                },
                {
                  label: 'Ví dụ minh họa',
                  text: '*"When I got up this morning, my father had already left."*',
                },
              ],
            },
          ],
          exercises: [
            q('1.1.7-q1', 'When I got up this morning, my father', '.', ['had already left'], 'already / leave'),
            q('1.1.7-q2', 'By the time we arrived at the cinema, the film', '.', ['had started'], 'start'),
            q('1.1.7-q3', 'She', 'her homework before she went to bed.', ['had finished'], 'finish'),
            q('1.1.7-q4', 'After they', 'lunch, they went for a walk.', ['had eaten'], 'eat'),
            q('1.1.7-q5', 'He told me he', 'snow before.', ['had never seen'], 'never / see'),
            q('1.1.7-q6', 'Before 2015, she', 'in Hue for five years.', ['had lived'], 'live'),
            q('1.1.7-q7', 'We', 'the report by 5 p.m. yesterday.', ['had completed'], 'complete'),
            q('1.1.7-q8', 'When I opened the fridge, someone', 'all the cake.', ['had eaten'], 'eat'),
            q('1.1.7-q9', 'She failed the test because she', 'hard enough.', ["hadn't studied", 'had not studied'], 'not study'),
            q('1.1.7-q10', 'The train', 'the station before we got there.', ['had left'], 'leave'),
          ],
        },
        {
          id: '1.1.8',
          groupId: '1.1',
          chapterId: '1',
          code: '1.1.8',
          titleVi: 'Quá khứ hoàn thành tiếp diễn',
          titleEn: 'Past Perfect Continuous',
          keywords: ['quá khứ hoàn thành tiếp diễn', 'past perfect continuous', 'had been V-ing'],
          blocks: [
            {
              type: 'ruleList',
              items: [
                {
                  label: 'Công thức khẳng định',
                  formula: 'S + had + been + V-ing',
                  text: 'Nhấn mạnh quá trình kéo dài trước một mốc quá khứ.',
                },
                {
                  label: 'Cách dùng cốt lõi',
                  text: 'Hành động quá khứ xảy ra và kéo dài liên tục cho đến khi hành động quá khứ thứ hai xảy ra (hành động thứ hai dùng *Past Simple*).',
                },
                {
                  label: 'Dấu hiệu nhận biết',
                  text: 'Khoảng thời gian kéo dài thường được nêu rõ (*"for 3 hours before I came"*).',
                },
              ],
            },
          ],
          exercises: [
            q('1.1.8-q1', 'He', 'for 3 hours before I came.', ['had been waiting'], 'wait'),
            q('1.1.8-q2', 'She was exhausted because she', 'all morning.', ['had been working'], 'work'),
            q('1.1.8-q3', 'They', 'for two hours when the storm hit.', ['had been driving'], 'drive'),
            q('1.1.8-q4', 'I', 'for my keys for 20 minutes before I found them.', ['had been looking'], 'look'),
            q('1.1.8-q5', 'The ground was wet because it', 'all night.', ['had been raining'], 'rain'),
            q('1.1.8-q6', 'She', 'at that school for ten years before she retired.', ['had been teaching'], 'teach'),
            q('1.1.8-q7', 'We', 'football for an hour when it got dark.', ['had been playing'], 'play'),
            q('1.1.8-q8', 'His eyes were red because he', '.', ['had been crying'], 'cry'),
            q('1.1.8-q9', 'How long', 'there before they moved?', ['had they been living'], 'they / live'),
            q('1.1.8-q10', 'Nam', 'English for six years before he went to Australia.', ['had been learning'], 'learn'),
          ],
        },
        {
          id: '1.1.9',
          groupId: '1.1',
          chapterId: '1',
          code: '1.1.9',
          titleVi: 'Tương lai đơn',
          titleEn: 'Simple Future',
          keywords: ['tương lai đơn', 'simple future', 'will', 'shall', 'tomorrow', 'someday'],
          blocks: [
            {
              type: 'ruleList',
              items: [
                {
                  label: 'Công thức khẳng định',
                  formula: 'S + will/shall + V(bare-inf)',
                  text: '`will not = won\'t`, `shall not = shan\'t`.',
                },
                {
                  label: 'Cách dùng cốt lõi',
                  text: 'Hành động sẽ xảy ra ở tương lai; diễn đạt ý kiến, lời hứa hoặc quyết định tức thì lúc nói.',
                },
                {
                  label: 'Dấu hiệu nhận biết',
                  text: '`someday`, `tomorrow`, `next week/month...`, `soon`.',
                },
              ],
            },
          ],
          exercises: [
            q('1.1.9-q1', "I'm sure she", 'the exam next week.', ['will pass', "'ll pass"], 'pass'),
            q('1.1.9-q2', 'Wait a moment! I', 'you carry those heavy bags.', ['will help', "'ll help"], 'help'),
            q('1.1.9-q3', 'They', 'a new office in Da Nang next year.', ['will open', "'ll open"], 'open'),
            q('1.1.9-q4', 'I promise I', 'late again.', ["won't be", 'will not be'], 'not be'),
            q('1.1.9-q5', 'Someday, people', 'to Mars.', ['will travel'], 'travel'),
            q('1.1.9-q6', 'Perhaps it', 'tomorrow.', ['will rain'], 'rain'),
            q('1.1.9-q7', 'He', 'his grandparents this weekend.', ['will visit', "'ll visit"], 'visit'),
            q('1.1.9-q8', 'Don\'t worry; everything', 'fine soon.', ['will be'], 'be'),
            q('1.1.9-q9', 'We', 'you as soon as we arrive.', ['will call', "'ll call"], 'call'),
            q('1.1.9-q10', 'She', 'with us because she is busy.', ["won't come", 'will not come'], 'not come'),
          ],
        },
        {
          id: '1.1.10',
          groupId: '1.1',
          chapterId: '1',
          code: '1.1.10',
          titleVi: 'Tương lai gần',
          titleEn: 'Near Future',
          keywords: ['tương lai gần', 'near future', 'be going to', 'dự định'],
          blocks: [
            {
              type: 'ruleList',
              items: [
                {
                  label: 'Công thức khẳng định',
                  formula: 'S + am/is/are + going to + V(bare-inf) | S + am/is/are + V-ing',
                  text: 'Dùng `am/is/are + going to + V(bare-inf)` hoặc `am/is/are + V-ing`.',
                },
                {
                  label: 'Cách dùng cốt lõi',
                  text: 'Diễn tả hành động sắp sửa xảy ra hoặc một dự định sắp tới (thường không có cụm từ thời gian).',
                },
                {
                  label: 'Ví dụ minh họa',
                  text: '*"My father is retiring."* / *"Where are you going to spend your holidays?"*',
                },
              ],
            },
          ],
          exercises: [
            q('1.1.10-q1', 'Look at those dark clouds! It', '.', ['is going to rain', "'s going to rain"], 'rain'),
            q('1.1.10-q2', 'We', 'a new car next month; we have saved enough money.', ['are going to buy', "'re going to buy"], 'buy'),
            q('1.1.10-q3', 'I', 'my cousin at the airport tonight.', ['am going to meet', "'m going to meet", 'am meeting', "'m meeting"], 'meet'),
            q('1.1.10-q4', 'She', 'medicine at university.', ['is going to study', "'s going to study"], 'study'),
            q('1.1.10-q5', 'Be careful! You', 'that glass.', ['are going to drop', "'re going to drop"], 'drop'),
            q('1.1.10-q6', 'My father', 'soon after 35 years of work.', ['is retiring', 'is going to retire'], 'retire'),
            q('1.1.10-q7', 'They', 'their house this summer.', ['are going to paint', "'re going to paint"], 'paint'),
            q('1.1.10-q8', 'Watch out! The tree', '!', ['is going to fall'], 'fall'),
            q('1.1.10-q9', 'Where', 'your holidays?', ['are you going to spend'], 'you / spend'),
            q('1.1.10-q10', 'He', 'his job next Monday.', ['is going to start', "'s going to start", 'is starting'], 'start'),
          ],
        },
        {
          id: '1.1.11',
          groupId: '1.1',
          chapterId: '1',
          code: '1.1.11',
          titleVi: 'Tương lai tiếp diễn',
          titleEn: 'Future Continuous',
          keywords: ['tương lai tiếp diễn', 'future continuous', 'will be V-ing', 'at this time tomorrow'],
          blocks: [
            {
              type: 'ruleList',
              items: [
                {
                  label: 'Công thức khẳng định',
                  formula: 'S + will/shall + be + V-ing',
                  text: 'Dùng `will/shall + be + V-ing` cho mọi chủ ngữ.',
                },
                {
                  label: 'Cách dùng cốt lõi',
                  text: 'Hành động sẽ diễn ra và kéo dài suốt một khoảng thời gian ở tương lai; hoặc đang xảy ra vào một thời điểm xác định ở tương lai.',
                },
                {
                  label: 'Ví dụ minh họa',
                  text: '*"He will be doing research at this time tomorrow."*',
                },
              ],
            },
          ],
          exercises: [
            q('1.1.11-q1', 'He', 'research at this time tomorrow.', ['will be doing'], 'do'),
            q('1.1.11-q2', 'At 9 a.m. next Monday, I', 'in the exam room.', ['will be sitting'], 'sit'),
            q('1.1.11-q3', 'This time next week, we', 'to Japan.', ['will be flying'], 'fly'),
            q('1.1.11-q4', 'Don\'t call at 7 p.m.; we', 'dinner then.', ['will be having'], 'have'),
            q('1.1.11-q5', 'She', 'for the company all next month.', ['will be working'], 'work'),
            q('1.1.11-q6', 'At midnight tonight, the children', 'soundly.', ['will be sleeping'], 'sleep'),
            q('1.1.11-q7', 'They', 'a presentation at 10 o\'clock tomorrow.', ['will be giving'], 'give'),
            q('1.1.11-q8', 'I', 'for you at the main gate at 5 p.m.', ['will be waiting'], 'wait'),
            q('1.1.11-q9', 'At this time tomorrow, she', 'her final paper.', ['will be writing'], 'write'),
            q('1.1.11-q10', 'We', 'through the mountains all morning tomorrow.', ['will be driving'], 'drive'),
          ],
        },
        {
          id: '1.1.12',
          groupId: '1.1',
          chapterId: '1',
          code: '1.1.12',
          titleVi: 'Tương lai hoàn thành',
          titleEn: 'Future Perfect',
          keywords: ['tương lai hoàn thành', 'future perfect', 'will have V3', 'by the time', 'by'],
          blocks: [
            {
              type: 'ruleList',
              items: [
                {
                  label: 'Công thức khẳng định',
                  formula: 'S + will/shall + have + V3/ed',
                  text: 'Diễn tả hành động hoàn tất trước một mốc tương lai.',
                },
                {
                  label: 'Cách dùng cốt lõi',
                  text: 'Hành động sẽ hoàn tất trước một thời điểm hoặc trước một hành động khác trong tương lai.',
                },
                {
                  label: 'Dấu hiệu nhận biết',
                  text: 'Đi với cụm thời gian bắt đầu bằng `by`: `by + mốc thời gian`, `by the time`, `by then`, `by that time`.',
                },
              ],
            },
          ],
          exercises: [
            q('1.1.12-q1', 'By next June, she', 'from university.', ['will have graduated'], 'graduate'),
            q('1.1.12-q2', 'We', 'the project by the end of this week.', ['will have finished'], 'finish'),
            q('1.1.12-q3', 'By the time you get home, I', 'dinner.', ['will have cooked'], 'cook'),
            q('1.1.12-q4', 'They', 'the new bridge by 2028.', ['will have built'], 'build'),
            q('1.1.12-q5', 'By 5 p.m. tomorrow, he', 'all the emails.', ['will have sent'], 'send'),
            q('1.1.12-q6', 'I', '100 pages by tonight.', ['will have read'], 'read'),
            q('1.1.12-q7', 'By the time the train arrives, we', 'our coffee.', ['will have drunk'], 'drink'),
            q('1.1.12-q8', 'She', 'the report by that time.', ['will have written'], 'write'),
            q('1.1.12-q9', 'By next month, I', 'enough money for a laptop.', ['will have saved'], 'save'),
            q('1.1.12-q10', 'The guests', 'by 11 p.m.', ['will have left'], 'leave'),
          ],
        },
        {
          id: '1.1.13',
          groupId: '1.1',
          chapterId: '1',
          code: '1.1.13',
          titleVi: 'Tương lai hoàn thành tiếp diễn',
          titleEn: 'Future Perfect Continuous',
          keywords: ['tương lai hoàn thành tiếp diễn', 'future perfect continuous', 'will have been V-ing'],
          blocks: [
            {
              type: 'ruleList',
              items: [
                {
                  label: 'Công thức khẳng định',
                  formula: 'S + will/shall + have been + V-ing',
                  text: 'Nhấn mạnh tính liên tục tính đến một mốc trong tương lai.',
                },
                {
                  label: 'Cách dùng cốt lõi',
                  text: 'Hành động bắt đầu từ quá khứ và kéo dài liên tục đến một thời điểm nào đó trong tương lai.',
                },
                {
                  label: 'Dấu hiệu nhận biết',
                  text: 'Thường dùng với `by...` (*"By November, we\'ll have been living in this house for 10 years."*).',
                },
              ],
            },
          ],
          exercises: [
            q('1.1.13-q1', 'By November, we', 'in this house for 10 years.', ['will have been living', "'ll have been living"], 'live'),
            q('1.1.13-q2', 'By 5 p.m., she', 'for eight hours straight.', ['will have been working'], 'work'),
            q('1.1.13-q3', 'By next year, I', 'English for seven years.', ['will have been studying'], 'study'),
            q('1.1.13-q4', 'By the time he retires, he', 'for 30 years.', ['will have been teaching'], 'teach'),
            q('1.1.13-q5', 'By 9 o\'clock, they', 'for two hours.', ['will have been waiting'], 'wait'),
            q('1.1.13-q6', 'By midnight, we', 'for six hours.', ['will have been driving'], 'drive'),
            q('1.1.13-q7', 'By next month, she', 'piano lessons for five years.', ['will have been taking'], 'take'),
            q('1.1.13-q8', 'By noon, the team', 'for four hours.', ['will have been practicing', 'will have been practising'], 'practice'),
            q('1.1.13-q9', 'By Friday, I', 'on this report for a whole week.', ['will have been working'], 'work'),
            q('1.1.13-q10', 'By 2030, they', 'that company for two decades.', ['will have been running'], 'run'),
          ],
        },
        {
          id: '1.1.14',
          groupId: '1.1',
          chapterId: '1',
          code: '1.1.14',
          titleVi: 'Ngoại lệ động từ tri giác & phó từ dấu hiệu',
          titleEn: 'Stative Verbs & Adverb Exceptions',
          keywords: ['động từ tri giác', 'stative verbs', 'ngoại lệ', 'phó từ dấu hiệu', 'know', 'understand', 'love'],
          blocks: [
            {
              type: 'callout',
              variant: 'exception',
              title: '2 nguyên tắc ngoại lệ quan trọng',
              items: [
                '**Không dùng các thì tiếp diễn với động từ chỉ nhận thức, tri giác**: Các động từ như `to be`, `see`, `hear`, `understand`, `know`, `like`, `want`, `glance`, `feel`, `think`, `smell`, `love`, `hate`, `realize`, `seem`, `remember`, `forget` không chia ở thì tiếp diễn mà phải lùi về thì đơn hoặc hoàn thành tương ứng (*"I am tired now"*, *"When the students heard the bell, they left"*).',
                '**Phó từ chỉ dấu hiệu chỉ áp dụng trong câu đơn**: Với câu có từ hai mệnh đề trở lên hoặc trong đoạn văn, động từ phải chia theo ngữ cảnh và sự phối hợp thì chứ không phụ thuộc máy móc vào phó từ.',
              ],
            },
          ],
          exercises: [
            q('1.1.14-q1', 'I', 'tired right now.', ['am', "'m"], 'be'),
            q('1.1.14-q2', 'She', 'the answer to this question now.', ['knows'], 'know'),
            q('1.1.14-q3', 'They', 'a new laptop at the moment.', ['want'], 'want'),
            q('1.1.14-q4', 'He', 'his old friend since last year.', ['has known'], 'know'),
            q('1.1.14-q5', 'I', 'what you mean right now.', ['understand'], 'understand'),
            q('1.1.14-q6', 'This soup', 'delicious!', ['smells'], 'smell'),
            q('1.1.14-q7', 'She', 'very happy today.', ['seems'], 'seem'),
            q('1.1.14-q8', 'When the students', 'the bell, they left the room.', ['heard'], 'hear'),
            q('1.1.14-q9', 'I', 'her phone number right now; let me check.', ["don't remember", 'do not remember'], 'not remember'),
            q('1.1.14-q10', 'We', 'chocolate very much.', ['like'], 'like'),
          ],
        },
      ],
    },
    {
      id: '1.2',
      chapterId: '1',
      code: '1.2',
      titleVi: 'Sự phối hợp các thì',
      titleEn: 'Sequence of Tenses',
      lessons: [
        {
          id: '1.2.1',
          groupId: '1.2',
          chapterId: '1',
          code: '1.2.1',
          titleVi: 'Phối hợp thì trong mệnh đề phụ thông thường',
          titleEn: 'Sequence in Noun/Subordinate Clauses',
          keywords: ['phối hợp thì', 'sequence of tenses', 'mệnh đề chính', 'mệnh đề phụ'],
          blocks: [
            {
              type: 'paragraph',
              text: 'Trong câu phức có hai mệnh đề trở lên, thì của động từ ở mệnh đề phụ phải tương thích với thì của mệnh đề chính:',
            },
            {
              type: 'table',
              headers: ['Mệnh đề chính (*Main Clause*)', 'Mệnh đề phụ (*Subordinate Clause*)', 'Ví dụ minh họa'],
              rows: [
                [
                  '**Simple Present**',
                  '*Present Tenses*, *Simple Future / Near Future*, hoặc *Simple Past* (nếu có thời gian xác định ở quá khứ)',
                  '*"She says she has finished her homework already."* / *"He says he was born in 1980."*',
                ],
                [
                  '**Simple Past**',
                  '*Past Tenses*, `would + V(bare-inf)`, `was/were going to + V(bare-inf)`, hoặc *Simple Present* (chân lý)',
                  '*"She said she would visit me again."* / *"My teacher said that the sun rises in the East."*',
                ],
                ['**Present Perfect**', '*Simple Present*', '*"People have said that London has fog."*'],
                ['**Past Perfect**', '*Simple Past*', '*"They had done that was necessary."*'],
              ],
            },
          ],
          exercises: [
            q('1.2.1-q1', 'She says she', 'her homework already.', ['has finished'], 'finish'),
            q('1.2.1-q2', 'He says he', 'born in 1980.', ['was'], 'be'),
            q('1.2.1-q3', 'She said she', 'me again the next day.', ['would visit'], 'visit'),
            q('1.2.1-q4', 'My teacher said that the sun', 'in the East.', ['rises'], 'rise'),
            q('1.2.1-q5', 'People have said that London', 'a lot of fog.', ['has'], 'have'),
            q('1.2.1-q6', 'He told me that he', 'busy at that moment.', ['was'], 'be'),
            q('1.2.1-q7', 'They thought they', 'late for the meeting.', ['would be'], 'be'),
            q('1.2.1-q8', 'She promises she', 'harder next term.', ['will study'], 'study'),
            q('1.2.1-q9', 'He explained that water', 'at 100°C.', ['boils'], 'boil'),
            q('1.2.1-q10', 'They had done what', 'necessary.', ['was'], 'be'),
          ],
        },
        {
          id: '1.2.2',
          groupId: '1.2',
          chapterId: '1',
          code: '1.2.2',
          titleVi: 'Phối hợp thì trong mệnh đề trạng ngữ chỉ thời gian & since',
          titleEn: 'Time Clauses & Since Structure',
          keywords: ['mệnh đề thời gian', 'time clauses', 'since', 'as soon as', 'when', 'while'],
          blocks: [
            {
              type: 'paragraph',
              text: 'Đối với **mệnh đề trạng ngữ chỉ thời gian** (bắt đầu bằng `when/as`, `just as`, `while`, `before`, `after`, `as soon as`, `until/till`, `whenever`, `no sooner... than`, `hardly... when`, `as long as`, `since`), quy tắc phối hợp rút gọn theo 3 cặp:',
            },
            {
              type: 'ruleList',
              items: [
                {
                  label: 'Hiện tại – Hiện tại',
                  text: 'Mệnh đề chính chia hiện tại, mệnh đề thời gian chia hiện tại (*"He never goes home before he has finished his work."*).',
                },
                {
                  label: 'Quá khứ – Quá khứ',
                  text: 'Mệnh đề chính chia quá khứ, mệnh đề thời gian chia quá khứ (*"The train had already left when I arrived at the station."*).',
                },
                {
                  label: 'Tương lai – Hiện tại',
                  text: 'Không dùng thì tương lai trong mệnh đề thời gian; thay *Simple Future* bằng *Simple Present* và *Future Perfect* bằng *Present Perfect* (*"We will go as soon as you have finished your work."*).',
                },
              ],
            },
            {
              type: 'callout',
              variant: 'note',
              title: 'Cấu trúc với since',
              items: [
                '`S + V (Present Perfect / Present Perfect Cont.) + since + S + V (Simple Past)` (*"She has played the piano since she was ten years old."*).',
              ],
            },
          ],
          exercises: [
            q('1.2.2-q1', 'We will go as soon as you', 'your work.', ['finish', 'have finished'], 'finish'),
            q('1.2.2-q2', 'She has played the piano since she', 'ten years old.', ['was'], 'be'),
            q('1.2.2-q3', 'When I arrived at the station, the train', '.', ['had already left'], 'already / leave'),
            q('1.2.2-q4', 'I will call you when I', 'at the airport.', ['arrive'], 'arrive'),
            q('1.2.2-q5', 'He never goes home before he', 'his work.', ['has finished', 'finishes'], 'finish'),
            q('1.2.2-q6', 'Wait here until she', 'back.', ['comes'], 'come'),
            q('1.2.2-q7', 'While I was reading, my brother', 'music.', ['was listening to'], 'listen to'),
            q('1.2.2-q8', 'They', 'in Hanoi since they graduated.', ['have lived', 'have been living'], 'live'),
            q('1.2.2-q9', 'After she had locked the door, she', 'to bed.', ['went'], 'go'),
            q('1.2.2-q10', 'Please let me know as soon as the parcel', '.', ['arrives'], 'arrive'),
          ],
        },
      ],
    },
  ],
};
