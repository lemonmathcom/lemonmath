'use strict';

const fs = require('fs');
const path = require('path');
const { createHash } = require('node:crypto');
const { marked } = require('marked');
const { esc, LEVELS, parseQuiz, render, optCols } = require('./render.js');
const documentParts = require('../assets/document-parts.js');
const { mascot } = require('./art.js');
const { browserQrcode } = require('./browser-qrcode.js');
const { sheetNumber, shortAnswerProblem } = require('./short-answer.js');
const { figureProblem, imageSources, checkImages, uncheckedImages } = require('./figure-rules.js');
const { asksForParameterM } = require('./parameter-m-filter.js');
// Individually checked bilingual questions from the imported bank.
const reviewedParameterM = new Set([
  '7jmnk6#7jmnk6-010-17',
  'jbzbth#jbzbth-001-22',
  '47krso#47krso-004-02',
  '2hnp4h#2hnp4h-001-22',
  'v7k55b#v7k55b-004-10',
  'cc4gxb#cc4gxb-006-10',
  'loiipm#loiipm-005-12',
  'loiipm#loiipm-008-08',
  'okhvyh#okhvyh-002-04',
  'okhvyh#okhvyh-002-06',
]);
const library = require('../data/library.json');
const { onlineWorksheets, onlineWorksheetUrl, onlineWorksheetCredit } = require('./library.js');
const { dropboxDownloadUrl } = require('./library-dropbox.js');
const sources = require('./question-bank-sources.json');
const review = require('./question-bank-review.json');
const practicalWorksheets = require('./question-bank-practical-worksheets.json');
const archive = require('../data/question-bank-archive.json');
// A source paper can still be read in full. Keep its original anchors, and omit
// the reviewed parameter questions when building the bank and its derived pools.
const excludedQuestions = new Set(Object.entries(require('../data/question-bank-exclusions.json'))
  .flatMap(([code, anchors]) => anchors.map((anchor) => code + '#' + anchor)));
const package1300 = require('../data/question-bank-package.json');
const worksheetSupplement = require('../data/question-bank-supplement.json');
// Câu Lemonmath soạn mới (gói NH, tools/qa/nganhang.py apply): VI + EN, gắn bài học, YCCĐ, dạng, mức
const lemonmathFile = path.join(__dirname, '..', 'data', 'question-bank-lemonmath.json');
const lemonmathBank = fs.existsSync(lemonmathFile) ? JSON.parse(fs.readFileSync(lemonmathFile, 'utf8')) : { questions: [] };
// Same shape, several files: school outlines split by hand (decuong) and documents turned into questions by the
// Gemini program on the owner's computer (tailieu, imported with tools/qa/gemini_nhap.py).
const outlineBank = { documents: {}, questions: [] };
for (const name of ['question-bank-decuong.json', 'question-bank-tailieu.json', 'question-bank-thpt-2026.json', 'question-bank-de-truong-2026.json', 'question-bank-tuyen-sinh-2026.json']) {
  const file = path.join(__dirname, '..', 'data', name);
  if (!fs.existsSync(file)) continue;
  const part = JSON.parse(fs.readFileSync(file, 'utf8'));
  for (const [code, doc] of Object.entries(part.documents || {})) {
    if (outlineBank.documents[code]) throw new Error(`Mã tài liệu ${code} có ở hai file ngân hàng`);
    outlineBank.documents[code] = doc;
  }
  outlineBank.questions.push(...(part.questions || []));
}

