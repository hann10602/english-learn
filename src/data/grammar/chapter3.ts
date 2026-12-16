import type { GrammarChapter } from '../../types/grammar';
import { chapter3GroupsA } from './chapter3a';
import { chapter3GroupsB } from './chapter3b';

export const chapter3: GrammarChapter = {
  id: '3',
  order: 3,
  titleVi: 'Hệ Thống Từ Loại & Quy Tắc Sử Dụng',
  descriptionVi:
    'Sách trình bày chi tiết các từ loại trong tiếng Anh cùng những quy tắc biến đổi hình thái và kết hợp từ thường bị kiểm tra trong đề thi.',
  groups: [...chapter3GroupsA, ...chapter3GroupsB],
};