const sections = { mc: 'I', tf: 'II', sa: 'III' };
const roman = { I: '1', II: '2', III: '3', IV: '4', V: '5' };
const printLimit = 50;
const questionBankDir = (lang) => lang === 'vi' ? 'vi/ngan-hang-cau-hoi' : 'question-bank';
const worksheetPresets = {
  quick: { count: 10, levels: ['NB', 'TH'] },
  review: { count: 20, levels: ['NB', 'TH', 'VD', 'VDC'] },
  challenge: { count: 10, levels: ['VD', 'VDC'] }
};
const questionBankText = {
  vi: {
    title: 'Ngân hàng đề',
    // no counts in the lead (17/12/2026): "934 đề thi, tài liệu · 387 bài học" here read as a contradiction of the home page's
    // "903 đề thi · 489 bài học", which count other things; the number of questions shows under the filters
    lead: (count, lessons = 0) => lessons
      ? 'Câu hỏi có đáp án và lời giải, lấy từ đề thi, tài liệu các trường, bài tập theo sách và bài học lớp 1–12, để bạn luyện đúng phần còn yếu.'
      : `Câu hỏi từ ${count} đề thi và tài liệu Toán lớp 6–12.`,
    grade: 'Lớp', lesson: 'Bài học', type: 'Dạng câu', level: 'Mức độ', all: 'Tất cả',
    selected: '{count} mục đã chọn', clearChoices: 'Bỏ chọn trong nhóm',
    types: { mc: 'Trắc nghiệm', tf: 'Đúng/sai', sa: 'Trả lời ngắn', tl: 'Tự luận' },
    levels: { NB: 'Nhận biết', TH: 'Thông hiểu', VD: 'Vận dụng', VDC: 'Vận dụng cao' },
    clear: 'Xóa bộ lọc', loading: 'Đang tải câu hỏi…', error: 'Chưa tải được câu hỏi. Hãy thử lại.', retry: 'Thử lại',
    count: '{count} câu', empty: 'Không có câu phù hợp với bộ lọc.', more: 'Xem thêm câu',
    source: 'Xem đề gốc', sourceDocument: 'Xem tài liệu gốc', sourceWorksheet: 'Xem phiếu gốc', sourceLesson: 'Xem bài học',
    reveal: 'Xem đáp án và lời giải', answer: 'Đáp án', solution: 'Lời giải',
    draft: {
      open: 'Mở phiếu nháp', title: 'Phiếu nháp', save: 'Lưu phiếu nháp', update: 'Lưu thay đổi',
      copy: 'Lưu bản mới', close: 'Đóng', onBrowser: 'Phiếu nháp được lưu trên trình duyệt này.',
      exportFile: 'Xuất phiếu nháp', importFile: 'Nhập phiếu nháp',
      exported: 'Đã tạo tệp phiếu nháp.', imported: 'Đã nhập và lưu phiếu nháp mới.',
      share: 'Sao chép link chia sẻ', shareField: 'Link chia sẻ', shared: 'Đã sao chép link chia sẻ.',
      qrDownload: 'Tải mã QR', qrCreating: 'Đang tạo mã QR…', qrReady: 'Đã tạo ảnh PNG mã QR.',
      qrError: 'Chưa tạo được mã QR. Hãy thử lại.',
      qrTooLarge: 'Phiếu nháp này vượt dung lượng một mã QR. Bạn có thể dùng link chia sẻ để gửi phiếu.',
      copyManually: 'Bạn có thể sao chép link từ ô bên dưới.',
      linkOpened: 'Đã mở phiếu từ link chia sẻ.',
      linkInvalid: 'Chưa mở được phiếu từ link chia sẻ. Hãy kiểm tra lại link.',
      linkMissing: 'Link chia sẻ có câu chưa có trong Ngân hàng câu hỏi hiện tại.',
      fileInvalid: 'Tệp này chưa đúng định dạng phiếu nháp Lemonmath.',
      fileVersion: 'Phiên bản tệp phiếu nháp này chưa được hỗ trợ.',
      fileMissing: 'Tệp có câu chưa có trong Ngân hàng câu hỏi hiện tại.',
      empty: 'Bạn chưa lưu phiếu nháp nào.', untitled: 'Phiếu chưa đặt tên',
      saved: 'Đã lưu phiếu nháp.', updated: 'Đã lưu thay đổi cho phiếu nháp.', opened: 'Đã mở phiếu nháp.',
      unavailable: 'Trình duyệt chưa cho phép truy cập phiếu nháp đã lưu.',
      saveError: 'Chưa lưu được phiếu nháp. Hãy thử lại.',
      missing: 'Một số câu trong phiếu hiện không còn trong Ngân hàng câu hỏi. Phiếu nháp vẫn được giữ.',
      invalid: 'Chưa đọc được phiếu nháp này.',
      conflict: 'Phiếu nháp đã được cập nhật ở thẻ khác. Bạn có thể dùng Lưu bản mới để giữ nội dung đang sửa.'
    },
    student: {
      includeQr: 'Chèn mã QR tra đáp án trên Lemonmath',
      printHint: 'Bản học sinh có câu hỏi và mã QR tra đáp án trực tuyến.',
      qrCaption: 'Quét mã QR để xem đáp án và lời giải',
      jump: 'Đến câu',
      invalid: 'Chưa mở được đáp án của phiếu này. Hãy quét lại mã QR.',
      missing: 'Hiện có câu trong phiếu này chưa tìm thấy trong Ngân hàng câu hỏi.'
    },
    suggest: {
      open: 'Gợi ý phiếu', use: 'Dùng bộ này', chooseGrade: 'Chọn lớp', choosePreset: 'Chọn bộ câu hỏi',
      filters: 'Gợi ý dùng các bài học, dạng câu và mức độ đang lọc.',
      count: '{count}/{limit} câu theo bộ lọc', noQuestions: 'Không có câu phù hợp',
      replace: 'Bộ mới sẽ thay {count} câu đang chọn.',
      mode: 'Cách ghép phiếu', presets: 'Bộ có sẵn', custom: 'Tùy chỉnh', total: 'Tổng số câu',
      templates: 'Mẫu đã lưu', selectTemplate: 'Chọn mẫu', saveAsTemplate: 'Lưu thành mẫu',
      templateName: 'Tên mẫu', saveTemplate: 'Lưu mẫu',
      invalidTemplateName: 'Nhập tên mẫu từ 1 đến {limit} kí tự.',
      templateExists: 'Tên mẫu này đã có. Hãy nhập tên khác.',
      templateSaved: 'Đã lưu mẫu “{name}” trên trình duyệt này.',
      templateMissing: 'Không tìm thấy mẫu này trên trình duyệt.',
      templateUnavailable: 'Không truy cập được bộ nhớ của trình duyệt để lưu hoặc mở mẫu.',
      exportTemplate: 'Xuất mẫu', importTemplate: 'Nhập mẫu', templateFile: 'Tệp mẫu JSON',
      shareTemplate: 'Chia sẻ mẫu', templateLink: 'Link chia sẻ mẫu',
      linkCopied: 'Đã sao chép link chia sẻ mẫu “{name}”.',
      linkManual: 'Chọn và sao chép link trong ô Link chia sẻ mẫu.',
      linkInvalid: 'Link mẫu chưa hợp lệ hoặc đã bị cắt ngắn. Hãy kiểm tra lại link.',
      sharedTemplate: 'Mẫu được chia sẻ', filterLessons: 'Chọn lớp và bài học',
      returnToTemplate: 'Sau khi lọc, bấm Gợi ý phiếu để dùng lại mẫu “{name}”.',
      templateExported: 'Đã xuất mẫu “{name}” thành tệp JSON.',
      templateImported: 'Đã nhập mẫu “{name}”. Bấm Dùng bộ này để ghép câu theo bộ lọc.',
      templateFileInvalid: 'Tệp chưa đúng định dạng mẫu Lemonmath hoặc có phân bổ chưa hợp lệ.',
      templateFileVersion: 'Phiên bản tệp mẫu này chưa được hỗ trợ.',
      templateConflict: 'Mẫu “{name}” đã có với cấu hình khác.',
      keepTemplate: 'Giữ mẫu đang có', replaceTemplate: 'Thay bằng mẫu nhập',
      customHint: 'Ô trống hiện số câu web dự kiến chọn. Nhập 0 để bỏ một dạng hoặc mức độ.',
      levelHint: 'Câu có nhiều mức được tính theo mức cao nhất trong bộ lọc.',
      available: 'Có {count}', maxTotal: 'Tối đa {limit} câu',
      poolSize: 'Có {count} câu theo bộ lọc · Tối đa {limit} câu mỗi phiếu',
      invalidTotal: 'Nhập tổng số câu là số nguyên từ 1 đến {limit}.',
      invalidQuota: 'Nhập số nguyên từ 0 đến {limit} trong các ô phân bổ.',
      sumOver: 'Tổng theo {group} là {count}, vượt tổng số câu ({total}).',
      sumUnder: 'Tổng theo {group} là {count}. Hãy nhập đủ {total} hoặc để trống một ô để web tự chọn.',
      gap: 'Bộ lọc hiện có {count} câu phù hợp, cần {total} câu.',
      quotaGap: '{label} có {count} câu theo bộ lọc, cần {need} câu.',
      incompatible: 'Các câu đang lọc chưa đáp ứng đồng thời hai phân bổ. Hãy điều chỉnh số câu theo dạng, mức độ hoặc đổi bộ lọc.',
      ready: 'Có thể ghép đủ {count} câu theo phân bổ này.',
      quick: {
        name: 'Ôn nhanh', detail: 'Tối đa {limit} câu nhận biết và thông hiểu',
        time: 'Đầu buổi ôn hoặc sau khi học xong một bài', purpose: 'Củng cố kiến thức cơ bản và nhận ra phần cần ôn lại'
      },
      review: {
        name: 'Ôn tổng hợp', detail: 'Tối đa {limit} câu, trải đều theo dạng và mức độ',
        time: 'Sau khi học xong một chủ đề hoặc trước bài kiểm tra', purpose: 'Luyện nhiều dạng câu từ cơ bản đến vận dụng'
      },
      challenge: {
        name: 'Thử thách', detail: 'Tối đa {limit} câu vận dụng và vận dụng cao',
        time: 'Sau khi đã ôn phần cơ bản', purpose: 'Luyện lập luận và vận dụng kiến thức trong các bài toán khó'
      }
    },
    print: {
      open: 'In phiếu / Lưu PDF', openAll: 'In tất cả / Lưu PDF',
      selectGallery: 'Chọn câu làm phiếu', finishGallery: 'Xong chọn câu', createFromPicked: 'Tạo phiếu',
      pick: 'Chọn vào phiếu', picked: 'Đã chọn {count}/{limit} câu',
      reviewPicked: 'Câu đã chọn', clearPicked: 'Bỏ chọn tất cả',
      quick: 'Xem nhanh', quickQuestion: 'Xem nhanh câu {number}', removeQuestion: 'Bỏ chọn câu {number}',
      moveLeft: 'Đưa câu ở vị trí {number} sang trái', moveRight: 'Đưa câu ở vị trí {number} sang phải',
      position: 'Vị trí {number}', moveUp: 'Đưa câu ở vị trí {number} lên', moveDown: 'Đưa câu ở vị trí {number} xuống',
      moved: 'Đã chuyển câu tới vị trí {number}/{count}.',
      drag: 'Kéo câu ở vị trí {number} để đổi thứ tự',
      dragHint: 'Giữ và kéo biểu tượng sáu chấm để đổi thứ tự.',
      limit: 'Chọn tối đa {limit} câu từ kết quả để in phiếu.',
      full: 'Đã chọn đủ {limit} câu. Bỏ chọn một câu để thêm câu khác.',
      heading: 'Tạo phiếu ôn tập', title: 'Tên phiếu', time: 'Thời điểm luyện tập', purpose: 'Mục đích ôn tập',
      timeExample: 'Tuần ôn trước kiểm tra cuối học kì I',
      include: 'Kèm đáp án và lời giải', answersHeading: 'Đáp án và lời giải', cancel: 'Quay lại', submit: 'In hoặc lưu PDF',
      includeQr: 'Chèn mã QR chia sẻ ở cuối phiếu', qrCaption: 'Quét mã QR để mở lại phiếu trên Lemonmath',
      qrTooLarge: 'Phiếu này vượt dung lượng một mã QR. Hãy rút ngắn thông tin phiếu hoặc bỏ chọn chèn mã để tiếp tục.',
      preview: 'Xem trước phiếu', edit: 'Chỉnh sửa phiếu',
      editPreview: 'Sửa thông tin và thứ tự câu', questionOrder: 'Thứ tự câu',
      previewVariants: 'Phiên bản xem trước',
      previewStudent: 'Bản học sinh', previewTeacher: 'Bản giáo viên', previewConfigured: 'Theo cài đặt',
      pdfDownloads: 'Tải bản in',
      exportStudent: 'Tải PDF học sinh',
      exportTeacher: 'Tải PDF giáo viên',
      exportPair: 'Xuất 2 PDF (ZIP)',
      exportPreparing: 'Đang chuẩn bị tệp tải xuống…',
      exportQuestions: 'Đang tạo các trang câu hỏi…',
      exportAnswers: 'Đang tạo các trang đáp án và lời giải…',
      exportDone: 'Đã tạo tệp ZIP chứa PDF học sinh và PDF giáo viên.',
      exportPdfDone: 'Đã tạo tệp PDF.',
      exportError: 'Chưa tải được tệp. Hãy thử lại.',
      exportQrTooLarge: 'Phiếu vượt dung lượng mã QR dành cho học sinh. Hãy rút ngắn thông tin phiếu rồi thử lại.',
      defaultTitle: 'Phiếu ôn tập Toán', afterLesson: 'Sau khi học bài {lesson}', defaultTime: 'Trong buổi ôn tập',
      review: 'Củng cố kiến thức bài {lesson}', defaultPurpose: 'Ôn lại kiến thức qua các câu đã lọc',
      lessonCount: '{count} bài học', afterLessons: 'Sau khi học các bài đã chọn',
      reviewLessons: 'Củng cố kiến thức và luyện bài tập tổng hợp về {lessons}',
      name: 'Họ và tên', className: 'Lớp', date: 'Ngày', question: 'Câu'
    },
    noScript: 'Bật JavaScript để dùng bộ lọc câu hỏi.', library: 'Mở Thư viện', worksheets: 'Phiếu ôn tập'
  },
  en: {
    title: 'Question bank',
    lead: (count, lessons = 0) => lessons
      ? 'Vietnamese questions with answers and worked solutions, from school papers, resources and lessons for grades 1–12.'
      : `Vietnamese questions from ${count} maths papers and resources for grades 6–12.`,
    grade: 'Grade', lesson: 'Lesson', type: 'Question type', level: 'Difficulty', all: 'All',
    selected: '{count} selected', clearChoices: 'Clear these selections',
    types: { mc: 'Multiple choice', tf: 'True or false', sa: 'Short answer', tl: 'Written response' },
    levels: { NB: 'Recall', TH: 'Understanding', VD: 'Application', VDC: 'Advanced application' },
    levelAbbreviations: { NB: 'R', TH: 'U', VD: 'A', VDC: 'AA' },
    clear: 'Clear filters', loading: 'Loading questions…', error: 'The questions could not load. Try again.', retry: 'Try again',
    count: '{count} questions', empty: 'No questions match these filters.', more: 'Show more questions',
    source: 'Original paper', sourceDocument: 'Original document', sourceWorksheet: 'Original worksheet', sourceLesson: 'Open the lesson',
    reveal: 'Show answer and solution', answer: 'Answer', solution: 'Solution',
    draft: {
      open: 'Open a draft', title: 'Worksheet drafts', save: 'Save draft', update: 'Save changes',
      copy: 'Save as new draft', close: 'Close', onBrowser: 'Drafts are stored in this browser.',
      exportFile: 'Export draft', importFile: 'Import draft',
      exported: 'Worksheet draft file created.', imported: 'Imported and saved a new worksheet draft.',
      share: 'Copy share link', shareField: 'Share link', shared: 'Share link copied.',
      qrDownload: 'Download QR code', qrCreating: 'Creating QR code…', qrReady: 'QR code PNG created.',
      qrError: 'Could not create the QR code. Try again.',
      qrTooLarge: 'This draft exceeds the capacity of one QR code. You can send the share link to open it.',
      copyManually: 'You can copy the link from the field below.',
      linkOpened: 'Worksheet opened from a share link.',
      linkInvalid: 'Could not open this worksheet. Check the share link and try again.',
      linkMissing: 'Some questions in this share link are unavailable in the current question bank.',
      fileInvalid: 'This file does not match the Lemonmath worksheet draft format.',
      fileVersion: 'This worksheet draft file version is not supported.',
      fileMissing: 'Some questions in this file are unavailable in the current question bank.',
      empty: 'You have no saved drafts yet.', untitled: 'Untitled worksheet',
      saved: 'Worksheet draft saved.', updated: 'Changes saved to the draft.', opened: 'Worksheet draft opened.',
      unavailable: 'This browser could not access saved drafts.',
      saveError: 'Could not save the draft. Try again.',
      missing: 'Some questions in this draft are no longer in the question bank. The draft is still saved.',
      invalid: 'Could not read this draft.',
      conflict: 'This draft was updated in another tab. You can use Save as new draft to keep your edits.'
    },
    student: {
      includeQr: 'Add a QR code for answers on Lemonmath',
      printHint: 'The student copy contains the questions and a QR code for their solutions.',
      qrCaption: 'Scan the QR code to see answers and solutions',
      jump: 'Go to question',
      invalid: 'Could not open the solutions for this worksheet. Scan the QR code again.',
      missing: 'Some questions from this worksheet could not be found in the question bank.'
    },
    suggest: {
      open: 'Worksheet suggestions', use: 'Use this set', chooseGrade: 'Choose a grade', choosePreset: 'Choose a question set',
      filters: 'Suggestions use the current lesson, question type, and difficulty filters.',
      count: '{count}/{limit} questions match', noQuestions: 'No matching questions',
      replace: 'This set will replace the {count} questions currently selected.',
      mode: 'How to build the worksheet', presets: 'Presets', custom: 'Custom', total: 'Total questions',
      templates: 'Saved templates', selectTemplate: 'Choose a template', saveAsTemplate: 'Save as a template',
      templateName: 'Template name', saveTemplate: 'Save template',
      invalidTemplateName: 'Enter a template name with 1 to {limit} characters.',
      templateExists: 'That template name is already in use. Enter another name.',
      templateSaved: 'Saved “{name}” in this browser.',
      templateMissing: 'This template could not be found in this browser.',
      templateUnavailable: 'Browser storage is unavailable for saving or opening templates.',
      exportTemplate: 'Export template', importTemplate: 'Import template', templateFile: 'JSON template file',
      shareTemplate: 'Share template', templateLink: 'Template share link',
      linkCopied: 'Copied the share link for “{name}”.',
      linkManual: 'Select and copy the URL in the template share link field.',
      linkInvalid: 'This template link is invalid or incomplete. Check the link and try again.',
      sharedTemplate: 'Shared template', filterLessons: 'Choose grade and lessons',
      returnToTemplate: 'After filtering, select Worksheet suggestions to use “{name}” again.',
      templateExported: 'Exported “{name}” as a JSON file.',
      templateImported: 'Imported “{name}”. Select Use this set to build from the current filters.',
      templateFileInvalid: 'This file is not a valid Lemonmath template or has an invalid allocation.',
      templateFileVersion: 'This template file version is unsupported.',
      templateConflict: '“{name}” already exists with a different allocation.',
      keepTemplate: 'Keep saved template', replaceTemplate: 'Replace with imported template',
      customHint: 'Blank fields show how many questions Lemonmath will pick. Enter 0 to exclude a type or level.',
      levelHint: 'Questions with several levels count at the highest level within the current filters.',
      available: '{count} available', maxTotal: 'Up to {limit} questions',
      poolSize: '{count} questions match the filters · Up to {limit} per worksheet',
      invalidTotal: 'Enter a whole number from 1 to {limit} for the total.',
      invalidQuota: 'Enter whole numbers from 0 to {limit} in the allocation fields.',
      sumOver: 'The {group} allocation adds up to {count}, above the total of {total}.',
      sumUnder: 'The {group} allocation adds up to {count}. Enter a total of {total} or leave a field blank for automatic allocation.',
      gap: 'The filters match {count} questions and the worksheet needs {total}.',
      quotaGap: '{label} has {count} matching questions and the worksheet needs {need}.',
      incompatible: 'The filtered questions cannot meet both allocations. Adjust the type or level counts or change the filters.',
      ready: 'All {count} questions can be selected with this allocation.',
      quick: {
        name: 'Quick review', detail: 'Up to {limit} recall and understanding questions',
        time: 'At the start of a review session or after a lesson', purpose: 'Revisit the basics and identify what needs more practice'
      },
      review: {
        name: 'Mixed review', detail: 'Up to {limit} questions across types and levels',
        time: 'After completing a topic or before a test', purpose: 'Practise different question types, from recall to application'
      },
      challenge: {
        name: 'Challenge', detail: 'Up to {limit} application and advanced application questions',
        time: 'After reviewing the basics', purpose: 'Practise reasoning and apply concepts to demanding problems'
      }
    },
    print: {
      open: 'Print worksheet / Save PDF', openAll: 'Print all / Save PDF',
      selectGallery: 'Select worksheet questions', finishGallery: 'Done selecting', createFromPicked: 'Create worksheet',
      pick: 'Add to worksheet', picked: '{count}/{limit} questions selected',
      reviewPicked: 'Selected questions', clearPicked: 'Deselect all',
      quick: 'Quick preview', quickQuestion: 'Preview question {number}', removeQuestion: 'Remove question {number}',
      moveLeft: 'Move question at position {number} left', moveRight: 'Move question at position {number} right',
      position: 'Position {number}', moveUp: 'Move question at position {number} up', moveDown: 'Move question at position {number} down',
      moved: 'Question moved to position {number} of {count}.',
      drag: 'Drag question at position {number} to reorder',
      dragHint: 'Hold and drag the six-dot handle to change the order.',
      limit: 'Choose up to {limit} questions from the results to print.',
      full: 'You have selected {limit} questions. Deselect one to add another.',
      heading: 'Create a revision worksheet', title: 'Worksheet title', time: 'When to use it', purpose: 'Revision goal',
      timeExample: 'The week before the end-of-term test',
      include: 'Include answers and solutions', answersHeading: 'Answers and solutions', cancel: 'Back', submit: 'Print or save PDF',
      includeQr: 'Add a sharing QR code at the end', qrCaption: 'Scan the QR code to reopen this worksheet on Lemonmath',
      qrTooLarge: 'This worksheet exceeds the capacity of one QR code. Shorten its details or clear the QR option to continue.',
      preview: 'Preview worksheet', edit: 'Edit worksheet',
      editPreview: 'Edit details and question order', questionOrder: 'Question order',
      previewVariants: 'Preview version',
      previewStudent: 'Student copy', previewTeacher: 'Teacher copy', previewConfigured: 'Use print settings',
      pdfDownloads: 'Worksheet downloads',
      exportStudent: 'Download student PDF',
      exportTeacher: 'Download teacher PDF',
      exportPair: 'Export both PDFs (ZIP)',
      exportPreparing: 'Preparing the download…',
      exportQuestions: 'Creating the question pages…',
      exportAnswers: 'Creating the answer and solution pages…',
      exportDone: 'The ZIP file contains the student and teacher PDFs.',
      exportPdfDone: 'The PDF is ready.',
      exportError: 'Could not download the file. Try again.',
      exportQrTooLarge: 'The worksheet exceeds the student QR code capacity. Shorten its details and try again.',
      defaultTitle: 'Maths revision worksheet', afterLesson: 'After the lesson on {lesson}', defaultTime: 'During a revision session',
      review: 'Consolidate understanding of {lesson}', defaultPurpose: 'Review the material in the filtered questions',
      lessonCount: '{count} lessons', afterLessons: 'After the selected lessons',
      reviewLessons: 'Consolidate understanding and practise problems on {lessons}',
      name: 'Name', className: 'Class', date: 'Date', question: 'Question'
    },
    noScript: 'Enable JavaScript to filter questions.', library: 'Browse the library', worksheets: 'Worksheets'
  }
};

function essayNumber(label) {
  const match = /^(?:Bài|Câu)\s+(\d+|[IVX]+)(?:\.(\d+))?/.exec(label);
  if (!match) return '';
  return [roman[match[1]] || match[1], match[2]].filter(Boolean).join('.');
}

const tex = {
  renderToString(value, { displayMode }) {
    const formula = value.replaceAll('\\mathrm{ƯCLN}', '\\text{ƯCLN}');
    return '<span class="tex"' + (displayMode ? ' data-d="1"' : '') + '>' + esc(formula) + '</span>';
  }
};

function markup(value, code, mathRenderer = tex, paddedInlineMath = false, breaks = false) {
  const html = render(value, { marked, katex: mathRenderer, lang: 'vi', paper: true, paddedInlineMath, breaks, stack: false,
    warn: (message) => { throw new Error(code + ' ' + message); }
  }).html.replace(/src="hinh\/([^"]+)"/g, (_, file) => {
    if (!/^[a-zA-Z0-9-]+\.(png|jpe?g|webp)$/.test(file)) throw new Error(`Tên hình không hợp lệ ${code}/${file}`);
    return `src="/d/assets/hinh/${code}/${file}"`;
  });
  if (/<(?:script|style|iframe|object|embed|link|meta|form|base)\b|<[^>]*\son[a-z]+\s*=|(?:href|src)\s*=\s*["']\s*(?:javascript|data):/i.test(html)) {
    throw new Error('Nội dung HTML cần kiểm tra trong ' + code);
  }
  return html;
}

function optionMarkup(value, code, mathRenderer, paddedInlineMath, breaks) {
  // A bare option such as "500." is a number with punctuation, which Markdown reads as an empty list.
  return markup(value.replace(/^(\s*\d+)([.)])(?=\s*$)/, '$1\\$2'), code, mathRenderer, paddedInlineMath, breaks);
}

function parseLabels(source) {
  const labels = new Map();
  for (const line of source.labels.trim().split('\n')) {
    const [marker, lesson, skill, rawLevels, extra] = line.split(' | ');
    const levels = rawLevels?.split(/\s+/);
    if (extra !== undefined || !marker || !lesson || !skill || !levels?.every((level) => LEVELS.includes(level)) || labels.has(marker)) {
      throw new Error(`Nhãn câu hỏi không hợp lệ ${source.code}/${line}`);
    }
    labels.set(marker, { marker, lesson, skill, levels });
  }
  return labels;
}

function paperQuestions(source, paper) {
  const { code } = source;
  const labels = parseLabels(source);
  const blocks = [...source.body.matchAll(/^:::(quiz|exercise)[ \t]*([^\n]*)\n([\s\S]*?)^:::[ \t]*$/gm)];
  const quiz = blocks.filter((block) => block[1] === 'quiz').flatMap((block) => parseQuiz(block[3]));
  const essays = blocks.filter((block) => block[1] === 'exercise');
  const questions = [];
  for (const [type, section] of Object.entries(sections)) {
    const items = quiz.filter((item) => item.type === type);
    const numbers = source.numbering?.[type] || items.map((_, index) => index + 1);
    if (numbers.length !== items.length) throw new Error(`Sai số câu in ${code}/${section}`);
    const printedMarkers = numbers.map((number) => `${section}.${number}`);
    const usesPrintedNumbers = printedMarkers.every((marker) => labels.has(marker));
    for (const [index, item] of items.entries()) {
      const marker = usesPrintedNumbers ? printedMarkers[index] : `${section}.${index + 1}`;
      const label = labels.get(marker);
      const number = numbers[index];
      if (!label || !item.q || !item.key || !item.expl || (type !== 'sa' && item.opts.length !== 4) ||
          !/^\d+[a-z]?$/.test(number) || (type === 'mc' && !/^[A-D]$/.test(item.key)) ||
          (type === 'tf' && !/^[TF]{4}$/.test(item.key))) {
        throw new Error(`Thiếu nội dung hoặc nhãn ${code}/${marker}`);
      }
      const answer = type === 'tf' ? [...item.key].map((value, i) => 'abcd'[i] + ') ' + (value === 'T' ? 'Đúng' : 'Sai')).join(' · ') : item.key;
      questions.push({ code, grade: paper.lop, type, title: `Câu ${number} · Phần ${section}`,
        anchor: `cau-${section.toLowerCase()}-${number}`, tags: [label], prompt: markup(item.q, code),
        options: item.opts.map((option) => optionMarkup(option, code)), answers: [answer], explanation: markup(item.expl, code) });
      labels.delete(marker);
    }
  }

  const groups = new Map(essays.map((block) => [essayNumber(block[2].trim()), { tags: [], answers: [] }]));
  if (groups.has('') || groups.size !== essays.length) throw new Error('Trùng hoặc thiếu tên bài tự luận trong ' + code);
  const findGroup = (marker) => {
    const key = essayNumber(marker);
    const group = groups.get(key) || groups.get(key.split('.')[0]);
    if (!group) throw new Error(`Không tìm thấy bài tự luận ${code}/${marker}`);
    return group;
  };
  for (const label of labels.values()) findGroup(label.marker).tags.push(label);
  for (const value of (source.writtenAnswers || '').split('\n').map((line) => line.trim()).filter(Boolean)) {
    findGroup(value).answers.push(value);
  }
  for (const [index, block] of essays.entries()) {
    const title = block[2].trim();
    const { tags, answers } = findGroup(title);
    const pieces = block[3].split(/^::(hint|solution)[ \t]*$/m);
    const solution = pieces.indexOf('solution');
    if (!tags.length || !answers.length || !pieces[0].trim() || solution < 0 || !pieces[solution + 1]?.trim()) {
      throw new Error(`Thiếu đề bài, đáp số hoặc lời giải ${code}/${title}`);
    }
    // Some printed short answers require a symbolic expression: they keep their place in Part III but are
    // self-checked, not filled into the 4 cells of the answer sheet.
    const shortNumber = /^Câu III\.(\d+)\b/.exec(title)?.[1];
    questions.push({ code, grade: paper.lop, type: 'tl',
      title: shortNumber ? `Câu ${shortNumber} · Phần III` : title, anchor: `tu-luan-${index + 1}`,
      tags: shortNumber ? tags.map((tag) => ({ ...tag, marker: `III.${shortNumber}` })) : tags,
      prompt: markup(pieces[0], code), options: [], answers, explanation: markup(pieces[solution + 1], code) });
  }
  return questions;
}

function solvedReview(question, { answer, solution }) {
  const { code } = question;
  if (!answer?.trim() || !solution?.trim()) {
    throw new Error(`Thiếu đáp án hoặc lời giải ${code}/${question.title}`);
  }
  return { ...question, answers: [answer], answerHtml: markup(answer, code), explanation: markup(solution, code) };
}

function reviewQuestions(exams, libraryByCode) {
  const outlines = [];
  for (const [code, entries] of Object.entries(review.outlines)) {
    const document = libraryByCode.get(code);
    if (document?.loai !== 'de-cuong' || !entries.length) throw new Error('Đề cương chưa khớp Thư viện: ' + code);

    const anchors = new Set();
    for (const entry of entries) {
      const { anchor, page, title, type, prompt, options = [], labels } = entry;
      const tags = [...parseLabels({ code, labels }).values()];
      const optionCount = options.length;
      const validOptions = type === 'tf' ? optionCount >= 1 && optionCount <= 4 : optionCount === (type === 'mc' ? 4 : 0);
      if (!/^[a-z0-9-]+$/.test(anchor) || anchors.has(anchor) || !Number.isInteger(page) || page < 1 ||
          ![...Object.keys(sections), 'tl'].includes(type) || !title?.trim() || !prompt?.trim() ||
          !validOptions || options.some((option) => !option.trim()) || !tags.length) {
        throw new Error(`Câu đề cương chưa hợp lệ ${code}/${anchor}`);
      }
      anchors.add(anchor);
      outlines.push(solvedReview({ code, grade: document.lop, type, title: `${title} · Trang ${page}`, anchor, tags,
        sourceHref: `/d/${code}#muc-luc`, prompt: markup(prompt, code), options: options.map((option) => optionMarkup(option, code)) }, entry));
    }
  }

  const byReference = new Map([...exams, ...outlines].map((row) => [`${row.code}#${row.anchor}`, row]));
  const worksheets = [];
  for (const [code, entries] of Object.entries(review.worksheets)) {
    const document = libraryByCode.get(code);
    if (document?.loai !== 'phieu-on-tap' || !entries.length) throw new Error('Phiếu ôn tập chưa khớp Thư viện: ' + code);

    for (const [index, entry] of entries.entries()) {
      const original = byReference.get(entry.ref);
      if (original?.grade !== document.lop) throw new Error(`Chưa khớp câu nguồn ${code}/${entry.ref}`);
      const number = index + 1;
      const anchor = `cau-${number}`;
      const { grade, type, tags, prompt, options } = original;
      worksheets.push(solvedReview({ code, grade, type, title: `Câu ${number} · Phiếu ôn tập`, anchor, tags,
        sourceHref: `/d/${code}#${anchor}`, prompt, options }, entry));
    }
  }
  return [...outlines, ...worksheets];
}

function challengeQuestions(libraryByCode) {
  const questions = [];
  for (const [code, entries] of Object.entries(review.challenges)) {
    const document = libraryByCode.get(code);
    if (document?.loai !== 'phieu-on-tap' || !entries.length) {
      throw new Error('Phiếu thử thách chưa khớp Thư viện: ' + code);
    }
    const grade = document.lop;
    const numbers = new Set();
    for (const entry of entries) {
      const { number, lesson, skill, title, prompt } = entry;
      if (!Number.isInteger(number) || number < 1 || numbers.has(number) || !lesson?.startsWith(`g${grade}/`) ||
          !skill?.trim() || !title?.trim() || !prompt?.trim()) {
        throw new Error(`Câu thử thách chưa hợp lệ ${code}/${number}`);
      }
      numbers.add(number);
      const tags = [{ marker: `Câu ${number} · Thử thách`, lesson, skill, levels: ['VDC'] }];
      questions.push(solvedReview({
        code, grade, type: 'tl', title, anchor: `thu-thach-${number}`, tags,
        prompt: markup(prompt, code), options: [],
        sourceHref: `/d/${code}#cau-${number}`, sourceKind: 'worksheet',
      }, entry));
    }
  }
  return questions;
}

function practicalQuestions(exams, libraryByCode) {
  const originalByRef = new Map(exams.map((q) => [`${q.code}#${q.anchor}`, q]));
  return Object.entries(practicalWorksheets).flatMap(([code, entries]) => {
    const worksheet = libraryByCode.get(code);
    if (worksheet?.loai !== 'phieu-on-tap' || !entries.length) {
      throw new Error('Phiếu bài toán thực tế chưa khớp Thư viện: ' + code);
    }
    return entries.map(({ ref, title, prompt, answer, solution, markers }, index) => {
      const original = originalByRef.get(ref);
      if (original?.grade !== worksheet.lop || !title?.trim()) {
        throw new Error(`Chưa khớp câu nguồn của phiếu thực tế ${code}/${ref}`);
      }
      const tags = markers ? original.tags.filter((tag) => markers.includes(tag.marker)) : original.tags;
      if (markers && (!tags.length || tags.length !== markers.length || !prompt?.trim() || !answer?.trim() || !solution?.trim())) {
        throw new Error(`Thiếu nội dung hoặc nhãn của ý đã chọn ${code}/${ref}`);
      }
      const anchor = `cau-${index + 1}`;
      const writtenAnswers = original.answers.map((value) =>
        value.replace(/^Bài (?:\d+|[IVX]+)(?:\.(\d+))?([a-z])?:\s*/, (_, part, letter) => {
          const marker = (part || '') + (letter || '');
          return marker ? marker + ') ' : '';
        }));
      return {
        ...original, code, anchor, title, tags, sourceHref: `/d/${code}#${anchor}`, sourceKind: 'worksheet',
        prompt: prompt ? markup(prompt, original.code) : original.prompt
          .replace(/^(<p>)(?:Câu \d+[a-z]?\. |Bài [IVX]+ trong đề in\. )/, '$1'),
        answers: answer ? [answer] : writtenAnswers,
        explanation: solution ? markup(solution, original.code) : original.explanation
          .replace(/\s*\([\d,]+ điểm\)/g, ''),
      };
    });
  });
}

function sourceQuestions({ documents, questions }, sourceKind, mathRenderer) {
  const used = new Set();
  return questions.map((entry) => {
    const { code, type, title, anchor, prompt, options, answer, solution, lesson, skill, levels, originalSource } = entry;
    const source = documents[code];
    const ref = code + '#' + anchor;
    const expectedOptions = type === 'mc' || type === 'tf' ? 4 : 0;
    const root = 'https://tai-lieu.lemonmath.com/';
    const gradeDir = source && 'lop-' + String(source.grade).padStart(2, '0') + '/';
    const sourcePath = source?.worksheet ? onlineWorksheetUrl('vi', source.worksheet) : sourceKind === 'archive'
      ? root + 'kho-de-thi/nguon-ngan-hang/' + gradeDir + code + (source?.href?.endsWith('/de-goc.pdf') ? '/de-goc.pdf' : '/de-goc.docx')
      : root + 'tai-lieu/' + gradeDir + 'phieu-bai-tap/2025-2026/' + code + '/lemonmath_L' + source?.grade + '_' + code + '_de.pdf';
    if (!source?.title?.trim() || !/^[a-z2-7]{6}$/.test(code) || source.href !== sourcePath ||
        !/^[a-z0-9-]+$/.test(anchor) || used.has(ref) || !title?.trim() ||
        !['mc', 'tf', 'sa', 'tl'].includes(type) || options.length !== expectedOptions ||
        options.some((item) => !item.trim()) || !prompt?.trim() || !solution?.trim() || !answer?.trim() ||
        !lesson.startsWith('g' + source.grade + '/') || !skill?.trim() ||
        !levels.length || levels.some((level) => !LEVELS.includes(level)) ||
        (type === 'mc' && !/^[A-D]$/.test(answer)) || (type === 'tf' && !/^[TF]{4}$/.test(answer))) {
      throw new Error('Câu trích từ tài liệu gốc chưa hợp lệ ' + ref);
    }
    used.add(ref);
    if (sourceKind === 'archive') {
      // Pictures from Word: <img … width="…"> where they stood in the line (a formula picture stays inside its
      // sentence, a figure alone on its line). A Markdown picture padded with blank lines made every picture a
      // paragraph of its own; a drawing group cut into many pictures showed as a column of pieces (12/2026).
      for (const text of [prompt, solution, answer, ...options]) {
        const problem = /!\[[^\]]*\]\(/.test(text) ? 'ảnh Markdown, hãy dùng <img src="…" alt="…" width="…">'
          : /<img\b(?![^>]*\swidth="\d+")[^>]*>/.test(text) ? 'ảnh thiếu width (rộng như trong Word, px)'
            : /(?:<img\b[^>]*>\s*){5,}/.test(text) ? '5 ảnh trở lên đứng liền nhau: hình ghép bị tách mảnh, hãy dựng lại thành một ảnh'
              : '';
        if (problem) throw new Error('Câu trích từ tài liệu gốc có hình chưa đúng (' + problem + ') ' + ref);
      }
    }
    const response = type === 'tf'
      ? [...answer].map((value, i) => 'abcd'[i] + ') ' + (value === 'T' ? 'Đúng' : 'Sai')).join(' · ')
      : answer;
    const paddedInlineMath = Boolean(source.worksheet);
    // Questions taken from Word files (sourceKind 'archive') keep one Word paragraph per line.
    const breaks = sourceKind === 'archive';
    return {
      code, grade: source.grade, type, title, anchor, tags: [{ marker: title, lesson, skill, levels }],
      prompt: markup(prompt, code, mathRenderer, paddedInlineMath, breaks),
      options: options.map((option) => optionMarkup(option, code, mathRenderer, paddedInlineMath, breaks)),
      answers: [response], answerHtml: type === 'sa' || type === 'tl' ? optionMarkup(response, code, mathRenderer, paddedInlineMath, breaks) : undefined,
      explanation: markup(solution, code, mathRenderer, paddedInlineMath, breaks), sourceHref: source.href + (source.worksheet ? '#' + anchor : ''), sourceKind, originalSource
    };
  });
}

function onlineWorksheetBank(sheet) {
  const code = sheet.ma;
  // Lemonmath's own papers: no source on the page or the file, but the bank still says where a question came from
  const credit = sheet.nguon_chan_trang === 'Lemonmath' ? 'Lemonmath' : onlineWorksheetCredit(sheet);
  return {
    documents: { [code]: { grade: sheet.lop, title: sheet.tieu_de, href: onlineWorksheetUrl('vi', sheet), worksheet: sheet } },
    questions: sheet.questions.map((question, index) => ({
      ...question, code, title: 'Câu ' + (index + 1), anchor: 'cau-' + (index + 1),
      originalSource: credit && question.sourceNumber ? credit + ' · Câu ' + question.sourceNumber : credit
    }))
  };
}

function renderOnlineWorksheet(sheet, lang = 'vi', bank, live) {
  const en = lang === 'en';
  if (en && bank?.language !== 'en') throw new Error('English worksheet needs the English question bank');
  // a question whose figure is missing is left out of the page too (numbers close up: Câu 1, 2, … by position)
  const questions = en ? bank.questions.filter((q) => q.code === sheet.ma).sort((a, b) => a.anchor.localeCompare(b.anchor, 'en', { numeric: true }))
    : sourceQuestions(onlineWorksheetBank(sheet), 'worksheet', require('katex')).filter((q) => !figureProblem(q)).map((q) => sheetReady(q, []));
  const optionColumns = new Map(sheet.questions.map((question, index) => ['cau-' + (index + 1), optCols(question.options)]));
  const credit = sheet.nguon_chan_trang === 'Lemonmath' ? '' : en ? questions[0]?.originalSource || '' : onlineWorksheetCredit(sheet);
  const sourceUrl = sheet.sourcePath ? dropboxDownloadUrl(sheet.sourcePath) : undefined;
  const groups = documentParts.group(questions);
  const questionLabel = en ? 'Question' : 'Câu';
  // "Làm bài" beside the Questions heading (build.js worksheetQuiz): the markable questions as a mini test on the page
  const liveBox = live ? live(questions) || {} : {};
  const solutions = `<h2 id="loi-giai">${en ? 'Answers and solutions' : 'Đáp án và lời giải'}</h2>
    ${groups.map(({ type, items }, at) => `<div class="library-paper-part"><h3 class="lm-doc-part">${documentParts.part(lang, type, items.length, undefined, at).title}</h3>
      ${items.map((q, i) => `<section data-question-type="${q.type}"><h4>${questionLabel} ${i + 1}.</h4><div><strong>${en ? 'Answer' : 'Đáp án'}</strong> ${q.answerHtml || esc(q.answers[0])}</div>${q.explanation}</section>`).join('')}</div>`).join('')}`;
  const html = `<div class="prose paper-prose online-worksheet" lang="${lang}">
    <p class="library-source-details">${en ? (sheet.sourcePath ? 'Digitised and edited by Lemonmath. ' : 'Questions and solutions by Lemonmath. ') : (sheet.sourcePath ? 'Số hoá và biên tập bởi Lemonmath. ' : 'Biên soạn và lời giải của Lemonmath. ')}${esc(en ? credit : sheet.nguon)}</p>
    ${credit ? `<p class="library-source-print">${en ? 'Source' : 'Nguồn'}: ${esc(credit)}</p>` : ''}
    ${sourceUrl ? `<p class="library-source-details"><a href="${esc(sourceUrl)}">${en ? 'Download the original document (Vietnamese)' : 'Tải tài liệu gốc'}</a></p>` : ''}
    ${liveBox.button ? `<div class="ow-head"><h2>${en ? 'Questions' : 'Đề bài'}</h2>${liveBox.button}</div>${liveBox.box}` : `<h2>${en ? 'Questions' : 'Đề bài'}</h2>`}
    ${groups.map(({ type, items }, at) => `<div class="library-paper-part">${documentParts.heading(lang, type, items.length, type === 'sa' && sheet.lop >= 6 ? documentParts.cellNote(lang) : undefined, at)}
      ${items.map((q, i) => `<section aria-labelledby="${q.anchor}" data-question-type="${q.type}"><h4 id="${q.anchor}">${questionLabel} ${i + 1}.</h4>
      ${q.prompt}${q.options.length ? `<ol type="${q.type === 'mc' ? 'A' : 'a'}" class="worksheet-choice-list${q.type === 'mc' ? ' columns-' + optionColumns.get(q.anchor) : ''}">${q.options.map((o) => `<li>${o}</li>`).join('')}</ol>` : ''}</section>`).join('')}</div>`).join('')}
    ${sheet.loai === 'phieu-on-tap' ? `<details class="box box-solution worksheet-answers">
      <summary>${en ? 'Show answers' : 'Xem đáp án'}</summary>
      <div class="box-body">${solutions}</div>
    </details>` : solutions}
  </div>`;
  return en ? html.replace(/<span class="tex"([^>]*)>([\s\S]*?)<\/span>/g, (_, attrs, tex) =>
    require('katex').renderToString(tex.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&'),
      { displayMode: attrs.includes('data-d'), throwOnError: false, trust: false })) : require('./plain-fractions.js').stackHtml(html, (tex) => require('katex').renderToString(tex, { throwOnError: false, strict: 'ignore' }));
}

function supplementQuestions(libraryByCode) {
  const refs = new Set();
  return worksheetSupplement.map((question) => {
    const { code, anchor, grade, sourceHref, prompt, explanation, answers, type, options, tags } = question;
    const ref = code + '#' + anchor;
    const source = libraryByCode.get(code);
    if (source?.loai !== 'phieu-on-tap' || grade !== source.lop || refs.has(ref) ||
        !/^(?:L[6-9]|PT8)-\d{2}$/.test(anchor) || sourceHref !== '/d/' + ref ||
        type !== 'tl' || options.length || !prompt?.trim() || !explanation?.trim() ||
        !answers.length || answers.some((answer) => !answer.trim()) ||
        !tags.length || tags.some((tag) => !tag.skill || !tag.lesson.startsWith('g' + grade + '/') ||
          !tag.levels.length || tag.levels.some((level) => !LEVELS.includes(level)))) {
      throw new Error('Câu hỏi bổ sung chưa khớp phiếu nguồn ' + ref);
    }
    refs.add(ref);
    return { ...question, prompt: markup(prompt, code), explanation: markup(explanation, code) };
  });
}

// Questions written inside lessons (:::quiz) also belong to the public bank (Thư viện plan, 26/11/2026: "trang Ngân hàng đọc gộp").
// They stay where they are in the lesson files; the bank only reads them. Same exclusions as the teacher bank in build.js.
const LESSON_CONTEXT = /câu (hỏi )?(trên|trước|\d)|(ở|nói|kể|nêu) trên|(bảng|hình|mẫu số liệu|dữ liệu|đề bài|bài toán) (ở )?(trên|trước)|previous|preceding|above|earlier|question \d|same (data|table|situation)/i;

function lessonQuestions(grades, contentDir = path.join(__dirname, '..', 'content', 'vi')) {
  const urls = new Map();
  for (const grade of grades) {
    for (const chapter of grade.chapters) {
      for (const lesson of chapter.lessons) urls.set(`${grade.n}/${lesson.id}`, `/vi/lop-${grade.n}/${chapter.id}/${lesson.id}/`);
    }
  }
  const questions = [];
  const titles = {};
  let skipped = 0;
  for (const grade of grades) {
    for (const chapter of grade.chapters) {
      for (const lesson of chapter.lessons) {
        const file = path.join(contentDir, `g${grade.n}`, lesson.id + '.md');
        if (!fs.existsSync(file)) continue;
        const text = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
        const front = /^---\n([\s\S]*?)\n---\n/.exec(text);
        if (front && /^type:\s*paper\s*$/m.test(front[1])) continue;
        // [text](lesson:id) points at another lesson of the same grade; keep the words, link when the lesson exists
        const links = (value) => value.replace(/\[([^\]]+)\]\(lesson:([a-z0-9-]+)\)/g, (_, words, id) =>
          urls.has(`${grade.n}/${id}`) ? `[${words}](${urls.get(`${grade.n}/${id}`)})` : words);
        const code = `bai-${grade.n}-${lesson.id}`;
        const rel = `g${grade.n}/${lesson.id}`;
        const href = urls.get(`${grade.n}/${lesson.id}`);
        let number = 0;
        for (const block of text.matchAll(/^:::quiz[ \t]*[^\n]*\n([\s\S]*?)^:::[ \t]*$/gm)) {
          for (const item of parseQuiz(block[1])) {
            number++;
            const { type, q, opts, key, expl, lv } = item;
            if (!key || !q || !expl || !lv.length || (type !== 'sa' && opts.length !== 4) || LESSON_CONTEXT.test(q) ||
                (type === 'mc' && !/^[A-D]$/.test(key)) || (type === 'tf' && (!/^[TF]{4}$/.test(key) || lv.length !== 4))) {
              skipped++;
              continue;
            }
            try {
              const answer = type === 'tf'
                ? [...key].map((value, i) => 'abcd'[i] + ') ' + (value === 'T' ? 'Đúng' : 'Sai')).join(' · ')
                : key;
              questions.push({
                code, grade: grade.n, type, title: `Câu ${number} · Bài học`, anchor: `cau-${number}`,
                tags: [{ marker: `Câu ${number}`, lesson: rel, skill: chapter.vi, levels: lv }],
                prompt: markup(links(q), code),
                options: opts.map((option) => optionMarkup(links(type === 'mc' ? option.replace(/\.\s*$/, '') : option), code)),
                answers: [answer], answerHtml: type === 'sa' ? optionMarkup(answer, code) : undefined,
                explanation: markup(links(expl), code), sourceHref: href, sourceKind: 'lesson'
              });
              titles[code] = `${lesson.vi} · Toán ${grade.n}`;
            } catch (error) {
              skipped++;
            }
          }
        }
      }
    }
  }
  return { questions, titles, skipped };
}

function lemonmathQuestions(grades) {
  const index = new Map();
  for (const grade of grades) {
    for (const chapter of grade.chapters) {
      for (const lesson of chapter.lessons) index.set(`g${grade.n}/${lesson.id}`, { grade: grade.n, chapter, lesson,
        href: `/vi/lop-${grade.n}/${chapter.id}/${lesson.id}/` });
    }
  }
  const questions = [];
  const titles = {};
  const used = new Set();
  for (const entry of lemonmathBank.questions) {
    const { pack, lesson: rel, no, dang, type, levels, vi } = entry;
    const where = index.get(rel);
    const code = where && `bai-${where.grade}-${where.lesson.id}`;
    const anchor = `nh-${String(pack).toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${String(no).padStart(2, '0')}`;
    let key = vi?.key || '';
    if (type === 'tf') key = key.replace(/Đ/g, 'T').replace(/S/g, 'F').replace(/[^TF]/g, '');
    // 'tl' (tự luận, 29/12/2026): an essay question; key is the expected answer, shown as the answer, with the full solution in expl
    if (!where || used.has(code + '#' + anchor) || !['mc', 'tf', 'sa', 'tl'].includes(type) || !vi?.q?.trim() || !vi.expl?.trim() ||
        !dang?.trim() || !Array.isArray(levels) || levels.length !== (type === 'tf' ? 4 : 1) || levels.some((l) => !LEVELS.includes(l)) ||
        (type !== 'sa' && type !== 'tl' && vi.opts.length !== 4) || (type === 'tl' && (vi.opts.length || !key.trim())) ||
        (type === 'mc' && !/^[A-D]$/.test(key)) || (type === 'tf' && !/^[TF]{4}$/.test(key))) {
      throw new Error('Câu Lemonmath chưa hợp lệ ' + pack + ' ' + rel + ' câu ' + no);
    }
    used.add(code + '#' + anchor);
    const answer = type === 'tf'
      ? [...key].map((value, i) => 'abcd'[i] + ') ' + (value === 'T' ? 'Đúng' : 'Sai')).join(' · ')
      : key;
    questions.push({
      code, grade: where.grade, type, title: `Câu ${no} · Lemonmath`, anchor,
      tags: [{ marker: `Câu ${no}`, lesson: rel, skill: dang, levels }],
      prompt: markup(vi.q, code),
      options: vi.opts.map((option) => optionMarkup(type === 'mc' ? option.replace(/\.\s*$/, '') : option, code)),
      answers: [answer], answerHtml: type === 'sa' || type === 'tl' ? optionMarkup(answer, code) : undefined,
      explanation: markup(vi.expl, code), sourceHref: where.href, sourceKind: 'lesson'
    });
    titles[code] = `${where.lesson.vi} · Toán ${where.grade}`;
  }
  return { questions, titles };
}

// Questions split from school revision outlines (đề cương) whose original file is not online, and the Lemonmath
// variants written next to them (08/12/2026, data/question-bank-decuong.json, tools in giao-viec/ngan-hang/de-cuong/).
// An original keeps the school's wording and credits the school (its document title); while the document has no
// "href", its link opens the lesson. A variant ("variant": true) is Lemonmath's own question: it is filed under its
// lesson like the questions written for the bank, so the teacher tools do not credit the school for it.
// Pictures: only figures drawn for these questions, /assets/img/ngan-hang/<name>.svg with a width.
const OUTLINE_IMG = /^<img src="\/assets\/img\/ngan-hang\/[a-z0-9-]+\.(?:svg|png|jpg)" alt="[^"<>]+" width="\d+">$/;

function outlineQuestions(grades, collection = outlineBank, math = tex) {
  const index = new Map();
  for (const grade of grades) {
    for (const chapter of grade.chapters) {
      for (const lesson of chapter.lessons) index.set(`g${grade.n}/${lesson.id}`, { grade: grade.n, lesson,
        href: `/vi/lop-${grade.n}/${chapter.id}/${lesson.id}/` });
    }
  }
  const used = new Set();
  const titles = {};
  const questions = collection.questions.map((entry) => {
    const { code, anchor, type, title, lesson, skill, levels, prompt, options = [], answer, solution, variant } = entry;
    const doc = collection.documents[code];
    const where = index.get(lesson);
    const ref = code + '#' + anchor;
    const expectedOptions = type === 'mc' || type === 'tf' ? 4 : 0;
    // grade 0: a document that covers several grades; each question takes the grade of its lesson
    if (!doc?.title?.trim() || !where || (doc.grade && where.grade !== doc.grade) || !/^[a-z2-7]{6}$/.test(code) ||
        !/^[a-z0-9-]+$/.test(anchor) || used.has(ref) || !title?.trim() || !['mc', 'tf', 'sa', 'tl'].includes(type) ||
        options.length !== expectedOptions || options.some((item) => !item.trim()) || !prompt?.trim() || !answer?.trim() ||
        !solution?.trim() || !skill?.trim() || !Array.isArray(levels) || levels.length !== (type === 'tf' ? 4 : 1) ||
        levels.some((level) => !LEVELS.includes(level)) || typeof variant !== 'boolean' ||
        (type === 'mc' && !/^[A-D]$/.test(answer)) || (type === 'tf' && !/^[TF]{4}$/.test(answer))) {
      throw new Error('Câu tách từ đề cương chưa hợp lệ ' + ref);
    }
    for (const text of [prompt, solution, answer, ...options]) {
      if (/!\[[^\]]*\]\(/.test(text) || (text.match(/<img\b[^>]*>/g) || []).some((tag) => !OUTLINE_IMG.test(tag))) {
        throw new Error('Câu tách từ đề cương có hình chưa đúng (chỉ dùng <img src="/assets/img/ngan-hang/….svg" alt="…" width="…">) ' + ref);
      }
    }
    used.add(ref);
    const owner = variant ? `bai-${where.grade}-${where.lesson.id}` : code;
    if (variant) titles[owner] = `${where.lesson.vi} · Toán ${where.grade}`;
    const response = type === 'tf'
      ? [...answer].map((value, i) => 'abcd'[i] + ') ' + (value === 'T' ? 'Đúng' : 'Sai')).join(' · ')
      : answer;
    return {
      code: owner, grade: where.grade, type, title, anchor, tags: [{ marker: title, lesson, skill, levels }],
      prompt: markup(prompt, owner, math), options: options.map((option) => optionMarkup(option, owner, math)),
      answers: [response], answerHtml: type === 'sa' || type === 'tl' ? optionMarkup(response, owner, math) : undefined,
      explanation: markup(solution, owner, math),
      sourceHref: !variant && doc.href ? doc.href : where.href,
      sourceKind: variant ? 'lesson' : doc.href ? 'archive' : 'outline',
      originalSource: variant ? 'Lemonmath · biến thể theo ' + doc.title : undefined
    };
  });
  return { questions, titles };
}

// Mỗi nhóm có tiền tố riêng để liên kết đến những câu đã xuất bản luôn giữ nguyên.
function generatedQuestions(grades) {
  const { publicationBatches } = require('./question-gen-publication.js');
  // levels checked by hand for each pattern (lesson|skill), 29/12/2026: the generator's level follows its batch, not the question
  const fixedLevels = require('../data/question-gen-levels.json').levels;
  const byLesson = publicationBatches(grades);
  const questions = [];
  const titles = {};
  for (const grade of grades) {
    for (const chapter of grade.chapters) {
      for (const lesson of chapter.lessons) {
        const rel = `g${grade.n}/${lesson.id}`;
        const code = `bai-${grade.n}-${lesson.id}`;
        const href = `/vi/lop-${grade.n}/${chapter.id}/${lesson.id}/`;
        for (const [prefix, , items] of byLesson.get(rel)) {
          items.forEach((item, i) => {
            const n = String(i + 1).padStart(2, '0');
            questions.push({
              code, grade: grade.n, type: item.type, title: `Câu ${i + 1} · Lemonmath`, anchor: `${prefix}-${n}`,
              tags: [{ marker: `Câu ${i + 1}`, lesson: rel, skill: item.dang, levels: [fixedLevels[rel + '|' + item.dang] || item.level] }],
              prompt: markup(item.q, code), options: item.opts.map((option) => optionMarkup(option, code)),
              answers: [item.type === 'tf' ? [...item.key].map((flag, at) =>
                'abcd'[at] + ') ' + (flag === 'T' ? 'Đúng' : 'Sai')).join(' · ') : item.key],
              answerHtml: item.type === 'sa' ? optionMarkup(item.key, code) : undefined,
              explanation: markup(item.expl, code), sourceHref: href, sourceKind: 'generated'
            });
            titles[code] = `${lesson.vi} · Toán ${grade.n}`;
          });
        }
      }
    }
  }
  return { questions, titles };
}

function gatherQuestionBank(grades) {
  const papers = Object.fromEntries(library.filter((row) => row.loai === 'de-thi').map((paper) => [paper.ma, paper]));
  const codes = new Set(sources.map((source) => source.code));
  if (sources.length !== codes.size || codes.size !== Object.keys(papers).length ||
      [...codes].some((code) => !/^[a-z2-7]{6}$/.test(code) || !Object.hasOwn(papers, code))) {
    throw new Error('Các đề trong Ngân hàng câu hỏi chưa khớp Thư viện');
  }
  const publishedLessons = new Map();
  for (const grade of grades) {
    for (const chapter of grade.chapters) {
      for (const lesson of chapter.lessons) {
        publishedLessons.set(`g${grade.n}/${lesson.id}`, { title: { vi: lesson.vi, en: lesson.en },
          links: { vi: `/vi/lop-${grade.n}/${chapter.id}/${lesson.id}/`, en: `/grade-${grade.n}/${chapter.id}/${lesson.id}/` } });
      }
    }
  }
  const exams = sources.flatMap((source) => paperQuestions(source, papers[source.code]));
  const libraryByCode = new Map([...library, ...onlineWorksheets].map((row) => [row.ma, row]));
  const fromLessons = lessonQuestions(grades);
  const fromLemonmath = lemonmathQuestions(grades);
  const online = onlineWorksheets.map(onlineWorksheetBank);
  const fromGenerator = generatedQuestions(grades);
  const fromOutlines = outlineQuestions(grades);
  Object.assign(fromLessons.titles, fromLemonmath.titles, fromGenerator.titles, fromOutlines.titles);
  const gathered = [...practicalQuestions(exams, libraryByCode), ...challengeQuestions(libraryByCode),
    ...exams, ...reviewQuestions(exams, libraryByCode),
    ...sourceQuestions(archive, 'archive'), ...sourceQuestions(package1300, 'worksheet'),
    ...supplementQuestions(libraryByCode), ...online.flatMap((bank) => sourceQuestions(bank, 'worksheet')),
    ...fromLessons.questions, ...fromLemonmath.questions, ...fromOutlines.questions, ...fromGenerator.questions]
    .sort((a, b) => a.grade - b.grade);
  return { gathered, publishedLessons, libraryByCode, fromLessons, fromLemonmath, fromOutlines };
}

/* Every picture of every gathered question (for the network check of figures, tools/figure-rules.js). */
const questionImages = (questions) => questions.flatMap((q) =>
  [q.prompt, ...q.options, q.explanation, q.answerHtml].flatMap(imageSources));

/* Grades 6–12: a short answer that does not fit the 4 cells of the answer sheet, or is rounded without saying to which
   place, becomes a self-checked question (tools/short-answer.js); the build log names it so that it can be rewritten. */
function sheetReady(question, selfChecked) {
  if (question.type !== 'sa' || question.grade < 6) return question;
  const why = shortAnswerProblem({ answer: question.answers[0], prompt: question.prompt, explanation: question.explanation });
  if (why) {
    selfChecked.push({ code: question.code, anchor: question.anchor, why });
    return { ...question, type: 'tl' };
  }
  const value = sheetNumber(question.answers[0]);
  return value === question.answers[0] ? question : { ...question, answers: [value, ...question.answers.slice(1)], answerHtml: esc(value) };
}

// A question whose figure is missing (named in the text but absent, or a picture that no longer exists) is taken
// out of the bank, and so out of the teacher tools built from it (09/12/2026, chủ dự án yêu cầu).
function finishQuestionBank({ gathered, publishedLessons, libraryByCode, fromLessons, fromLemonmath, fromOutlines }) {
  const questions = [], missingFigures = [], selfChecked = [];
  for (const question of gathered) {
    if (excludedQuestions.has(question.code + '#' + question.anchor) ||
        (!reviewedParameterM.has(question.code + '#' + question.anchor) &&
         asksForParameterM(question.prompt + ' ' + question.options.join(' ')))) continue;
    const why = figureProblem(question);
    if (why) missingFigures.push({ code: question.code, anchor: question.anchor, sourceKind: question.sourceKind || '', why });
    else questions.push(sheetReady(question, selfChecked));
  }
  const lessons = {};
  for (const question of questions) {
    if (!question.answerHtml && question.answers.some((answer) => answer.includes('$'))) {
      const answers = question.answers.map((answer) => optionMarkup(answer, question.code));
      question.answerHtml = answers.length > 1
        ? `<ul>${answers.map((answer) => `<li>${answer}</li>`).join('')}</ul>`
        : answers[0];
    }
    for (const tag of question.tags) {
      const lesson = publishedLessons.get(tag.lesson);
      if (!lesson) throw new Error(`Mã bài học chưa xuất bản ${question.code}/${tag.lesson}`);
      lessons[tag.lesson] = lesson;
    }
  }
  const titles = Object.fromEntries([...new Set(questions.map((row) => row.code))]
    .map((code) => [code, fromLessons.titles[code] || libraryByCode.get(code)?.tieu_de ||
      archive.documents[code]?.title || outlineBank.documents[code]?.title || package1300.documents[code].title]));
  const counts = {
    papers: new Set(questions.filter((row) => !['lesson', 'generated'].includes(row.sourceKind)).map((row) => row.code)).size,
    lessons: Object.keys(fromLessons.titles).length, questions: questions.length, lemonmath: fromLemonmath.questions.length,
    outlines: fromOutlines.questions.length, generated: questions.filter((row) => row.sourceKind === 'generated').length, skippedLessonQuestions: fromLessons.skipped,
    missingFigures: missingFigures.length
  };
  return { papers: titles, questions, lessons, counts, missingFigures, selfChecked, unchecked: uncheckedImages(questions).size };
}

/* Synchronous: pictures elsewhere count as found unless an earlier network check of this build said otherwise. */
const buildQuestionBank = (grades) => finishQuestionBank(gatherQuestionBank(grades));

// Source worksheets retain some questions deliberately excluded from standalone
// practice. Translate those too, without adding them back to the public bank.
function translationSource(bank) {
  const seen = new Set(bank.questions.map(q => q.code + '#' + q.anchor));
  const extra = onlineWorksheets.flatMap(sheet => sourceQuestions(onlineWorksheetBank(sheet), 'worksheet'))
    .filter(q => !figureProblem(q) && !seen.has(q.code + '#' + q.anchor))
    .map(q => sheetReady(q, bank.selfChecked || []));
  return { ...bank, papers: { ...bank.papers, ...Object.fromEntries(onlineWorksheets.map(s => [s.ma, s.tieu_de])) },
    questions: [...bank.questions, ...extra] };
}

async function prepareQuestionBank(grades) {
  const gathered = gatherQuestionBank(grades);
  const images = await checkImages(questionImages(gathered.gathered));
  console.log(`Hình trong ngân hàng câu hỏi: hỏi mạng ${images.checked} hình, ${images.remembered} hình đã kiểm trong những ngày qua.`);
  return finishQuestionBank(gathered);
}

const QUESTION_PART_BYTES = 4 * 1024 * 1024;

async function writeQuestionBank(out, grades, lang = 'vi', original) {
  const source = original || await prepareQuestionBank(grades);
  const bank = lang === 'en' && source.language !== 'en' ? require('./question-bank-english').localize(source) : source;
  const dataName = lang === 'en' ? 'question-bank-data-en' : 'question-bank-data';
  const { missingFigures, selfChecked, unchecked, ...listed } = bank;   // these lists are for the build log only
  // variation tables and graphs 1/3 smaller (tools/fn-figures.js), before the part names are hashed from their content
  const shown = require('./fn-figures.js').markJson(listed, { roots: [out, path.resolve(__dirname, '..')] });
  const assets = path.join(out, 'assets');
  const data = JSON.stringify(shown);
  if (Buffer.byteLength(data) <= 8 * 1024 * 1024) {
    fs.writeFileSync(path.join(assets, dataName + '.json'), data);
  } else {
    // Parts of up to ~4 MB (about 3.000 questions), not 500 questions each: the page loads every part anyway, and
    // 207 small parts for the two languages cost the site files under the Workers 20.000-file limit (19/12/2026).
    const { questions, ...index } = shown;
    const questionFiles = [];
    const writePart = (rows) => {
      const group = JSON.stringify(rows);
      const digest = createHash('sha256').update(group).digest('hex').slice(0, 16);
      const filename = dataName + '-' + digest + '.json';
      fs.writeFileSync(path.join(assets, filename), group);
      questionFiles.push(filename);
    };
    let rows = [], bytes = 2;
    for (const question of questions) {
      const size = Buffer.byteLength(JSON.stringify(question)) + 1;
      if (rows.length && bytes + size > QUESTION_PART_BYTES) { writePart(rows); rows = []; bytes = 2; }
      rows.push(question);
      bytes += size;
    }
    if (rows.length) writePart(rows);
    fs.writeFileSync(path.join(assets, dataName + '.json'), JSON.stringify({ ...index, questionFiles }));
  }
  fs.copyFileSync(path.join(__dirname, 'question-bank-client.js'), path.join(assets, 'question-bank.js'));
  fs.copyFileSync(path.join(__dirname, 'question-bank.css'), path.join(assets, 'question-bank.css'));
  fs.writeFileSync(path.join(assets, 'question-bank-qr.js'), browserQrcode());
  fs.copyFileSync(path.join(__dirname, 'question-bank-pdf.mjs'), path.join(assets, 'question-bank-pdf.js'));
  return bank;
}

function renderQuestionBank(lang, bank, dataUrl, libraryUrl, imageProxy = '') {
  const T = questionBankText[lang];
  const grades = [...new Set(bank.questions.map((row) => row.grade))].sort((a, b) => a - b);
  const option = (value, title) => `<option value="${esc(value)}">${esc(title)}</option>`;
  const options = (values) => option('', T.all) + values.map(([value, text]) => option(value, text)).join('');
  const suggestOptions = Object.entries(worksheetPresets).map(([key, { count, levels }]) => {
    const preset = T.suggest[key];
    return `<label class="qb-suggest-option">
      <input type="radio" name="preset" value="${key}" data-limit="${count}" data-levels="${levels.join(',')}"${key === 'review' ? ' checked' : ''}>
      <span><strong>${esc(preset.name)}</strong><small>${esc(preset.detail.replace('{limit}', count))}</small>
      <small data-qb-suggest-count hidden></small></span>
    </label>`;
  }).join('');
  const quotaFields = (dimension, label, entries) => `<fieldset class="qb-suggest-quota">
    <legend>${esc(label)}</legend>
    ${Object.entries(entries).map(([key, caption]) => {
      const hintId = `qb-quota-${dimension}-${key}-available`;
      return `<label>
        <span>${esc(caption)}<small id="${hintId}" data-qb-quota-available hidden></small></span>
        <input type="number" inputmode="numeric" min="0" max="${printLimit}" step="1" placeholder="–"
          data-qb-quota-${dimension}="${key}" aria-label="${esc(caption)}" aria-describedby="${hintId}">
      </label>`;
    }).join('')}
  </fieldset>`;
  return `<div data-question-bank="${esc(dataUrl)}" data-text="${esc(JSON.stringify(T))}" data-print-limit="${printLimit}" data-pdf-image-proxy="${esc(imageProxy)}">
  <div data-qb-bank-view>
  <header class="gradehead"><div><h1>${esc(T.title)}</h1><p class="lead">${esc(T.lead(bank.counts.papers, bank.counts.lessons))}</p>
  <p class="hero-actions"><a class="btn btn-ghost" href="${esc(libraryUrl + '?loai=phieu-on-tap')}">${esc(T.worksheets)}</a></p></div>
  ${mascot({ cls: 'grade-mascot', mood: 'happy' })}</header>
  <noscript><p class="soon-note">${esc(T.noScript)} <a href="${esc(libraryUrl)}">${esc(T.library)}</a></p></noscript>
  <section class="qb">
    <form class="qb-filters tool" hidden>
      <label>${esc(T.grade)} <select name="lop" aria-controls="qb-results">${options(grades.map((n) => [n, `${T.grade} ${n}`]))}</select></label>
      ${bank.books ? `<label>${lang === "en" ? "Book" : "Sách"} <select name="sach" aria-controls="qb-results">${option('', T.all)}${option('all', lang === 'en' ? 'All questions from books' : 'Tất cả câu theo sách')}${bank.books.map(b => `<option value="${esc(b.id)}" data-grade="${b.grade}">${esc(b.name)}</option>`).join('')}</select></label>` : ''}
      <label class="qb-lesson">${esc(T.lesson)} <select name="bai" aria-controls="qb-results">${option('', T.all)}</select></label>
      <label>${esc(T.type)} <select name="dang" aria-controls="qb-results">${options(Object.entries(T.types))}</select></label>
      <label>${esc(T.level)} <select name="muc" aria-controls="qb-results">${options(Object.entries(T.levels))}</select></label>
      <div class="qb-filter-actions">
        <label class="qb-latest" hidden><input type="checkbox" name="moi" value="1" aria-controls="qb-results"> ${lang === 'vi' ? 'Chỉ xem câu vừa bổ sung' : 'Only recently added questions'}</label>
        <button class="btn btn-ghost" type="button" data-qb-clear>${esc(T.clear)}</button>
        <button class="btn btn-ghost" type="button" data-qb-open-drafts aria-haspopup="dialog">${esc(T.draft.open)}</button>
      </div>
    </form>
    <div class="qb-toolbar">
      <p class="qb-status" role="status" data-qb-status hidden></p>
      <p class="qb-status" role="status" data-qb-shared-draft-status hidden></p>
      <p class="qb-pick-count" role="status" data-qb-picked-count hidden></p>
      <button class="btn btn-ghost" type="button" data-qb-pick-gallery aria-pressed="false" aria-controls="qb-results" hidden>${esc(T.print.selectGallery)}</button>
      <button class="btn btn-ghost" type="button" data-qb-suggest aria-haspopup="dialog" hidden>${esc(T.suggest.open)}</button>
      <button class="btn" type="button" data-qb-print aria-haspopup="dialog" hidden>${esc(T.print.open)}</button>
      <button class="btn btn-ghost" type="button" data-qb-review-picked aria-pressed="false" aria-controls="qb-results" hidden>${esc(T.print.reviewPicked)}</button>
      <button class="btn btn-ghost" type="button" data-qb-clear-picked hidden>${esc(T.print.clearPicked)}</button>
      <p class="qb-status" data-qb-print-limit hidden>${esc(T.print.limit.replace('{limit}', printLimit))}</p>
      <p class="qb-status" data-qb-drag-hint hidden>${esc(T.print.dragHint)}</p>
    </div>
    <p class="sr" role="status" data-qb-order-status></p>
    <button class="btn btn-ghost" type="button" data-qb-retry hidden>${esc(T.retry)}</button>
    <div id="qb-results"></div>
    <button class="btn btn-ghost qb-more" type="button" data-qb-more aria-controls="qb-results" hidden>${esc(T.more)}</button>
    <section class="qb-selection-tray" data-qb-selection-tray aria-labelledby="qb-tray-title" hidden>
      <div class="qb-tray-inner">
        <header class="qb-tray-head">
          <h2 id="qb-tray-title">${esc(T.print.reviewPicked)} <span data-qb-tray-count></span></h2>
          <button class="btn" type="button" data-qb-tray-create aria-haspopup="dialog">${esc(T.print.createFromPicked)}</button>
        </header>
        <ol class="qb-tray-list" data-qb-tray-list aria-labelledby="qb-tray-title"></ol>
      </div>
    </section>
    <dialog class="qb-quick-dialog" aria-labelledby="qb-quick-title">
      <header class="qb-quick-head">
        <h2 id="qb-quick-title"></h2>
        <form method="dialog"><button class="btn btn-ghost" type="submit" autofocus>${esc(T.draft.close)}</button></form>
      </header>
      <div class="qb-quick-body" data-qb-quick-body></div>
    </dialog>
    <dialog class="qb-suggest-dialog" aria-labelledby="qb-suggest-title">
      <form>
        <div class="qb-suggest-body">
          <h2 id="qb-suggest-title">${esc(T.suggest.open)}</h2>
          <section class="qb-shared-template" data-qb-shared-template hidden>
            <span>${esc(T.suggest.sharedTemplate)}</span>
            <strong data-qb-shared-template-name></strong>
            <span data-qb-shared-filters></span>
            <button class="btn btn-ghost" type="button" data-qb-template-filters>${esc(T.suggest.filterLessons)}</button>
          </section>
          <p class="qb-status">${esc(T.suggest.filters)}</p>
          <label class="qb-suggest-grade">${esc(T.grade)}
            <select name="grade" required autofocus></select>
          </label>
          <fieldset class="qb-suggest-modes">
            <legend class="sr">${esc(T.suggest.mode)}</legend>
            <label><input class="sr" type="radio" name="suggestMode" value="presets" checked>${esc(T.suggest.presets)}</label>
            <label><input class="sr" type="radio" name="suggestMode" value="custom">${esc(T.suggest.custom)}</label>
          </fieldset>
          <label class="qb-suggest-template-picker" hidden>
            <span id="qb-suggest-templates-label">${esc(T.suggest.templates)}</span>
            <select data-qb-suggest-template aria-labelledby="qb-suggest-templates-label"></select>
          </label>
          <div class="qb-template-transfer">
            <button class="btn btn-ghost" type="button" data-qb-suggest-import-template>${esc(T.suggest.importTemplate)}</button>
            <button class="btn btn-ghost" type="button" data-qb-suggest-export-template disabled>${esc(T.suggest.exportTemplate)}</button>
            <button class="btn btn-ghost" type="button" data-qb-share-template disabled>${esc(T.suggest.shareTemplate)}</button>
            <input type="file" data-qb-suggest-template-file accept=".json,application/json" aria-label="${esc(T.suggest.templateFile)}" hidden>
          </div>
          <label class="qb-draft-share" data-qb-template-link hidden>
            ${esc(T.suggest.templateLink)}
            <input type="url" data-qb-template-link-url readonly>
            <span class="qb-status" data-qb-template-link-status role="status"></span>
          </label>
          <fieldset data-qb-suggest-presets>
            <legend class="sr">${esc(T.suggest.choosePreset)}</legend>
            ${suggestOptions}
          </fieldset>
          <fieldset class="qb-suggest-custom" data-qb-suggest-custom hidden disabled>
            <legend class="sr">${esc(T.suggest.custom)}</legend>
            <label class="qb-suggest-total">
              <span>${esc(T.suggest.total)} <small id="qb-suggest-pool-size" data-qb-suggest-pool-size hidden></small></span>
              <input type="number" name="questionCount" inputmode="numeric" min="1" max="${printLimit}" step="1" value="${worksheetPresets.review.count}"
                aria-describedby="qb-suggest-pool-size" required>
            </label>
            <p class="qb-suggest-hint">${esc(T.suggest.customHint)}</p>
            <div class="qb-suggest-quotas">
              ${quotaFields('type', T.type, T.types)}
              ${quotaFields('level', T.level, T.levels)}
            </div>
            <p class="qb-suggest-hint">${esc(T.suggest.levelHint)}</p>
            <details class="qb-suggest-template-save" data-qb-suggest-template-save>
              <summary>${esc(T.suggest.saveAsTemplate)}</summary>
              <div class="qb-suggest-template-name">
                <label>${esc(T.suggest.templateName)}
                  <input type="text" form="qb-suggest-template-form" name="templateName" maxlength="80" autocomplete="off">
                </label>
                <button class="btn btn-ghost" type="submit" form="qb-suggest-template-form">${esc(T.suggest.saveTemplate)}</button>
              </div>
            </details>
          </fieldset>
        </div>
        <div class="qb-suggest-footer">
          <p class="qb-status" role="status" data-qb-suggest-feedback hidden></p>
          <p class="qb-status" role="status" data-qb-suggest-template-feedback hidden></p>
          <div class="qb-print-actions qb-template-conflict" data-qb-suggest-template-conflict hidden>
            <button class="btn btn-ghost" type="button" data-qb-suggest-template-keep>${esc(T.suggest.keepTemplate)}</button>
            <button class="btn btn-ghost" type="button" data-qb-suggest-template-replace>${esc(T.suggest.replaceTemplate)}</button>
          </div>
          <p class="qb-status" data-qb-suggest-replace hidden></p>
          <div class="qb-print-actions">
            <button class="btn btn-ghost" type="button" data-qb-suggest-close>${esc(T.print.cancel)}</button>
            <button class="btn" type="submit" data-qb-suggest-apply disabled>${esc(T.suggest.use)}</button>
          </div>
        </div>
      </form>
      <form id="qb-suggest-template-form" method="dialog" novalidate hidden></form>
    </dialog>
    <dialog class="qb-print-dialog" aria-labelledby="qb-print-title">
      <form class="qb-print-form">
        <h2 id="qb-print-title">${esc(T.print.heading)}</h2>
        <p data-qb-print-count></p>
        <label>${esc(T.print.title)} <input name="title" type="text" maxlength="180" required autofocus></label>
        <input name="time" type="hidden">
        <input name="purpose" type="hidden">
        <div data-qb-document-settings></div>
        <label class="qb-print-include"><input name="solutions" type="checkbox"> ${esc(T.print.include)}</label>
        <label class="qb-print-include"><input name="shareQr" type="checkbox"> ${esc(T.print.includeQr)}</label>
        <label class="qb-print-include"><input name="studentQr" type="checkbox" aria-describedby="qb-student-print-hint"> ${esc(T.student.includeQr)}</label>
        <p id="qb-student-print-hint" class="qb-status" hidden>${esc(T.student.printHint)}</p>
        <p class="qb-status" role="status" data-qb-draft-feedback hidden></p>
        <div class="qb-print-actions">
          <button class="btn btn-ghost" type="button" data-qb-print-cancel>${esc(T.print.cancel)}</button>
          <button class="btn btn-ghost" type="button" data-qb-save-draft>${esc(T.draft.save)}</button>
          <button class="btn btn-ghost" type="button" data-qb-save-draft="copy" hidden>${esc(T.draft.copy)}</button>
          <button class="btn" type="submit">${esc(T.print.preview)}</button>
        </div>
      </form>
      <section class="qb-preview" data-qb-preview hidden>
        <header class="qb-preview-bar">
          <h2 id="qb-preview-title" tabindex="-1">${esc(T.print.preview)}</h2>
          <div class="qb-print-actions">
            <button class="btn btn-ghost" type="button" data-qb-preview-back>${esc(T.print.edit)}</button>
            <button class="btn btn-ghost" type="button" data-qb-save-draft>${esc(T.draft.save)}</button>
            <button class="btn" type="button" data-qb-preview-print>${esc(T.print.submit)}</button>
          </div>
          <div class="qb-preview-variants" role="group" aria-label="${esc(T.print.previewVariants)}" data-qb-preview-variants hidden>
            <button class="btn btn-ghost" type="button" data-qb-preview-variant="student" aria-controls="qb-preview-sheet" aria-pressed="false">${esc(T.print.previewStudent)}</button>
            <button class="btn btn-ghost" type="button" data-qb-preview-variant="teacher" aria-controls="qb-preview-sheet" aria-pressed="false">${esc(T.print.previewTeacher)}</button>
            <button class="btn btn-ghost" type="button" data-qb-preview-variant="configured" aria-controls="qb-preview-sheet" aria-pressed="false">${esc(T.print.previewConfigured)}</button>
          </div>
          <p class="qb-status" role="status" data-qb-preview-variant-status hidden></p>
          <div class="qb-print-actions qb-preview-exports" role="group" aria-label="${esc(T.print.pdfDownloads)}">
            <button class="btn btn-ghost" type="button" data-qb-export-pdf="student">${esc(T.print.exportStudent)}</button>
            <button class="btn btn-ghost" type="button" data-qb-export-pdf="teacher">${esc(T.print.exportTeacher)}</button>
            <button class="btn btn-ghost" type="button" data-qb-export-pdf-pair>${esc(T.print.exportPair)}</button>
            <button class="btn btn-ghost" type="button" data-qb-export-word>${lang === 'vi' ? 'Tải Word (.docx)' : 'Download Word (.docx)'}</button>
          </div>
          <p class="qb-status" role="status" data-qb-draft-feedback hidden></p>
        </header>
        <div class="qb-preview-content" data-qb-preview-scroll tabindex="0" role="region" aria-labelledby="qb-preview-title">
          <details class="qb-preview-editor" data-qb-preview-editor hidden>
            <summary>${esc(T.print.editPreview)}</summary>
            <div class="qb-preview-info">
              <label>${esc(T.print.title)} <input type="text" data-qb-preview-field="title" maxlength="180"></label>
            </div>
            <ol class="qb-preview-order" data-qb-preview-order aria-label="${esc(T.print.questionOrder)}"></ol>
            <p class="sr" data-qb-preview-order-status role="status"></p>
          </details>
          <div id="qb-preview-sheet" data-qb-preview-sheet></div>
        </div>
      </section>
    </dialog>
    <dialog class="qb-drafts-dialog" aria-labelledby="qb-drafts-title">
      <div class="qb-drafts-head">
        <h2 id="qb-drafts-title">${esc(T.draft.title)}</h2>
        <button class="btn btn-ghost" type="button" data-qb-import-draft>${esc(T.draft.importFile)}</button>
        <input type="file" accept=".json,application/json" data-qb-draft-file aria-label="${esc(T.draft.importFile)}" hidden>
      </div>
      <p class="qb-status">${esc(T.draft.onBrowser)}</p>
      <p class="qb-status" role="status" data-qb-draft-feedback hidden></p>
      <label class="qb-draft-share" data-qb-draft-share hidden>
        ${esc(T.draft.shareField)}
        <input type="url" data-qb-draft-share-url readonly>
      </label>
      <ul data-qb-draft-list class="qb-draft-list"></ul>
      <div class="qb-print-actions">
        <button class="btn btn-ghost" type="button" data-qb-close-drafts>${esc(T.draft.close)}</button>
      </div>
    </dialog>
  </section>
  </div>
  <section class="qb-student-solutions" data-qb-student-solutions aria-labelledby="qb-student-title" hidden>
    <header class="gradehead qb-student-head">
      <h1 id="qb-student-title" tabindex="-1">${esc(T.print.answersHeading)}</h1>
      <div data-qb-student-info></div>
    </header>
    <p class="qb-status" role="status" data-qb-student-status hidden></p>
    <button class="btn btn-ghost" type="button" data-qb-student-retry hidden>${esc(T.retry)}</button>
    <div data-qb-student-answers></div>
    <a class="btn btn-ghost qb-student-back" href="./">${esc(T.title)}</a>
  </section>
</div>`;
}

// Keep the first occurrence in publication order, just as the test builder does.
// Preserve the other records for drafts saved with their original source IDs.
function lessonQuiz(q) {
  return q.sourceKind === 'lesson' && /^cau-\d+$/.test(q.anchor);
}
const lessonQuizIds = bank => new Set(bank.questions.filter(lessonQuiz).map(q => q.tags[0].lesson + '#' + q.anchor));
function selectionKey(q) {
  if (q.sourceKind === 'book') return 'book:' + q.anchor;
  if (lessonQuiz(q)) return q.code + '#' + q.anchor;
  return q.teacherKey || require('./question-bank-english').teacherKey(q);
}
function distinctSchoolBank(bank) {
  const seen = new Set(), questions = [], draftCopies = [];
  for (const q of bank.questions) {
    const key = selectionKey(q);
    if (seen.has(key)) {
      draftCopies.push(q);
      continue;
    }
    // Exam papers can cover earlier years. Use the same grade as the
    // first lesson in the teacher tree, preserving the source and key.
    const grade = Number(/^g(\d+)\//.exec(q.tags[0].lesson)?.[1]);
    if (!grade) throw Error('Invalid lesson: ' + q.tags[0].lesson);
    questions.push(grade === q.grade ? q : { ...q, grade, teacherKey: key });
    seen.add(key);
  }
  return { ...bank, questions, draftCopies, counts: { ...bank.counts, questions: questions.length } };
}

/* The bank's questions for the teachers' test builder (Góc giáo viên, Vietnamese page; tools/build.js writeBank):
   one compact item per question, grouped by the lesson of its first label, in the same shape as the lessons'
   own questions (y type, q stem, o options, k key, e explanation, v level, c option columns, x keep A–D in place)
   plus a = the answer as HTML (short answer, essay), t = a short title, sk = the skill, s = the source document code,
   h = a link to the question in its document, m = 1 for Lemonmath's own questions (written for the bank or generated),
   g = 1 for generated questions,
   nl = 1 when a live class test cannot mark it (a short answer that is
   not a number). A question met twice (an exam question copied into a revision sheet) is kept once; the lessons'
   own :::quiz questions are left out, the builder reads them from bank/<grade>.json. */
function teacherBankItems(bank, fixed) {
  const untex = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
  const plain = (html) => String(html)
    .replace(/<span class="tex"[^>]*>([\s\S]*?)<\/span>/g, (_, t) => '$' + untex(t) + '$')
    .replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
  const unwrap = (html) => {
    const h = String(html).trim();
    return /^<p>[\s\S]*<\/p>$/.test(h) && h.indexOf('<p>', 3) === -1 ? h.slice(3, -4).trim() : h;
  };
  const top = (levels) => levels.reduce((best, l) => LEVELS.indexOf(l) > LEVELS.indexOf(best) ? l : best, '');
  const seen = new Set();
  const byLesson = new Map();
  let skipped = 0;
  for (const original of bank.questions) {
    const q = original.sourceKind === 'book' ? require('./book-questions').forTest(original, markup, optionMarkup) : original;
    // a lesson's own :::quiz question (lessonQuestions, anchor cau-N): the builder already has it from bank/<grade>.json;
    // the questions Lemonmath writes for the bank (lemonmathQuestions, anchor nh-…) are not in the lessons, so they stay
    if (lessonQuiz(q)) continue;
    const opts = q.options.map((o) => plain(o));
    // Generated questions may differ by their diagram and be used in more than
    // one lesson. A question in one lesson must not hide it from another.
    const twin = selectionKey(q);
    if (seen.has(twin)) continue;
    const row = { y: q.type, q: q.prompt.trim(), e: (q.explanation || '').trim() };
    const levels = q.tags.flatMap((tag) => tag.levels);
    if (q.type === 'mc') {
      const key = /^([A-D])(?:$|\s*[—–:.)-])/.exec(q.answers[0].trim());   // "C" or "C — Hình 3"
      if (q.options.length !== 4 || !key) { skipped++; continue; }
      row.o = q.options.map((o) => unwrap(o).replace(/\.\s*$/, ''));
      row.k = key[1];
      row.c = optCols(opts.map((o) => o.replace(/\.\s*$/, '')));
      if (opts.some((o) => fixed.test(o))) row.x = 1;
    } else if (q.type === 'tf') {
      const said = q.answers.join(' '), marks = said.match(/Đúng|Sai|True|False/g) || (/^[TF]{4}$/.test(said) ? [...said].map((m) => m === 'T' ? 'True' : 'False') : /^(?:[a-d]\)\s*[ĐS]\.?\s*){4}$/.test(said) ? said.match(/[ĐS](?=\.?(\s|$))/g).map((m) => m === 'Đ' ? 'Đúng' : 'Sai') : []);
      if (q.options.length !== 4 || marks.length !== 4) { skipped++; continue; }
      row.o = q.options.map(unwrap);
      row.k = marks.map((m) => m === 'Đúng' || m === 'True' ? 'T' : 'F').join('');
    } else {
      const raw = q.answers[0].trim().replace(/^\$([^$]*)\$\.?$/, '$1').replace(/\{,\}/g, ',').replace(/[−–]/g, '-')
        .replace(/\.$/, '').replace(/\s+/g, '');
      if (q.type === 'sa' && /^-?\d+(,\d+)?$/.test(raw)) row.k = raw;
      else { row.k = ''; if (q.type === 'sa') row.nl = 1; }
      row.a = q.answerHtml ? unwrap(q.answerHtml)
        : q.answers.length > 1 ? '<ul>' + q.answers.map((a) => '<li>' + esc(a) + '</li>').join('') + '</ul>' : esc(q.answers[0]);
    }
    // a true/false question keeps one level per statement; any other question takes its hardest label
    row.v = q.type === 'tf' && q.tags.length === 1 && levels.length === 4 ? levels : top(levels);
    // a title that names the question ("Đếm cách chọn một quyển sách"), not one that only says where it sits ("Đề 2 · Câu 13 · Trang 10", "L6-01")
    if (q.title && !/(^|·\s*)(Câu|Bài|Trang|Phần)\s|^[A-ZĐ]{1,5}\d*-\d+$/.test(q.title)) row.t = q.title;
    if (q.tags[0].skill) row.sk = q.tags[0].skill;
    row.s = q.code;
    if (q.sourceKind === 'lesson' || q.sourceKind === 'generated') row.m = 1;   // written or generated by Lemonmath: no school to credit
    if (q.sourceKind === 'generated') row.g = 1;
    row.h = q.sourceHref || '/d/' + q.code + '#' + q.anchor;
    seen.add(twin);
    const lesson = q.tags[0].lesson;
    if (!byLesson.has(lesson)) byLesson.set(lesson, []);
    byLesson.get(lesson).push(row);
  }
  return { byLesson, skipped };
}

/* An answer typed as TeX without its $ signs ("\dfrac{3}{x+3}", "x \le 4", "68^\circ") showed the commands themselves: the piece around them
   becomes a formula. A piece is numbers, signs, brackets, single letters and TeX commands; words, ";" and "1)" end it. */
const TEX_PIECE = /(?:\\{1,2}[a-zA-Z]+(?:\{(?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*\})*|&(?:lt|gt);|\d+(?:[.,]\d+)*|(?<![\p{L}\\])\p{L}(?!\p{L})|\^\{[^{}]*\}|[-+=<>^_()[\]|'′−·:]|[ \t](?=\S))+/gu;
function bareTex(html, make, eachWords) {
  if (!/\\[a-zA-Z]/.test(html)) return html;
  return eachWords(html, (s) => s.replace(/\\n(?=\p{Lu}|[a-m]\)|- )/gu, '<br>').replace(TEX_PIECE, (piece) => {      // a line break typed as \n
    if (!/\\[a-zA-Z]/.test(piece)) return piece;
    const head = /^\s*(?:(?:\d|[a-h])\)\s*)?/.exec(piece)[0], tail = /[\s:]*$/.exec(piece)[0];
    const tex = piece.slice(head.length, piece.length - tail.length).replace(/\\\\(?=[a-zA-Z])/g, '\\').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/(\d),(?=\d)/g, '$1{,}');
    try { require('katex').renderToString(tex, { throwOnError: true, strict: 'ignore' }); } catch { return piece; }
    return head + make(tex) + tail;
  }), true);
}

/* Fractions typed in the words of a question, an option, an answer or a solution (1/2, (x − 1)/(x + 2)) become formulas with the
   numerator above the denominator (tools/plain-fractions.js, 23/12/2026). It runs on the finished bank, after the English version is made:
   the English texts are looked up by the Vietnamese wording as it was typed. `answers` keeps the typed text, answerHtml is what is shown. */
function stackBank(bank) {
  const { stackHtml, eachWords } = require('./plain-fractions.js');
  const { teacherKey } = require('./question-bank-english');
  const formula = (t) => '<span class="tex">' + esc(t) + '</span>';
  const stack = (html) => typeof html === 'string' ? stackHtml(bareTex(html, formula, eachWords), formula) : html;
  return { ...bank, questions: bank.questions.map((q) => {
    let { answerHtml } = q;
    if (!answerHtml && q.type !== 'mc' && q.answers.some((a) => /[/^\\]|sqrt\(/.test(a))) {
      const shown = q.answers.map((a) => stack(esc(a)));
      if (shown.some((a, i) => a !== esc(q.answers[i]))) answerHtml = shown.length > 1 ? '<ul>' + shown.map((a) => '<li>' + a + '</li>').join('') + '</ul>' : shown[0];
    }
    const next = { ...q, prompt: stack(q.prompt), options: q.options.map(stack), explanation: stack(q.explanation), answerHtml: stack(answerHtml) };
    if (q.tags.some((t) => /\^[23]/.test(t.skill || ''))) next.tags = q.tags.map((t) => ({ ...t, skill: t.skill && t.skill.replace(/\^2(?!\d)/g, '²').replace(/\^3(?!\d)/g, '³') }));
    if (next.prompt !== q.prompt || next.options.some((o, i) => o !== q.options[i])) next.teacherKey = q.teacherKey || teacherKey(q);
    return next;
  }) };
}

module.exports = { lessonQuizIds, distinctSchoolBank, lessonQuestions, stackBank, questionBankDir, questionBankText, buildQuestionBank, translationSource, prepareQuestionBank, writeQuestionBank, renderQuestionBank, teacherBankItems, renderOnlineWorksheet };

module.exports.addBookQuestions = bank => require('./book-questions').merge(bank, markup, optionMarkup);

// The Vietnamese papers have no English edition. Keep the original code and anchor
// for questions that were already reviewed in the source collection.
function vietnamesePapers(grades, print = false) {
  const prior = require('../data/bo-sung-2612.json');
  const { bankOnly } = require('./bank-only');
  const hk5 = require('./hk5-papers');
  const extra = { documents: {...prior.documents, ...hk5.documents}, questions: prior.questions.concat(hk5.questions) };
  const reviewed = new Set(['tn26ab#sa2', 'tn26ae#sa6', 'tn26da#mc8', 'tn26da#sa4']);
  if (!print) {
    const similar = require('../data/bo-tuong-tu.json');
    for (const code of Object.keys(similar.documents)) {
      if (extra.documents[code] || outlineBank.documents[code]) throw new Error('Duplicate paper ' + code);
    }
    Object.assign(extra.documents, similar.documents);
    extra.questions.push(...similar.questions);
  }
  const documents = { ...outlineBank.documents, ...extra.documents };
  // Keep stable question IDs and use the lesson link instead of the withdrawn worksheet.
  for (const [code, doc] of Object.entries(extra.documents)) {
    if (bankOnly(doc)) documents[code] = { ...doc, href: null };
  }
  const rows = print ? extra.questions.filter(q => extra.documents[q.code]) :
    [...extra.questions, ...outlineBank.questions.filter(q => reviewed.has(q.code + '#' + q.anchor))];
  const { questions } = outlineQuestions(grades, { documents, questions: rows }, print ? require('katex') : tex);
  return { questions, documents };
}
function addVietnamesePapers(base, grades) {
  const { questions, documents } = vietnamesePapers(grades);
  const papers = { ...base.papers }, lessons = { ...base.lessons };
  const existing = new Set(base.questions.map(q => q.code + '#' + q.anchor));
  const added = [];
  for (const q of questions) {
    const id = q.code + '#' + q.anchor;
    if (existing.has(id)) continue;
    const issue = figureProblem(q);
    if (issue) throw Error(id + ': ' + issue);
    papers[q.code] = documents[q.code].title;
    for (const tag of q.tags) {
      if (lessons[tag.lesson]) continue;
      const grade = grades.find(g => g.n === q.grade);
      const chapter = grade.chapters.find(ch => ch.lessons.some(l => 'g' + grade.n + '/' + l.id === tag.lesson));
      const lesson = chapter.lessons.find(l => 'g' + grade.n + '/' + l.id === tag.lesson);
      lessons[tag.lesson] = { title: { vi: lesson.vi, en: lesson.en }, links: { vi: '/vi/lop-' + grade.n + '/' + chapter.id + '/' + lesson.id + '/' } };
    }
    added.push(sheetReady(q, []));
  }
  const all = base.questions.concat(stackBank({ questions: added }).questions);
  return { ...base, papers, lessons, questions: all, counts: { ...base.counts, questions: all.length,
    lessons: Object.keys(lessons).length, papers: base.counts.papers + Object.keys(papers).length - Object.keys(base.papers).length } };
}
module.exports.vietnamesePapers = vietnamesePapers;
module.exports.addVietnamesePapers = addVietnamesePapers;
