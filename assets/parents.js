(function () {
  'use strict';
  const app = document.getElementById('pa-app');
  if (!app) return;
  const vi = document.documentElement.lang === 'vi';
  const T = vi ? {
    title: 'Bảng theo dõi của gia đình', lead: 'Xem kết quả từng con, giao bài và biết lúc nào con cần hỗ trợ.',
    add: 'Thêm con', child: 'Chọn con', childName: 'Con', connect: 'Kết nối', code: 'Mã phụ huynh (20 ký tự)', shared: 'Nếu dùng chung máy, hãy bỏ trống ô này.', remember: 'Ghi nhớ mã trên máy riêng',
    setup: 'Trên thiết bị của con, mở Hành trình học, lưu bằng mã học tập rồi chọn Tạo mã phụ huynh trong mục Bài bố mẹ giao.',
    journey: 'Mở Hành trình học', remove: 'Bỏ khỏi thiết bị này', refresh: 'Cập nhật', synced: 'Con đồng bộ lúc',
    load: 'Đang tải…', network: 'Chưa kết nối được. Hãy thử lại.', bad_parent_code: 'Nhập mã phụ huynh gồm 20 ký tự.',
    no_family: 'Mã này không còn dùng được. Hãy kiểm tra hoặc tạo mã mới trên thiết bị của con.',
    assignment_conflict: 'Bài này có thể đang chờ hoàn thành, hoặc danh sách đã đạt 150 bài. Hãy cập nhật trước khi giao lại.',
    assignment_closed: 'Bài đã thay đổi. Hãy cập nhật danh sách.', bad_due: 'Chọn hạn nộp từ hôm nay đến 90 ngày tới.',
    addWork: 'Giao bài', edit: 'Sửa', cancel: 'Hủy bài', cancelEdit: 'Đóng', save: 'Lưu thay đổi', saved: 'Đã lưu bài giao.', cancelled: 'Đã hủy bài.',
    cancelConfirm: 'Hủy bài này? Bài sẽ biến mất khỏi danh sách việc cần làm của con.',
    grade: 'Lớp hoặc chuyên đề', lesson: 'Bài học', choose: 'Chọn bài có bài kiểm tra', due: 'Hạn nộp', note: 'Lời nhắn (không bắt buộc)',
    kind: 'Loại bài giao', lessonWork: 'Bài học có sẵn', worksheet: 'Phiếu bài tập', timed: 'Bài kiểm tra có thời gian',
    titleField: 'Tên phiếu hoặc đề', topic: 'Chủ đề', paperGrade: 'Lớp', count: 'Số câu', duration: 'Thời gian (phút)', print: 'In đề',
    paperHelp: 'Chọn câu có thể chấm tự động từ ngân hàng Lemonmath.',
    paperShort: (n) => `Có ${n} câu phù hợp với bộ lọc. Hãy giảm số câu hoặc đổi bộ lọc.`,
    selectWay: 'Cách chọn câu', manual: 'Tự chọn từng câu', automatic: 'Chọn ngẫu nhiên', level: 'Mức độ',
    levels: { NB: 'Nhận biết', TH: 'Thông hiểu', VD: 'Vận dụng', VDC: 'Vận dụng cao', untitled: 'Chưa phân mức' },
    questionTypes: { mc: 'Trắc nghiệm', tf: 'Đúng/Sai', sa: 'Trả lời ngắn' },
    chosen: (n) => `Đã chọn ${n}/20 câu`, matches: (n) => `${n} câu phù hợp`,
    maxQuestions: 'Đề có tối đa 20 câu. Bỏ chọn một câu để thêm câu khác.',
    showChosen: 'Chỉ hiện câu đã chọn', showMore: 'Hiện thêm câu', seeQuestion: 'Xem cả câu', noQuestions: 'Chưa có câu phù hợp với bộ lọc.',
    pickQuestion: 'Hãy chọn ít nhất một câu để xem trước.', pickLabel: (n) => `Chọn câu ${n}`,
    preview: 'Xem trước', previewHeading: 'Xem trước bài giao', backToEdit: 'Quay lại chỉnh sửa', to: 'Giao cho', retry: 'Tải lại câu hỏi',
    assignTo: (name) => `Giao bài cho ${name}`, questionCount: (n) => `${n} câu`, minutes: (n) => `${n} phút`,
    viewSubmission: 'Xem bài đã nộp', submission: 'Chi tiết bài đã nộp', submittedWhen: 'Nộp lúc',
    closeSubmission: 'Đóng chi tiết', review_unavailable: 'Chi tiết bài làm này hiện không còn hoặc chưa được lưu.',
    answerRelease: (when) => `Giáo viên mở đáp án và lời giải từ ${when}.`,
    onlyMissed: 'Chỉ hiện câu cần ôn', reviewCounts: { right: 'Đúng', partial: 'Đúng một phần', wrong: 'Sai', blank: 'Bỏ trống' },
    reviewIdeas: 'Gợi ý ôn tập', retryMissed: 'Soạn phiếu ôn từ các câu chưa đạt',
    reviewNone: 'Con đã làm đúng tất cả các câu trong bài này.',
    reviewAdvice: 'Cùng con xem lại lời giải rồi giao một phiếu ngắn để con thử lại.',
    reviewTitle: (title) => `Ôn lại · ${title}`, reviewNote: 'Con làm lại các câu đã sai, đúng một phần hoặc bỏ trống trong bài trước.',
    reviewLimit: (n) => `Phiếu ôn lấy ${n} câu chưa đạt đầu tiên.`,
    assignLessonReview: 'Giao bài học để ôn', redoLesson: 'Giao lại bài học', confirmLesson: 'Xem trước bài ôn', lessonPreview: 'Bài học và kiểm tra có sẵn',
    compare: 'So sánh trước và sau', followUps: 'Phiếu ôn từ bài này', pendingComparison: 'Chờ con nộp phiếu ôn',
    comparison_unavailable: 'Không còn đủ dữ liệu bài trước để so sánh.', bad_review_source: 'Câu hỏi đã thay đổi. Hãy mở lại bài trước để soạn phiếu ôn.',
    recurringReviewTitle: 'Phiếu ôn lỗi lặp lại', mixedComparison: (n) => `Đối chiếu với ${n} bài đã nộp`,
    beforeReview: 'Điểm trước khi ôn', afterReview: 'Điểm sau khi ôn', scoreChange: 'Chênh lệch điểm',
    compareBasis: (n) => `Hai điểm đều tính trên ${n} câu có trong phiếu ôn, quy về thang 10.`,
    fixedCount: 'Câu đã sửa được', gainCount: 'Câu tiến bộ một phần', remainingCount: 'Câu còn cần ôn', remainingOnly: 'Chỉ hiện câu còn cần ôn',
    compareLinked: 'Phiếu này sẽ được so sánh với lần nộp trước trên cùng các câu hỏi.',
    topicProgress: 'Tiến bộ theo chủ đề', topicSelect: 'Chọn chủ đề', topicUnknown: 'Chưa gắn chủ đề', topicLatest: 'Điểm lần gần nhất',
    topicStatus: { steady: 'Đã vững', building: 'Đang củng cố', focus: 'Cần ôn tiếp', early: 'Cần thêm lần luyện' },
    topicScope: 'Điểm theo chủ đề tính trên các câu thuộc chủ đề đó trong mỗi phiếu hoặc đề bố mẹ giao.',
    steadyRule: 'Chủ đề được ghi nhận đã vững khi có ít nhất 3 câu khác nhau, hai lần gần nhất đạt từ 8/10 và các câu từng sai đã được sửa.',
    topicEmpty: 'Khi con nộp phiếu hoặc đề bố mẹ giao, kết quả theo chủ đề sẽ xuất hiện ở đây.',
    topicLoadError: 'Chưa tải được tiến bộ theo chủ đề.', topicHistory: 'Các lần nộp', loadTopics: 'Tải lại báo cáo',
    topicRounds: (n) => `${n} lần nộp đã tải`, topicMore: 'Tải các lần nộp trước', showRounds: 'Xem tất cả lần nộp đã tải',
    repeatedIssues: 'Câu còn sai lặp lại', repeatedCount: (n) => `Chưa đạt ${n} lượt liên tiếp`,
    repeatedParts: (parts) => `Ý còn sai hoặc bỏ trống lặp lại ${parts}`,
    withinTopic: 'Nội dung cần ôn tiếp', fixedInTopic: 'Câu từng sai đã sửa', topicResolved: 'Các câu đã luyện trong phần này đều đã làm đúng ở lần gặp gần nhất.',
    topicReview: 'Soạn phiếu ôn tiếp', basedOn: 'Từ lần nộp', questionInPaper: (n) => `Câu ${n}`,
    showIssues: 'Xem tất cả câu cần ôn', hideIssues: 'Thu gọn danh sách',
    paperError: 'Chưa tải được ngân hàng câu hỏi của lớp này.', bad_items: 'Chưa tạo được đề từ các câu đã chọn.', bad_name: 'Hãy đặt tên cho phiếu hoặc đề.',
    too_big: 'Nội dung đề quá dài. Hãy bỏ bớt một số câu và xem lại đề.',
    workHelp: 'Con mở bài trong Hành trình học và nộp một bài kiểm tra mới. Hạn nộp tính đến hết ngày đã chọn, theo giờ Việt Nam.',
    catalogError: 'Chưa tải được danh mục bài học. Hãy cập nhật để thử lại.',
    week: 'Tuần báo cáo', practice: 'Tự học và bài bố mẹ giao', trend: 'Điểm trung bình 4 tuần', average: 'Điểm trung bình', tests: 'Lượt làm có điểm', completion: 'Bài giao đã hoàn thành',
    method: 'Điểm quy về thang 10 và tính trung bình các lượt làm trong tuần. Tỉ lệ hoàn thành tính trên các bài có hạn nộp trong tuần đã chọn, kể cả bài nộp muộn.',
    emptyTests: 'Tuần này chưa ghi nhận lượt làm có điểm.', noDue: 'Không có bài đến hạn trong tuần đã chọn.', history: 'Kết quả từng lượt làm',
    more: 'Xem thêm kết quả', when: 'Thời gian', score: 'Điểm /10',
    kinds: { quiz: 'Kiểm tra trong bài học', test: 'Bài kiểm tra', paper: 'Đề tự chấm', worksheet: 'Phiếu bố mẹ giao', 'family-test': 'Kiểm tra bố mẹ giao' },
    focus: 'Cần hỗ trợ', overdue: 'Quá hạn', focusEmpty: 'Chưa có bài quá hạn hay bài kiểm tra cần ôn lại theo kết quả gần đây.',
    review: (a, b) => `Hai lượt gần nhất của cùng bài kiểm tra đạt ${a} và ${b}/10, đều dưới 6,5. Hãy cùng con xem lại một câu sai và thử làm lại.`,
    overdueCount: (n) => `Có ${n} bài quá hạn chưa nộp. Cùng con chọn một bài để bắt đầu.`,
    highlights: 'Điểm nổi bật tuần này', high: (n) => `Đạt ${n}/10. Hỏi con cách làm để ghi nhận điều con đã nắm được.`,
    gain: (a, b) => `Tăng từ ${a} lên ${b}/10 khi làm lại cùng bài kiểm tra.`, highlightEmpty: 'Chưa ghi nhận điểm từ 8/10 hoặc mức tăng từ 1 điểm khi làm lại trong tuần này.',
    work: 'Bài đã giao', workEmpty: 'Chưa có bài ở trạng thái này.', filter: 'Lọc trạng thái', all: 'Tất cả',
    states: { pending: 'Chưa làm', overdue: 'Quá hạn', done: 'Đúng hạn', late: 'Nộp muộn', cancelled: 'Đã hủy' },
    classTitle: 'Kết quả từ lớp học', classSelect: 'Lớp đã liên kết',
    classSetup: 'Con có thể liên kết lớp trong Hành trình học bằng mã học sinh hoặc đường dẫn kết quả cá nhân cùng PIN 4 số.',
    classAverage: 'Điểm kiểm tra trung bình', classTests: 'Bài kiểm tra có điểm', classCompletion: 'Bài tập đã nộp', classDue: 'Hạn nộp', classStatus: 'Trạng thái',
    classMethod: 'Báo cáo xếp bài theo tuần đến hạn. Điểm trung bình tính từ các bài kiểm tra có điểm trên thang 10. Lớp học giữ kết quả trong 30 ngày sau khi bài đóng.',
    classEmpty: 'Lớp này chưa có bài đến hạn trong tuần đã chọn.',
    classLow: (n) => `Điểm kiểm tra trung bình của ${n} bài dưới 5/10. Hãy cùng con chọn một nội dung để ôn lại.`,
    classHigh: (value) => `Điểm kiểm tra trung bình đạt ${value}/10.`,
    classGain: (value) => `Điểm kiểm tra trung bình tăng ${value} điểm so với tuần trước.`,
    classFocus: 'Cần hỗ trợ trong tuần đã chọn', classHighlights: 'Điểm nổi bật trong tuần đã chọn',
    classKinds: { test: 'Kiểm tra', home: 'Bài tập về nhà', class2: 'Luyện tập trên lớp', free: 'Luyện tập tự chọn' },
    classStates: { submitted: 'Đã nộp', pending: 'Chưa nộp', overdue: 'Quá hạn', optional: 'Tự chọn' }
  } : {
    title: 'Family learning dashboard', lead: 'See each child’s results, assign work and find where they could use support.',
    add: 'Add child', child: 'Choose a child', childName: 'Child', connect: 'Connect', code: 'Parent code (20 characters)', shared: 'Leave this unticked on a shared device.', remember: 'Remember the code on a private device',
    setup: 'On your child’s device, open My learning journey, save with a learning code and choose Create parent code under Work from your parents.',
    journey: 'Open My learning journey', remove: 'Remove from this device', refresh: 'Refresh', synced: 'Last synced by your child',
    load: 'Loading…', network: 'Could not connect. Please try again.', bad_parent_code: 'Enter the 20-character parent code.',
    no_family: 'This code no longer works. Check it or create a new code on your child’s device.',
    assignment_conflict: 'This lesson may already be awaiting completion, or the list has reached 150 items. Refresh before assigning again.',
    assignment_closed: 'This assignment has changed. Refresh the list.', bad_due: 'Choose a due date from today to 90 days from now.',
    addWork: 'Assign work', edit: 'Edit', cancel: 'Cancel assignment', cancelEdit: 'Close', save: 'Save changes', saved: 'Assignment saved.', cancelled: 'Assignment cancelled.',
    cancelConfirm: 'Cancel this assignment? It will disappear from your child’s to-do list.',
    grade: 'Grade or topic', lesson: 'Lesson', choose: 'Choose a lesson with a test', due: 'Due date', note: 'Optional note',
    kind: 'Assignment type', lessonWork: 'Existing lesson', worksheet: 'Worksheet', timed: 'Timed test',
    titleField: 'Worksheet or test title', topic: 'Topic', paperGrade: 'Grade', count: 'Questions', duration: 'Time (minutes)', print: 'Print',
    paperHelp: 'Choose questions the Lemonmath bank can mark automatically.',
    paperShort: (n) => `${n} questions match these filters. Choose fewer questions or change the filters.`,
    selectWay: 'How to choose questions', manual: 'Choose questions individually', automatic: 'Choose at random', level: 'Difficulty',
    levels: { NB: 'Recall', TH: 'Understanding', VD: 'Application', VDC: 'Advanced application', untitled: 'Unclassified' },
    questionTypes: { mc: 'Multiple choice', tf: 'True/false', sa: 'Short answer' },
    chosen: (n) => `${n}/20 questions selected`, matches: (n) => `${n} matching questions`,
    maxQuestions: 'An assignment can have up to 20 questions. Remove one to add another.',
    showChosen: 'Show selected questions only', showMore: 'Show more questions', seeQuestion: 'View full question', noQuestions: 'No questions match these filters.',
    pickQuestion: 'Select at least one question to preview.', pickLabel: (n) => `Select question ${n}`,
    preview: 'Preview', previewHeading: 'Assignment preview', backToEdit: 'Back to editing', to: 'Assign to', retry: 'Reload questions',
    assignTo: (name) => `Assign to ${name}`, questionCount: (n) => `${n} questions`, minutes: (n) => `${n} minutes`,
    viewSubmission: 'View submitted work', submission: 'Submitted work', submittedWhen: 'Submitted',
    closeSubmission: 'Close submission', review_unavailable: 'Detailed answers are unavailable for this submission.',
    answerRelease: (when) => `The teacher will release answers and solutions at ${when}.`,
    onlyMissed: 'Show only questions to review', reviewCounts: { right: 'Correct', partial: 'Partly correct', wrong: 'Incorrect', blank: 'Unanswered' },
    reviewIdeas: 'Suggested review', retryMissed: 'Make a worksheet from missed questions',
    reviewNone: 'Your child answered every question correctly.',
    reviewAdvice: 'Go through the solutions together, then assign a short worksheet for your child to try again.',
    reviewTitle: (title) => `Review · ${title}`, reviewNote: 'Try the questions you got wrong, partly right or left unanswered last time.',
    reviewLimit: (n) => `The worksheet uses the first ${n} missed questions.`,
    assignLessonReview: 'Assign lesson for review', redoLesson: 'Reassign lesson', confirmLesson: 'Preview review', lessonPreview: 'Existing lesson and quiz',
    compare: 'Compare before and after', followUps: 'Follow-up worksheets', pendingComparison: 'Waiting for the worksheet submission',
    comparison_unavailable: 'The previous submission is no longer available for comparison.', bad_review_source: 'The questions changed. Reopen the previous submission to make a worksheet.',
    recurringReviewTitle: 'Review recurring mistakes', mixedComparison: (n) => `Compared with ${n} earlier submissions`,
    beforeReview: 'Score before review', afterReview: 'Score after review', scoreChange: 'Score change',
    compareBasis: (n) => `Both scores use the same ${n} questions from the review worksheet, on a 10-point scale.`,
    fixedCount: 'Questions corrected', gainCount: 'Questions partly improved', remainingCount: 'Questions still to review', remainingOnly: 'Show only questions still to review',
    compareLinked: 'This worksheet will be compared with the previous submission on the same questions.',
    topicProgress: 'Progress by topic', topicSelect: 'Choose a topic', topicUnknown: 'Unlabelled topic', topicLatest: 'Latest score',
    topicStatus: { steady: 'Secure', building: 'Developing', focus: 'Needs review', early: 'More practice needed' },
    topicScope: 'Each topic score uses the questions from that topic in each worksheet or test assigned by a parent.',
    steadyRule: 'A topic is marked secure after at least three different questions, scores of 8/10 or higher in the latest two submissions and correction of earlier mistakes.',
    topicEmpty: 'Topic results will appear after your child submits a worksheet or test you assigned.',
    topicLoadError: 'Could not load topic progress.', topicHistory: 'Submissions', loadTopics: 'Reload report',
    topicRounds: (n) => `${n} submissions loaded`, topicMore: 'Load earlier submissions', showRounds: 'Show all loaded submissions',
    repeatedIssues: 'Repeated mistakes', repeatedCount: (n) => `Missed ${n} times in a row`,
    repeatedParts: (parts) => `Statements repeatedly incorrect or unanswered ${parts}`,
    withinTopic: 'What to review next', fixedInTopic: 'Earlier mistakes corrected', topicResolved: 'Every question practised in this topic was correct the last time it appeared.',
    topicReview: 'Make a follow-up worksheet', basedOn: 'From submission', questionInPaper: (n) => `Question ${n}`,
    showIssues: 'Show all remaining questions', hideIssues: 'Show fewer questions',
    paperError: 'Could not load the question bank for this grade.', bad_items: 'Could not create a paper from these questions.', bad_name: 'Enter a title for the worksheet or test.',
    too_big: 'This paper is too long. Remove some questions and preview it again.',
    workHelp: 'Your child opens the lesson in My learning journey and submits a new test. Work is due by the end of the selected day in Vietnam time.',
    catalogError: 'Could not load the lesson list. Refresh to try again.',
    week: 'Reporting week', practice: 'Independent practice and parent assignments', trend: 'Average over 4 weeks', average: 'Average score', tests: 'Scored attempts', completion: 'Assignments completed',
    method: 'Scores are converted to a 10-point scale and averaged across attempts that week. Completion covers work due in the selected week, including late submissions.',
    emptyTests: 'No scored attempts recorded for this week.', noDue: 'No work was due in the selected week.', history: 'Results by attempt',
    more: 'Show more results', when: 'Date', score: 'Score /10',
    kinds: { quiz: 'Lesson quiz', test: 'Test', paper: 'Self-marked paper', worksheet: 'Parent worksheet', 'family-test': 'Parent test' },
    focus: 'Needs support', overdue: 'Overdue', focusEmpty: 'No overdue work or recent test results flagged for review.',
    review: (a, b) => `The last two attempts on the same test scored ${a} and ${b}/10, both below 6.5. Go over one missed question together and try it again.`,
    overdueCount: (n) => `${n} overdue ${n === 1 ? 'assignment' : 'assignments'}. Pick one to work through together.`,
    highlights: 'Highlights this week', high: (n) => `Scored ${n}/10. Ask how they solved it and celebrate what they have learned.`,
    gain: (a, b) => `Improved from ${a} to ${b}/10 on the same test.`, highlightEmpty: 'No scores of 8/10 or higher, or gains of at least one point on a retake, recorded this week.',
    work: 'Assigned work', workEmpty: 'No assignments with this status.', filter: 'Filter by status', all: 'All',
    states: { pending: 'To do', overdue: 'Overdue', done: 'On time', late: 'Submitted late', cancelled: 'Cancelled' },
    classTitle: 'Class results', classSelect: 'Linked class',
    classSetup: 'Your child can connect a class in My learning journey using their student code or personal results link and 4-digit PIN.',
    classAverage: 'Average test score', classTests: 'Scored tests', classCompletion: 'Homework submitted', classDue: 'Due', classStatus: 'Status',
    classMethod: 'The report groups work by the week it is due. The average uses scored tests on a 10-point scale. Class results are kept for 30 days after each assignment closes.',
    classEmpty: 'No class work was due in the selected week.',
    classLow: (n) => `The average across ${n} tests was below 5/10. Choose one topic to review together.`,
    classHigh: (value) => `The average test score reached ${value}/10.`,
    classGain: (value) => `The average test score improved by ${value} points from the previous week.`,
    classFocus: 'Support in the selected week', classHighlights: 'Highlights in the selected week',
    classKinds: { test: 'Test', home: 'Homework', class2: 'In-class practice', free: 'Optional practice' },
    classStates: { submitted: 'Submitted', pending: 'To do', overdue: 'Overdue', optional: 'Optional' }
  };

  const DAY = 864e5, VN = 7 * 3600e3;
  const LEVELS = ['NB', 'TH', 'VD', 'VDC'];
  const MAX_PAPER = 20, QUESTION_PAGE = 20;
  const locale = vi ? 'vi-VN' : 'en-GB', zone = 'Asia/Ho_Chi_Minh';
  const day = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'numeric', timeZone: zone });
  const time = new Intl.DateTimeFormat(locale, { dateStyle: 'short', timeStyle: 'short', timeZone: zone });
  const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });
  const dateInput = (at) => new Date(at + VN).toISOString().slice(0, 10);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const codeOf = (s) => String(s || '').toUpperCase().replace(/[\s-]/g, '');
  const validCode = (s) => /^[23456789ABCDEFGHJKMNPQRSTUVWXYZ]{20}$/.test(s);
  const button = (action, label, primary = false, id = '') => `<button type="button" class="btn${primary ? '' : ' btn-outline'}" data-act="${action}"${id ? ` data-id="${esc(id)}"` : ''}>${label}</button>`;
  const option = (value, label, selected) => `<option value="${esc(value)}"${selected ? ' selected' : ''}>${esc(label)}</option>`;
  const journal = app.dataset.journey;
  const catalogUrl = new URL(journal + 'lessons.json', document.baseURI);
  const storageKey = 'lm-family-children';
  let profiles = [];
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (Array.isArray(saved)) profiles = saved.filter((x) => x && validCode(x.code)).map((x) => ({ code: x.code, nick: String(x.nick || '').slice(0, 30), grade: x.grade, remember: true }));
  } catch (error) { /* Private browsing can block storage. */ }
  let current = profiles[0], catalog = [], catalogReady = false, catalogRequest;
  let openAdd = !current, edit, week, selectedClass, filter = 'all', visible = 12, busy = false;
  const lessons = new Map();
  const topicIndex = new Map();
  const banks = new Map();
  const chapterBanks = new Map();
  const paperDrafts = new WeakMap();
  let activeForm, preview, submission, reviewDraft, topicState;
  function profileName(p) {
    const ordinal = T.childName + ' ' + (profiles.indexOf(p) + 1);
    if (!p.nick) return ordinal;
    return profiles.some((other) => other !== p && other.nick === p.nick) ? p.nick + ' (' + ordinal + ')' : p.nick;
  }

  function remember() {
    try { localStorage.setItem(storageKey, JSON.stringify(profiles.filter((p) => p.remember).map(({ code, nick, grade }) => ({ code, nick, grade })))); }
    catch (error) { /* The current tab still works. */ }
  }
  async function post(action, body) {
    try {
      const response = await fetch(app.dataset.api + '/v1/family/' + action, {
        method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(body)
      });
      const data = await response.json();
      return response.ok ? data : { error: data.error || 'network' };
    } catch (error) { return { error: 'network' }; }
  }
  function loadCatalog() {
    if (catalogReady) return Promise.resolve();
    if (!catalogRequest) catalogRequest = fetch(catalogUrl).then((response) => {
      if (!response.ok) throw new Error('catalog');
      return response.json();
    }).then((data) => {
      catalog = data.tracks.map((track) => ({ name: track.name, items: track.ch.flatMap((chapter) => chapter.ls.map(([id, title, path, count]) => {
        const topic = { key: track.id + '/' + chapter.id, title: chapter.t, grade: track.id };
        topicIndex.set(topic.key, topic);
        const lesson = { id, title, url: new URL(path, catalogUrl).href, count, grade: track.id, topic };
        lessons.set(id, lesson);
        return lesson;
      })).filter((lesson) => lesson.count > 0) })).filter((track) => track.items.length);
      catalogReady = true;
    }).catch(() => {}).finally(() => { catalogRequest = null; });
    return catalogRequest;
  }

  const weekName = (w) => `${day.format(w.start)} – ${day.format(w.end - DAY)}`;
  const score = (n) => n == null ? '—' : number.format(n);
  const metric = (label, value, detail) => `<div><dt>${label}</dt><dd><strong>${value}</strong>${detail ? `<span>${detail}</span>` : ''}</dd></div>`;
  function lessonLink(id, fallback) {
    const lesson = lessons.get(id);
    return lesson ? `<a href="${esc(lesson.url)}">${esc(lesson.title)}</a>` : esc(fallback || T.lesson);
  }
  function addForm() {
    if (!openAdd) return '';
    return `<form id="pa-connect" class="pa-form"><p>${T.setup} <a href="${esc(journal)}#jr-family">${T.journey}</a></p>
      <label>${T.code}<input name="code" required type="password" aria-describedby="pa-length" autocomplete="off" autocapitalize="characters" spellcheck="false"></label>
      <div class="pa-between"><small id="pa-length" role="status">${vi ? '0/20 ký tự · Bỏ qua dấu cách và gạch nối.' : '0/20 characters · Spaces and hyphens are ignored.'}</small>
        <label class="pa-check"><input type="checkbox" name="showCode"> ${vi ? 'Hiện mã' : 'Show code'}</label></div>
      <button class="tool-link" type="button" data-act="fix-code" hidden>${vi ? 'Chọn ký tự cần sửa' : 'Select invalid character'}</button>
      <label class="pa-check"><input name="remember" type="checkbox" aria-describedby="pa-shared"> ${T.remember}</label>
      <small id="pa-shared">${T.shared}</small>
      <small role="status" data-connect-status></small>
      <div class="pa-actions"><button class="btn" type="submit">${T.connect}</button>${current ? button('close-add', T.cancelEdit) : ''}</div></form>`;
  }
  app.addEventListener('input', ({ target }) => {
    if (target.name === 'count' && target.form?.id === 'pa-assignment') suggestCount(target.form);
    if (target.name === 'showCode') target.form.elements.code.type = target.checked ? 'text' : 'password';
    if (target.name !== 'code') return;
    const code = codeOf(target.value);
    const index = code.search(/[^23456789ABCDEFGHJKMNPQRSTUVWXYZ]/);
    const invalid = index >= 0;
    const fix = target.form.querySelector('[data-act="fix-code"]');
    fix.hidden = !invalid;
    const detail = invalid ? (vi ? 'Kiểm tra ký tự thứ ' + (index + 1) + ' sau khi bỏ dấu cách và gạch nối.'
      : 'Check character ' + (index + 1) + ', ignoring spaces and hyphens.')
      : code.length > 20 ? (vi ? 'Mã quá dài.' : 'Code too long.')
      : code.length === 20 ? (vi ? 'Đủ ký tự.' : 'Complete.')
      : (vi ? 'Bỏ qua dấu cách và gạch nối.' : 'Spaces and hyphens are ignored.');
    target.setAttribute('aria-invalid', String(invalid || code.length > 20));
    app.querySelector('#pa-length').textContent = code.length + (vi ? '/20 ký tự · ' : '/20 characters · ') + detail;
    target.form.querySelector('[data-connect-status]').textContent = '';
  });
  function lessonOptions(index) {
    return option('', T.choose) + (catalog[index]?.items || []).map((lesson) => option(lesson.id, lesson.title)).join('');
  }
  async function readBank(file, optional = false) {
    const response = await fetch(app.dataset.bank + file + '.json');
    if (optional && response.status === 404) return null;
    if (!response.ok) throw Error('bank');
    return response.json();
  }
  function bankFor(grade) {
    if (!banks.has(grade)) {
      const request = Promise.all([readBank(grade), vi ? readBank('nh/' + grade, true) : null])
        .then(([base, extended]) => ({ base, chapters: extended?.chapters || base.chapters, extended: !!extended }))
        .catch((error) => { banks.delete(grade); throw error; });
      banks.set(grade, request);
    }
    return banks.get(grade);
  }
  function draftFor(form) {
    if (!paperDrafts.has(form)) paperDrafts.set(form, { grade: '', bank: null, rows: [], selected: new Map(), limit: QUESTION_PAGE });
    return paperDrafts.get(form);
  }
  function candidates(items, byIndex, chapter, grade, extra = false) {
    const context = /câu (hỏi )?(trên|trước|\d)|(bảng|hình|dữ liệu|đề bài) (ở )?(trên|trước)|previous|preceding|shown above|question \d/i;
    const external = /<(?:img|svg|canvas|iframe|video|object)\b/i;
    return items.flatMap((item) => {
      const lesson = byIndex.get(item.l);
      if (!lesson || !Object.hasOwn(T.questionTypes, item.y) || !item.q?.trim() || item.q.length > 20000 || !item.k ||
          (item.y !== 'sa' && item.o?.length !== 4) || (extra && context.test(item.q)) ||
          item.o?.some((text) => text.length > 5000) || [item.q, ...(item.o || [])].some((text) => external.test(text))) return [];
      const key = JSON.stringify([item.y, item.q.trim(), item.o]);
      const topic = lessons.get(lesson.id)?.topic;
      return [{ item: { ...item, grade, lesson_id: lesson.id, lt: lesson.t,
        topic_id: chapter.id || topic?.key.split('/')[1], topic_title: chapter.t }, key, level: rowLevel(item), topic: chapter.t }];
    });
  }
  async function questionsFor(grade, bank, index) {
    const chapter = bank.chapters[index];
    if (!chapter) return [];
    const ids = new Map(chapter.lessons.map((lesson) => [bank.extended ? lesson.b : lesson.i, lesson]).filter(([id]) => id >= 0));
    const rows = candidates(bank.base.items, ids, chapter, grade);
    if (bank.extended && chapter.f) {
      const key = grade + '-' + index;
      if (!chapterBanks.has(key)) {
        const request = readBank('nh/' + key).catch((error) => { chapterBanks.delete(key); throw error; });
        chapterBanks.set(key, request);
      }
      const { items } = await chapterBanks.get(key);
      rows.push(...candidates(items, new Map(chapter.lessons.map((lesson) => [lesson.i, lesson])), chapter, grade, true));
    }
    const distinct = new Map();
    rows.forEach((row) => { if (!distinct.has(row.key)) distinct.set(row.key, row); });
    return [...distinct.values()];
  }
  function matchingRows(form, draft) {
    const level = form.elements.paperLevel.value;
    return draft.rows.filter((row) => !level || row.level === level);
  }
  function pickerStatus(form, message = '') {
    form.querySelector('[data-picker-status]').textContent = message;
    form.querySelector('[data-picked-count]').textContent = T.chosen(draftFor(form).selected.size);
    form.querySelector('[data-act="retry-questions"]').hidden = message !== T.paperError;
  }
  function suggestCount(form) {
    const draft = draftFor(form), count = form.elements.count;
    const available = matchingRows(form, draft).length;
    const fix = form.querySelector('[data-act="use-available"]');
    fix.hidden = count.disabled || draft.loading || !available || available > MAX_PAPER || !(count.valueAsNumber > available);
    if (!fix.hidden) fix.textContent = vi ? 'Dùng ' + available + ' câu hiện có' : 'Use all ' + available + ' available';
  }
  function drawPicker(form) {
    const draft = draftFor(form), manual = form.elements.selectWay.value === 'manual';
    form.querySelector('[data-pa-manual]').hidden = !manual;
    form.querySelector('[data-pa-random]').hidden = manual;
    form.elements.count.disabled = manual;
    const matching = matchingRows(form, draft);
    const reviewing = manual && form.elements.onlyPicked.checked;
    const rows = reviewing ? [...draft.selected.values()] : matching;
    draft.visible = rows.slice(0, draft.limit);
    form.querySelector('[data-pa-match]').textContent = reviewing ? '' : T.matches(matching.length);
    suggestCount(form);
    const list = form.querySelector('[data-pa-questions]');
    if (manual) {
      const P = window.lmFamilyPaper;
      list.innerHTML = rows.length ? '<ul class="pa-picker-list">' + draft.visible.map((row, i) =>
        `<li class="pa-choice"><label><input type="checkbox" name="pickQuestion" value="${i}" aria-label="${esc(T.pickLabel(i + 1))}"${draft.selected.has(row.key) ? ' checked' : ''}>
          <span><span class="pa-meta">${T.levels[row.level]} · ${T.questionTypes[row.item.y]} · ${esc(row.topic)}</span>
          <span class="pa-question-stem">${P.format(row.item.q)}</span></span></label>
          <details><summary>${T.seeQuestion}</summary>${P.questions([row.item], {}, false)}</details></li>`
      ).join('') + '</ul>' + (rows.length > draft.limit ? button('more-questions', T.showMore) : '') : reviewing
          ? `<p>${vi ? 'Chưa chọn câu nào.' : 'No questions selected.'}</p>${button('resume-picking', vi ? 'Quay lại chọn câu' : 'Back to question list')}`
          : `<p>${T.noQuestions}</p>`;
    }
    pickerStatus(form, draft.loading ? T.load : '');
  }
  async function loadPaperTopic(form) {
    const draft = draftFor(form), { grade, bank } = draft, index = form.elements.topic.value;
    const revision = draft.revision = (draft.revision || 0) + 1;
    draft.loading = !!bank && index !== '';
    draft.limit = QUESTION_PAGE;
    draft.rows = [];
    drawPicker(form);
    if (!bank || index === '') return;
    try {
      const rows = await questionsFor(grade, bank, Number(index));
      if (form.isConnected && draft.revision === revision) {
        draft.rows = rows;
        draft.loading = false;
        drawPicker(form);
      }
    } catch (error) {
      if (form.isConnected && draft.revision === revision) pickerStatus(form, T.paperError);
    } finally {
      if (draft.revision === revision) draft.loading = false;
    }
  }
  async function topics(form) {
    const grade = form.elements.paperGrade.value, select = form.elements.topic, draft = draftFor(form);
    if (draft.grade === grade && (draft.bank || draft.loading)) return;
    draft.grade = grade;
    draft.revision = (draft.revision || 0) + 1;
    draft.bank = null;
    draft.rows = [];
    draft.selected.clear();
    draft.sample = null;
    const revision = draft.revision;
    select.replaceChildren();
    select.disabled = true;
    drawPicker(form);
    draft.loading = true;
    pickerStatus(form, T.load);
    try {
      const data = await bankFor(grade);
      if (!form.isConnected || draft.revision !== revision) return;
      draft.bank = data;
      select.innerHTML = data.chapters.map((chapter, i) => option(i, chapter.t)).join('');
      select.disabled = false;
      await loadPaperTopic(form);
    } catch (error) {
      if (form.isConnected && draft.revision === revision) pickerStatus(form, T.paperError);
    } finally {
      if (draft.revision === revision) draft.loading = false;
    }
  }
  function changeKind(form) {
    const kind = form.elements.kind.value;
    form.querySelectorAll('[data-kind]').forEach((fieldset) => {
      const open = fieldset.dataset.kind === 'paper' ? kind !== 'lesson' : kind === fieldset.dataset.kind;
      fieldset.hidden = !open;
      fieldset.disabled = !open;
    });
    form.querySelector('[type="submit"]').textContent = kind === 'lesson' ? T.assignTo(profileName(current)) : T.preview;
    if (kind !== 'lesson') {
      drawPicker(form);
      topics(form);
    }
  }
  function chooseItems(form, count) {
    const draft = draftFor(form);
    if (form.elements.selectWay.value === 'manual') {
      if (!draft.selected.size) throw Error(T.pickQuestion);
      return [...draft.selected.values()];
    }
    if (draft.loading || !draft.bank) throw Error(T.paperError);
    const pool = matchingRows(form, draft);
    if (pool.length < count) throw Error(T.paperShort(pool.length));
    const key = JSON.stringify([draft.grade, form.elements.topic.value, form.elements.paperLevel.value, count]);
    if (draft.sample?.key === key) return draft.sample.rows;
    for (let i = 0; i < count; i++) {
      const j = i + Math.floor(Math.random() * (pool.length - i));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const rows = pool.slice(0, count);
    draft.sample = { key, rows };
    return rows;
  }
  const workTitle = (item) => item.title ? esc(item.title) : lessonLink(item.lesson_id);
  const requestId = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), (byte) => byte.toString(16).padStart(2, '0')).join('');
  const rowLevel = (item) => LEVELS.findLast((value) => (Array.isArray(item.v) ? item.v : [item.v]).includes(value)) || 'untitled';
  const paperItems = (rows) => rows.map(({ item: { y, q, o, k, x, c, v, e, grade, lt, lesson_id, topic_id, topic_title } }) =>
    ({ y, q, o, k, x, c, v, e, grade, lt, lesson_id, topic_id, topic_title }));

  function assignmentForm(data) {
    if (edit === undefined) return '';
    const item = edit && data.work.find((row) => row.id === edit);
    const now = Math.max(Date.now(), data.now), today = dateInput(now);
    const due = item ? dateInput(item.due_at - 1) : dateInput(now + DAY);
    return `<form class="pa-form" id="pa-assignment"><div data-pa-editor><h3>${item ? workTitle(item) : T.addWork}</h3>
      <p class="pa-meta">${T.to} <strong>${esc(profileName(current))}</strong></p>
      ${reviewDraft?.lesson ? `<p>${lessonLink(reviewDraft.lesson.id, reviewDraft.lesson.title)}</p>` : reviewDraft ?
        `<p>${T.questionCount(reviewDraft.rows.length)} · ${T.worksheet}</p><label>${T.titleField}<input name="title" required maxlength="90" value="${esc(reviewDraft.title)}"></label>` :
        item ? '' : `<label>${T.kind}<select name="kind">${option('lesson', T.lessonWork)}${option('worksheet', T.worksheet)}${option('family-test', T.timed)}</select></label>
        <fieldset data-kind="lesson"><p>${T.workHelp}</p><div class="pa-form-grid"><label>${T.grade}<select name="grade">${catalog.map((track, i) => option(i, track.name)).join('')}</select></label>
        <label>${T.lesson}<select name="lesson" required>${lessonOptions(0)}</select></label></div></fieldset>
        <fieldset data-kind="paper" hidden disabled><p>${T.paperHelp}</p><div class="pa-form-grid">
        <label>${T.paperGrade}<select name="paperGrade">${Array.from({ length: 12 }, (_, i) => option('g' + (i + 1), T.paperGrade + ' ' + (i + 1), current.grade === 'g' + (i + 1))).join('')}</select></label>
        <label>${T.topic}<select name="topic" required></select></label></div>
        <div class="pa-form-grid"><label>${T.selectWay}<select name="selectWay">${option('manual', T.manual)}${option('random', T.automatic)}</select></label>
        <label>${T.level}<select name="paperLevel">${option('', T.all)}${Object.entries(T.levels).map(([value, label]) => option(value, label)).join('')}</select></label></div>
        <p class="pa-meta" data-pa-match></p>
        <div data-pa-manual><div class="pa-between"><strong data-picked-count></strong>
        <label class="pa-check"><input type="checkbox" name="onlyPicked"> ${T.showChosen}</label></div>
        <button type="button" class="tool-link" data-act="jump-title">${vi ? 'Đến tên bài và hạn nộp ↓' : 'Go to title and due date ↓'}</button>
        <div data-pa-questions></div>
        <button type="button" class="tool-link" data-act="jump-picks">${vi ? '↑ Xem lại câu đã chọn' : '↑ Review selected questions'}</button></div>
        <div data-pa-random hidden><label>${T.count}<input type="number" name="count" min="1" max="${MAX_PAPER}" value="8" required disabled></label>
        <button type="button" class="tool-link" data-act="use-available" hidden></button></div>
        <p class="pa-status" data-picker-status role="status"></p>
        <button class="btn btn-outline" type="button" data-act="retry-questions" hidden>${T.retry}</button>
        <label>${T.titleField}<input name="title" required maxlength="90"></label></fieldset>
        <fieldset data-kind="family-test" hidden disabled><label>${T.duration}<input type="number" name="duration" min="5" max="120" value="30" required></label></fieldset>`}
      <label>${T.due}<input name="due" type="date" required min="${today}" max="${dateInput(now + 90 * DAY)}" value="${due < today ? today : due}"></label>
      <label>${T.note}<textarea name="note" rows="2" maxlength="200">${esc(item?.note || reviewDraft?.note || '')}</textarea></label>
      <div class="pa-actions"><button class="btn" type="submit">${reviewDraft ? T.confirmLesson : item ? T.save : esc(T.assignTo(profileName(current)))}</button>${button('close-edit', T.cancelEdit)}</div></div>
      <section class="pa-preview" data-pa-preview aria-labelledby="pa-preview-heading" hidden></section></form>`;
  }
  function showPreview(form, body, rows) {
    const P = window.lmFamilyPaper, panel = form.querySelector('[data-pa-preview]');
    const child = profileName(current);
    const grade = form.elements.paperGrade?.selectedOptions[0]?.textContent || '';
    const lesson = body.kind === 'lesson';
    const byLevel = Object.keys(T.levels).flatMap((level) => {
      const count = rows.filter((row) => row.level === level).length;
      return count ? [T.levels[level] + ' ' + count] : [];
    }).join(' · ');
    const expiry = day.format(new Date(body.due + 'T00:00:00+07:00'));
    const note = body.note?.trim();
    const kind = lesson ? T.lessonPreview : (body.kind === 'worksheet' ? T.worksheet : T.timed) + ' · ' + T.questionCount(rows.length);
    const summary = kind +
      (body.duration_min ? ' · ' + T.minutes(body.duration_min) : '') + ' · ' + T.due + ' ' + expiry;
    const printable = { title: body.title, items: body.items || paperItems(rows), summary, note };
    preview = { form, recipient: current, body, printable };
    form.querySelector('[data-pa-editor]').hidden = true;
    panel.innerHTML = `<h3 id="pa-preview-heading" tabindex="-1">${T.previewHeading}</h3>
      <p>${T.to} <strong>${esc(child)}</strong>${grade ? ' · ' + esc(grade) : ''}</p>
      ${lesson ? '' : button('edit-title', vi ? 'Sửa tên bài hoặc hạn nộp' : 'Edit title or due date')}
      <div class="pa-paper"><h4>${esc(body.title)}</h4>
      <p>${esc(summary)}</p>${byLevel ? `<p class="pa-meta">${esc(byLevel)}</p>` : ''}${body.review_of || body.review_picks ? `<p class="pa-meta">${T.compareLinked}</p>` : ''}
      ${note ? `<p class="pa-preview-note">${esc(note)}</p>` : ''}
      ${lesson ? lessonLink(body.lesson) : P.questions(printable.items, {}, false)}</div>
      <p role="status" data-preview-status></p><div class="pa-actions">
      ${button('confirm-paper', esc(T.assignTo(child)), true)}${button('back-to-editor', T.backToEdit)}${lesson ? '' : button('print-preview', T.print)}</div>`;
    panel.hidden = false;
    panel.querySelector('h3').focus();
  }
  function backToEditor(form) {
    preview = undefined;
    form.querySelector('[data-pa-preview]').hidden = true;
    form.querySelector('[data-pa-editor]').hidden = false;
    const title = form.elements.namedItem('title');
    (title && !title.matches(':disabled') ? title : form.elements.due).focus();
  }
  function trend(weeks, selected) {
    return `<h3>${T.trend}</h3><ol class="pa-trend">${weeks.map((w) => `<li${w === selected ? ' class="pa-selected"' : ''}>
      <strong>${score(w.average)}${w.average == null ? '' : '/10'}</strong><span class="pa-bar" aria-hidden="true"><i style="width:${(w.average ?? 0) * 10}%"></i></span><span>${weekName(w)}</span></li>`).join('')}</ol>`;
  }
  function stats(data, selected) {
    const pct = selected.total ? Math.round(selected.completed / selected.total * 100) : null;
    return `<section class="pa-section"><h3>${T.practice}</h3>
      <dl class="pa-metrics">${metric(T.average, score(selected.average), selected.average == null ? '' : '/10')}${metric(T.tests, selected.results.length)}${metric(T.completion, pct == null ? '—' : pct + '%', selected.total ? `${selected.completed}/${selected.total}` : T.noDue)}</dl>
      ${trend(data.weeks, selected)}<p class="pa-meta">${T.method}</p>
      <div class="pa-section"><h3>${T.history}</h3>${results(selected.results)}</div></section>`;
  }
  function results(rows) {
    if (!rows.length) return `<p>${T.emptyTests}</p>`;
    return `<div class="pa-table-wrap"><table class="pa-table"><thead><tr><th scope="col">${T.lesson}</th><th scope="col">${T.when}</th><th scope="col">${T.score}</th></tr></thead><tbody>${rows.slice(0, visible).map((row) => {
      const kind = T.kinds[row.kind];
      return `<tr><td>${row.title ? esc(row.title) : lessonLink(row.lesson_id, kind)}${row.lesson_id || row.title ? `<small>${kind}${row.number > 0 ? ' · ' + (row.number + 1) : ''}</small>` : ''}
        ${row.work_id ? button(row.follow_up ? 'paper-compare' : 'paper-review', row.follow_up ? T.compare : T.viewSubmission, false, row.work_id) : ''}</td><td>${time.format(row.at)}</td><td><strong>${score(row.score)}</strong></td></tr>`;
    }).join('')}</tbody></table></div>${rows.length > visible ? button('more', T.more) : ''}`;
  }
  function feedback(data) {
    const overdue = data.work.filter((item) => item.status === 'overdue').length;
    const review = data.review.map((r) => `<li><strong>${lessonLink(r.lesson_id, T.kinds[r.kind])}</strong><p>${T.review(score(r.from), score(r.score))}</p>
      ${lessons.get(r.lesson_id)?.count ? button('review-lesson', T.assignLessonReview, false, r.lesson_id) : ''}</li>`).join('');
    const high = data.high ? `<li><strong>${data.high.title ? esc(data.high.title) : lessonLink(data.high.lesson_id, T.kinds[data.high.kind])}</strong><p>${T.high(score(data.high.score))}</p></li>` : '';
    const gain = data.gain ? `<li><strong>${lessonLink(data.gain.lesson_id, T.kinds[data.gain.kind])}</strong><p>${T.gain(score(data.gain.from), score(data.gain.score))}</p></li>` : '';
    return `<div class="pa-feedback"><section class="pa-section pa-support"><h3>${T.focus}</h3>${overdue ? `<p><a href="#pa-work" data-act="overdue">${T.overdueCount(overdue)}</a></p>` : ''}${review ? `<ul>${review}</ul>` : overdue ? '' : `<p>${T.focusEmpty}</p>`}</section>
      <section class="pa-section pa-highlight"><h3>${T.highlights}</h3>${high || gain ? `<ul>${high}${gain}</ul>` : `<p>${T.highlightEmpty}</p>`}</section></div>`;
  }
  function classResults(classes, start) {
    const room = classes.find((item) => item.id === selectedClass) || classes[0];
    if (!room) return `<section class="pa-section" id="pa-classes"><h3>${T.classTitle}</h3><p>${T.classSetup}</p></section>`;
    const chosen = room.weeks.find((w) => w.start === start);
    const { homework, signals } = chosen;
    const pct = homework.assigned ? Math.round(homework.submitted / homework.assigned * 100) : null;
    const support = [signals.low ? T.classLow(chosen.test_count) : '', homework.overdue ? T.overdueCount(homework.overdue) : ''].filter(Boolean);
    const highlight = [signals.high ? T.classHigh(score(chosen.average)) : '', signals.improved ? T.classGain(score(signals.change)) : ''].filter(Boolean);
    const signalList = (title, rows, style) => rows.length ? `<div class="${style}"><h4>${title}</h4><ul>${rows.map((row) => `<li>${row}</li>`).join('')}</ul></div>` : '';
    const results = chosen.results.slice().reverse().map((item) => `<tr><td>${esc(item.title)}<small>${T.classKinds[item.mode]}</small>
      ${item.status === 'submitted' ? button('class-review', T.viewSubmission, false, room.id + '|' + item.code) : ''}</td>
      <td>${time.format(item.close_at)}</td><td class="${item.status === 'overdue' ? 'pa-overdue' : ''}">${T.classStates[item.status]}</td><td><strong>${score(item.score)}</strong></td></tr>`).join('');
    return `<section class="pa-section" id="pa-classes"><div class="pa-between"><h3>${T.classTitle}</h3>
      <label class="pa-select">${T.classSelect}<select name="classroom">${classes.map((item) => option(item.id, item.name, item === room)).join('')}</select></label></div>
      <dl class="pa-metrics">${metric(T.classAverage, score(chosen.average), chosen.average == null ? '' : '/10')}${metric(T.classTests, chosen.test_count)}
      ${metric(T.classCompletion, pct == null ? '—' : pct + '%', homework.assigned ? `${homework.submitted}/${homework.assigned}` : T.noDue)}</dl>
      ${trend(room.weeks, chosen)}<p class="pa-meta">${T.classMethod}</p>
      ${support.length || highlight.length ? `<div class="pa-feedback">${signalList(T.classFocus, support, 'pa-support')}${signalList(T.classHighlights, highlight, 'pa-highlight')}</div>` : ''}
      ${results ? `<div class="pa-table-wrap" role="region" aria-label="${T.classTitle}" tabindex="0"><table class="pa-table"><thead><tr><th scope="col">${T.lesson}</th><th scope="col">${T.classDue}</th><th scope="col">${T.classStatus}</th><th scope="col">${T.score}</th></tr></thead>
      <tbody>${results}</tbody></table></div>` : `<p class="pa-meta">${T.classEmpty}</p>`}</section>`;
  }
  function workList(data) {
    const sorted = data.work.slice().sort((a, b) => {
      const closed = (r) => !['pending', 'overdue'].includes(r.status);
      return closed(a) - closed(b) || (closed(a) ? b.due_at - a.due_at : a.due_at - b.due_at);
    });
    const rows = filter === 'all' ? sorted : sorted.filter((item) => item.status === filter);
    return `<section class="pa-section" id="pa-work"><div class="pa-between"><h3>${T.work} · ${esc(profileName(current))}</h3><label class="pa-select">${T.filter}<select name="filter">${option('all', T.all + ' (' + sorted.length + ')', filter === 'all')}${Object.entries(T.states).map(([id, label]) => option(id, label + ' (' + sorted.filter((item) => item.status === id).length + ')', filter === id)).join('')}</select></label></div>
      ${rows.length ? `<ul class="pa-work">${rows.map((item) => `<li><div><strong>${workTitle(item)}</strong><p class="pa-meta">${item.title ? T.kinds[item.kind] + ' · ' : ''}${T.due} ${day.format(item.due_at - 1)}${item.completed_at ? ' · ' + time.format(item.completed_at) : ''}</p>${item.note ? `<p>${esc(item.note)}</p>` : ''}</div>
        <div class="pa-actions"><span class="pa-state pa-${item.status}">${T.states[item.status]}${item.score == null ? '' : ' · ' + score(item.score) + '/10'}</span>
        ${item.completed_at && item.title ? button(item.follow_up ? 'paper-compare' : 'paper-review', item.follow_up ? T.compare : T.viewSubmission, false, item.id) : ''}
        ${item.completed_at && !item.title && lessons.get(item.lesson_id)?.count ? button('review-lesson', T.redoLesson, false, item.lesson_id) : ''}
        ${item.title && item.status !== 'cancelled' ? button('print-paper', T.print, false, item.id) : ''}
        ${['pending', 'overdue'].includes(item.status) ? (item.started_at ? '' : button('edit', T.edit, false, item.id)) + button('cancel', T.cancel, false, item.id) : ''}</div></li>`).join('')}</ul>` : sorted.length ? `<p>${T.workEmpty}</p>${button('show-all-work', vi ? 'Xem tất cả bài đã giao' : 'Show all assignments')}`
          : `<p>${vi ? 'Chưa có bài nào được giao.' : 'No assignments yet.'}</p>`}</section>`;
  }

  function missedQuestions(result) {
    const P = window.lmFamilyPaper;
    return result.review.filter((row) => P.reviewStatus(row) !== 'right');
  }
  function reviewLessons(missed, grade) {
    const totals = new Map();
    for (const row of missed) {
      let lesson = lessons.get(row.lesson_id);
      if (!lesson && row.lt) {
        const candidates = [...lessons.values()].filter((item) => item.count && item.title === row.lt &&
          (!(row.grade || grade) || item.grade === (row.grade || grade)));
        if (candidates.length === 1) lesson = candidates[0];
      }
      if (lesson?.count) totals.set(lesson, (totals.get(lesson) || 0) + 1);
    }
    return [...totals].sort((a, b) => b[1] - a[1]).slice(0, 3);
  }
  function comparisonBody(state, missed, advice) {
    const result = state.result, compare = result.comparison;
    const P = window.lmFamilyPaper;
    const changes = result.review.map((row, i) => P.comparisonStatus(compare.questions[i], row));
    const fixed = changes.filter((status) => status === 'fixed').length;
    const improved = changes.filter((status) => status === 'improved').length;
    const delta = Math.round((compare.after - compare.before) * 100) / 100;
    return `<section class="pa-comparison"><h4 id="pa-comparison-title" tabindex="-1">${T.compare}</h4>
      <p class="pa-meta">${T.compareBasis(result.review.length)}</p>
      <dl class="pa-metrics"><div><dt>${T.beforeReview}</dt><dd><strong>${score(compare.before)}</strong><span>/10</span></dd>
        <small>${compare.source_count > 1 ? T.mixedComparison(compare.source_count) : esc(compare.title) + ' · ' + time.format(compare.submitted_at)}</small></div>
        <div><dt>${T.afterReview}</dt><dd><strong>${score(compare.after)}</strong><span>/10</span></dd>
        <small>${esc(result.title)} · ${time.format(result.submitted_at)}</small></div>
        ${metric(T.scoreChange, (delta > 0 ? '+' : '') + score(delta))}</dl>
      <dl class="pa-metrics pa-compare-counts">${metric(T.fixedCount, fixed)}${metric(T.gainCount, improved)}${metric(T.remainingCount, missed.length)}</dl>
      ${advice}
      ${missed.length ? `<label class="pa-check pa-review-filter"><input type="checkbox" name="remainingOnly"${state.remainingOnly ? ' checked' : ''}> ${T.remainingOnly} (${missed.length})</label>` : ''}
      ${P.comparison(result.review, compare.questions, state.remainingOnly)}</section>`;
  }
  function submissionFollowUps(result) {
    if (!result.follow_ups?.length) return '';
    return `<section class="pa-section"><h4>${T.followUps}</h4><ul class="pa-work">${result.follow_ups.map((paper) =>
      `<li><div><strong>${esc(paper.title)}</strong><p class="pa-meta">${paper.completed_at ? time.format(paper.completed_at) : T.pendingComparison}</p></div>
      ${paper.completed_at ? button('paper-compare', T.compare, false, paper.id) : ''}</li>`).join('')}</ul></section>`;
  }
  function submissionBody(state) {
    if (state.error) return `<p role="status">${esc(T[state.error] || T.network)}</p>`;
    const result = state.result;
    if (!result) return `<p role="status">${T.load}</p>`;
    const points = result.max > 0 ? score(result.got / result.max * 10) + '/10' : '—';
    const intro = `<h4>${esc(result.title)}</h4><p>${T.submittedWhen} ${time.format(result.submitted_at)} · <strong>${points}</strong></p>`;
    if (!result.review) return intro + `<p>${T.answerRelease(time.format(result.key_at))}</p>`;
    const P = window.lmFamilyPaper, missed = missedQuestions(result);
    const totals = { right: 0, partial: 0, wrong: 0, blank: 0 };
    result.review.forEach((row) => totals[P.reviewStatus(row)]++);
    const suggested = reviewLessons(missed, result.grade);
    const advice = `<section class="pa-review-advice"><h4>${T.reviewIdeas}</h4>${missed.length ?
        `<p>${T.reviewAdvice}${missed.length > MAX_PAPER ? ' ' + T.reviewLimit(MAX_PAPER) : ''}</p>
        <div class="pa-actions">${button('review-missed', T.retryMissed, true)}</div>${suggested.length ?
        `<ul class="pa-work">${suggested.map(([lesson, n]) => `<li><span>${lessonLink(lesson.id)} · ${T.questionCount(n)}</span>
          ${button('review-lesson', T.assignLessonReview, false, lesson.id)}</li>`).join('')}</ul>` : ''}` : `<p>${T.reviewNone}</p>`}</section>`;
    const followUps = submissionFollowUps(result);
    if (result.comparison && !result.comparison.unavailable) {
      return comparisonBody(state, missed, advice) + followUps;
    }
    return intro + (result.comparison?.unavailable ? `<p>${T.comparison_unavailable}</p>` : '') +
      `<dl class="pa-metrics pa-review-metrics">${Object.entries(totals).map(([status, n]) => metric(T.reviewCounts[status], n)).join('')}</dl>` + advice + followUps +
      `
      ${missed.length ? `<label class="pa-check pa-review-filter"><input type="checkbox" name="missedOnly"${state.missedOnly ? ' checked' : ''}> ${T.onlyMissed} (${missed.length}/${result.review.length})</label>` : ''}
      ${P.review(result.review, state.missedOnly)}`;
  }
  function submissionPanel() {
    if (!submission || submission.owner !== current) return '';
    return `<section class="pa-section pa-submission" id="pa-submission" aria-labelledby="pa-submission-title">
      <div class="pa-between"><h3 id="pa-submission-title" tabindex="-1">${T.submission} · ${esc(profileName(current))}</h3>
      ${button('close-submission', T.closeSubmission)}</div>${submissionBody(submission)}</section>`;
  }
  async function openSubmission(action, id) {
    const [classId, assignment] = action === 'class-review' ? id.split('|') : ['', id];
    const state = { owner: current, action, originalId: id, assignment, classId, missedOnly: false, remainingOnly: false };
    submission = state;
    render();
    const heading = app.querySelector('#pa-submission-title');
    heading?.focus();
    const result = await post(action === 'paper-compare' ? 'paper-review' : action, { code: state.owner.code, id: assignment, class_id: classId });
    if (submission !== state || current !== state.owner) return;
    const focus = document.activeElement === heading;
    state.result = result.error ? null : result;
    state.error = result.error;
    render();
    if (focus) (app.querySelector('#pa-comparison-title') || app.querySelector('#pa-submission-title'))?.focus();
  }
  function startReview(plan) {
    if (!canDiscard()) return;
    preview = undefined;
    activeForm = undefined;
    reviewDraft = plan;
    edit = null;
    render();
    app.querySelector('#pa-assignment [name="due"]').focus();
  }

  function resolveTopic(item) {
    if (item.grade && item.topic_id) {
      const key = item.grade + '/' + item.topic_id;
      return topicIndex.get(key) || { key, title: item.topic || item.lesson || T.topicUnknown, grade: item.grade };
    }
    const lesson = lessons.get(item.lesson_id);
    if (lesson?.topic && (!item.grade || item.grade === lesson.grade)) return lesson.topic;
    if (item.lesson) {
      const matches = [...lessons.values()].filter((candidate) => candidate.title === item.lesson &&
        (!item.grade || candidate.grade === item.grade));
      const topics = new Set(matches.map((candidate) => candidate.topic.key));
      if (topics.size === 1) return matches[0].topic;
      return { key: (item.grade || '') + '/lesson/' + item.lesson, title: item.lesson, grade: item.grade };
    }
    return { key: (item.grade || '') + '/unlabelled', title: item.topic || T.topicUnknown, grade: item.grade };
  }
  function topicName(topic) {
    return /^g\d+$/.test(topic.grade || '') ? T.paperGrade + ' ' + topic.grade.slice(1) + ' · ' + topic.title : topic.title;
  }
  function topicHistory(topic, showAll) {
    const rounds = showAll ? topic.rounds : topic.rounds.slice(-8);
    return `<section class="pa-section"><h4>${T.topicHistory}</h4><ol class="pa-topic-history">${rounds.map((round) =>
      `<li><div><strong>${esc(round.title)}</strong><p class="pa-meta">${time.format(round.at)} · ${T.questionCount(round.count)}</p></div>
      <div class="pa-topic-points"><meter min="0" max="10" value="${round.score}" aria-label="${T.score}"></meter><strong>${score(round.score)}/10</strong></div>
      ${button('paper-review', T.viewSubmission, false, round.id)}</li>`).join('')}</ol>
      ${topic.rounds.length > 8 && !showAll ? button('topic-rounds', T.showRounds) : ''}</section>`;
  }
  function topicMistakes(topic, showAll) {
    const mistakeRows = showAll ? topic.remaining : topic.remaining.slice(0, 5);
    const groups = window.lmFamilyTopics.reviewGroups(topic);
    return `<section class="pa-review-advice"><h4>${T.withinTopic}</h4>${mistakeRows.length ?
      `<ul class="pa-work pa-topic-mistakes">${mistakeRows.map(({ item, attempt, streak, partStreaks }) => {
        const parts = partStreaks.flatMap((n, i) => n >= 2 ? ['abcd'[i]] : []);
        return `<li><div><strong>${esc(item.prompt || T.questionInPaper(item.index + 1))}</strong>
          <p class="pa-meta">${T.questionInPaper(item.index + 1)} · ${esc(attempt.title)}${streak > 1 ? ' · ' + T.repeatedCount(streak) : ''}</p>
          ${parts.length ? `<p class="pa-meta">${T.repeatedParts(parts.join(', '))}</p>` : ''}</div></li>`;
      }).join('')}</ul>
      ${topic.remaining.length > 5 ? button('topic-issues', showAll ? T.hideIssues : T.showIssues) : ''}
      <ul class="pa-work">${(showAll ? groups : groups.slice(0, 5)).map((group) =>
        `<li><span>${T.basedOn} <strong>${esc(group.title)}</strong> · ${T.questionCount(group.indexes.length)}</span>
          ${button('topic-assign', T.topicReview, true, group.id)}</li>`).join('')}</ul>` :
      `<p>${T.topicResolved}</p>`}</section>`;
  }
  function drawTopicPanel() {
    const host = app.querySelector('#pa-topics-body'), state = topicState;
    if (!host) return;
    if (!state || state.owner !== current) { host.textContent = T.load; return; }
    const { topics, attempts } = state;
    if (!topics.length) {
      host.innerHTML = state.error ? `<p role="status">${T.topicLoadError}</p>${button('topic-reload', T.loadTopics)}` :
        `<p role="status">${state.loading ? T.load : T.topicEmpty}</p>`;
      return;
    }
    const topic = topics.find((candidate) => candidate.key === state.key) || topics[0];
    state.key = topic.key;
    const latest = topic.rounds.at(-1);
    host.innerHTML = `<div class="pa-between"><label class="pa-select">${T.topicSelect}<select name="progressTopic">${topics.map((item) =>
       option(item.key, topicName(item), item === topic)).join('')}</select></label>
       <span class="pa-state pa-topic-${topic.status}">${T.topicStatus[topic.status]}</span></div>
      <dl class="pa-metrics">
      ${metric(T.topicLatest, score(latest.score), '/10')}${metric(T.fixedInTopic, topic.fixed)}${metric(T.repeatedIssues, topic.repeat.length)}</dl>
      ${topicHistory(topic, state.showRounds)}${topicMistakes(topic, state.showIssues)}
      <p class="pa-meta">${T.steadyRule}</p>
      <div class="pa-actions"><p class="pa-meta" role="status">${T.topicRounds(attempts.length)}${state.error ? ' · ' + T.topicLoadError : ''}</p>
      ${state.next ? button('topic-more', state.loading ? T.load : T.topicMore) : ''}</div>`;
    const more = host.querySelector('[data-act="topic-more"]');
    if (more) more.disabled = state.loading;
    if (busy) lockControls(true);
  }
  async function loadTopics(older = false) {
    let state = topicState;
    if (!older) {
      state = { owner: current, key: state?.key, topics: [], attempts: [], next: null };
      topicState = state;
    }
    if (!state || state.owner !== current || state.loading || (older && !state.next)) return;
    state.loading = true;
    drawTopicPanel();
    const data = await post('topics', { code: state.owner.code, before: older ? state.next : null });
    if (topicState !== state || current !== state.owner) return;
    state.loading = false;
    state.error = data.error;
    if (!data.error) {
      const previous = new Set(state.attempts.map((item) => item.id));
      state.attempts.push(...data.attempts.filter((item) => !previous.has(item.id)));
      state.next = data.next;
      state.topics = window.lmFamilyTopics.summarize(state.attempts, resolveTopic);
    }
    const focused = app.querySelector('#pa-topics-body')?.contains(document.activeElement);
    drawTopicPanel();
    drawWeeklyPlan();
    if (focused) app.querySelector('[name="progressTopic"]')?.focus();
  }
  function drawWeeklyPlan(recommendation) {
    const host = app.querySelector('#pa-week-plan'), owner = current;
    if (!host || !owner?.data?.week_start) return;
    const { now, week_start: monday, plans } = owner.data;
    window.lmFamilyPlan?.mount(host, {
      owner, name: profileName(owner), now, monday, plans, lessons, weakLessons: owner.data.review, work: owner.data.work,
      topics: topicState?.owner === owner ? topicState.topics : [],
      post: (action, body) => post(action, { ...body, code: owner.code }),
      isCurrent: () => current === owner,
      refresh: () => view(owner)
    }, recommendation);
    if (busy) lockControls(true);
  }
  function drawWeeklyRecap() {
    const host = app.querySelector('#pa-week-recap'), owner = current;
    if (!host || !owner?.data?.week_start) return;
    const { now, week_start: monday, weeks, plans, work } = owner.data;
    window.lmFamilyRecap?.mount(host, {
      owner, now, monday, weeks, plans, work, lessons, resolveTopic, maxPaper: MAX_PAPER,
      post: (action, body) => post(action, { ...body, code: owner.code }),
      isCurrent: () => current === owner,
      isBusy: () => busy,
      openPlan: drawWeeklyPlan,
      openReview: async (picks, attached, onAssigned) => {
        if (busy) return T.load;
        const draft = await post('review-draft', { code: owner.code, picks });
        if (current !== owner || !attached() || busy) return;
        if (!draft.items) return T[draft.error] || T.network;
        const rows = draft.items.map((item) => ({ item, level: rowLevel(item) }));
        startReview({ rows, picks, onAssigned, title: T.recurringReviewTitle, note: T.reviewNote });
      }
    });
  }
  function prepareReview(result, id, classId, indexes, title = result.title) {
    const rows = indexes.slice(0, MAX_PAPER).map((index) => result.review[index]).map((item) => ({
      item: { ...item, grade: item.grade || result.grade }, level: rowLevel(item)
    }));
    const source = { id, class_id: classId, indexes: indexes.slice(0, MAX_PAPER), submitted_at: result.submitted_at };
    if (rows.length) startReview({ rows, source, title: T.reviewTitle(title).slice(0, 90), note: T.reviewNote });
  }
  async function assignTopicReview(control) {
    const state = topicState, topic = state?.topics.find((item) => item.key === state.key);
    const group = topic && window.lmFamilyTopics.reviewGroups(topic).find((item) => item.id === control.dataset.id);
    if (!group || state.owner !== current) return;
    control.disabled = true;
    const result = await post('paper-review', { code: state.owner.code, id: group.id });
    if (topicState !== state || state.owner !== current || state.key !== topic.key) return;
    if (!result.review || result.submitted_at !== group.at || group.indexes.some((i) => !result.review[i])) {
      app.querySelector('.pa-status').textContent = T[result.error] || T.review_unavailable;
      control.disabled = false;
      return;
    }
    prepareReview(result, group.id, '', group.indexes, topic.title);
  }

  function lockControls(locked) {
    if (locked) app.querySelectorAll('button:enabled, select:enabled, input:enabled, textarea:enabled').forEach((control) => {
      control.dataset.paLocked = '';
      control.disabled = true;
    });
    else app.querySelectorAll('[data-pa-locked]').forEach((control) => {
      control.disabled = false;
      delete control.dataset.paLocked;
    });
  }
  function render(message = '') {
    const data = current?.data;
    const selected = data?.weeks[week ?? data.weeks.length - 1];
    const restore = activeForm && activeForm.owner === current && activeForm.id === edit ? activeForm.form : null;
    app.innerHTML = `<header class="pa-header"><h2>${T.title}</h2><p>${T.lead}</p></header>
      ${current ? `<div class="pa-between pa-toolbar"><label class="pa-select">${T.child}<select name="profile">${profiles.map((p, i) => option(i, profileName(p), p === current)).join('')}</select></label>
        <div class="pa-actions">${data && catalog.length ? button('assign', T.addWork, true) : ''}${button('refresh', T.refresh)}${button('add', T.add)}${button('remove', T.remove)}</div></div>` : ''}
      ${addForm()}<p class="pa-status" role="status">${esc(message || current?.error || '')}</p>
      ${data ? `<p class="pa-meta">${T.synced} ${time.format(data.at)}${!catalogReady ? ` · ${T.catalogError}` : ''}</p>
        <nav class="pa-jumps" aria-label="${vi ? 'Xem nhanh' : 'Quick links'}">
          <a href="#pa-week">${vi ? 'Theo tuần' : 'By week'}</a>
          <a href="#pa-topics">${vi ? 'Chủ đề' : 'Topics'}</a>
          <a href="#pa-classes">${vi ? 'Lớp học' : 'Classes'}</a>
          <a href="#pa-work">${vi ? 'Bài đã giao' : 'Assignments'}</a>
        </nav>${assignmentForm(data)}${submissionPanel()}${feedback(data)}
        <section class="pa-section pa-week-plan pa-week-recap" id="pa-week-recap"></section>
        <section class="pa-section pa-week-plan" id="pa-week-plan"></section>
        <div class="pa-section" id="pa-week"><label class="pa-select">${T.week}<select name="week">${data.weeks.map((w, i) => option(i, weekName(w), w === selected)).join('')}</select></label></div>
        ${stats(data, selected)}<section class="pa-section" id="pa-topics" aria-labelledby="pa-topics-title"><h3 id="pa-topics-title">${T.topicProgress}</h3>
          <p class="pa-meta">${T.topicScope}</p><div id="pa-topics-body"></div></section>
        ${classResults(data.classes || [], selected.start)}${workList(data)}` : ''}`;
    const form = app.querySelector('#pa-assignment');
    if (form && restore) form.replaceWith(restore);
    else if (preview) preview = undefined;
    activeForm = form ? { owner: current, id: edit, form: restore || form } : undefined;
    drawTopicPanel();
    drawWeeklyRecap();
    drawWeeklyPlan();
    lockControls(busy);
  }
  // Check the actual draft so browsing topics alone never triggers a warning.
  function canDiscard() {
    const form = activeForm?.form;
    if (!form || !form.isConnected) return true;
    const f = form.elements;
    const changed = preview?.form === form || reviewDraft || f.lesson?.value ||
      paperDrafts.get(form)?.selected.size ||
      ['title', 'note', 'due', 'duration', 'count'].some((name) => {
        const field = f.namedItem(name);
        return field && field.value !== field.defaultValue;
      });
    if (!changed) return true;
    const child = profileName(current);
    return window.confirm(vi ? 'Bỏ phần đang soạn cho ' + child + '? Các thay đổi chưa lưu sẽ mất.'
      : 'Discard the draft for ' + child + '? Unsaved changes will be lost.');
  }
  function selectProfile(p) {
    preview = undefined; current = p; edit = undefined; reviewDraft = undefined; submission = undefined; topicState = undefined;
    week = null; selectedClass = undefined; filter = 'all'; visible = 12;
  }
  async function view(p) {
    busy = true;
    render(T.load);
    const [data] = await Promise.all([post('view', { code: p.code }), loadCatalog()]);
    p.error = data.error ? T[data.error] || T.network : '';
    if (!data.error) { p.data = data; p.nick = data.nick; remember(); }
    else if (data.error === 'no_family') p.data = null;
    busy = false;
    render();
    if (!data.error) loadTopics();
  }

  app.addEventListener('change', (event) => {
    const input = event.target;
    if (busy) return;
    switch (input.name) {
      case 'profile':
        if (!canDiscard()) { input.value = String(profiles.indexOf(current)); return; }
        selectProfile(profiles[Number(input.value)]); openAdd = false; view(current); break;
      case 'grade': input.form.elements.lesson.innerHTML = lessonOptions(Number(input.value)); break;
      case 'kind': changeKind(input.form); break;
      case 'paperGrade': {
        const draft = draftFor(input.form), n = draft.selected.size;
        if (n && !window.confirm(vi ? 'Đổi lớp sẽ bỏ ' + n + ' câu đã chọn. Đổi lớp?'
          : 'Changing grade will remove ' + n + ' selected questions. Change grade?')) {
          input.value = draft.grade;
          return;
        }
        input.form.elements.onlyPicked.checked = false;
        current.grade = input.value;
        remember();
        topics(input.form);
        break;
      }
      case 'topic': loadPaperTopic(input.form); break;
      case 'progressTopic':
        topicState.key = input.value;
        topicState.showRounds = false;
        topicState.showIssues = false;
        drawTopicPanel();
        app.querySelector('[name="progressTopic"]').focus();
        break;
      case 'missedOnly':
        if (submission?.owner === current) {
          submission.missedOnly = input.checked;
          render();
          app.querySelector('[name="missedOnly"]').focus();
        }
        break;
      case 'remainingOnly':
        if (submission?.owner === current) {
          submission.remainingOnly = input.checked;
          render();
          app.querySelector('[name="remainingOnly"]').focus();
        }
        break;
      case 'paperLevel':
      case 'selectWay':
      case 'onlyPicked': draftFor(input.form).limit = QUESTION_PAGE; drawPicker(input.form); break;
      case 'pickQuestion': {
        const form = input.form, draft = draftFor(form);
        const row = draft.visible[Number(input.value)];
        if (!row) break;
        if (input.checked && draft.selected.size >= MAX_PAPER) {
          input.checked = false;
          pickerStatus(form, T.maxQuestions);
          break;
        }
        if (input.checked) draft.selected.set(row.key, row);
        else draft.selected.delete(row.key);
        if (form.elements.onlyPicked.checked) {
          drawPicker(form);
          const remaining = form.querySelectorAll('input[name="pickQuestion"]');
          (remaining[Math.min(Number(input.value), remaining.length - 1)] ||
            form.querySelector('[data-act="resume-picking"]') || form.elements.onlyPicked).focus();
        } else pickerStatus(form);
        break;
      }
      case 'week': week = Number(input.value); visible = 12; render(); app.querySelector('[name="week"]').focus(); break;
      case 'classroom': selectedClass = input.value; render(); app.querySelector('[name="classroom"]').focus(); break;
      case 'filter': filter = input.value; render(); app.querySelector('[name="filter"]').focus(); break;
    }
  });
  app.addEventListener('click', async (event) => {
    const control = event.target.closest('[data-act]');
    if (!control || busy) return;
    switch (control.dataset.act) {
      case 'fix-code': {
        const field = control.form.elements.code;
        const at = field.value.search(/[^23456789ABCDEFGHJKMNPQRSTUVWXYZ\s-]/i);
        field.focus();
        if (at >= 0) field.setSelectionRange(at, at + 1);
        break;
      }
      case 'show-all-work':
        filter = 'all';
        render();
        app.querySelector('[name="filter"]').focus();
        break;
      case 'add': openAdd = true; render(); app.querySelector('[name="code"]').focus(); break;
      case 'close-add': openAdd = false; render(); app.querySelector('[data-act="add"]').focus(); break;
      case 'refresh': openAdd = false; view(current); break;
      case 'remove':
        if (!window.confirm(vi ? 'Bỏ ' + profileName(current) + ' khỏi thiết bị này? Dữ liệu học vẫn còn. Bạn cần mã để kết nối lại.'
          : 'Remove ' + profileName(current) + ' from this device? Learning records are kept. You will need the code to reconnect.')) return;
        profiles = profiles.filter((p) => p !== current); remember(); selectProfile(profiles[0]); openAdd = !current;
        if (current) view(current); else render();
        break;
      case 'assign':
      case 'edit':
        if (activeForm && (reviewDraft || (control.dataset.id || null) !== edit) && !canDiscard()) return;
        if (reviewDraft) { activeForm = undefined; reviewDraft = undefined; }
        edit = control.dataset.id || null; render();
        const editor = app.querySelector('#pa-assignment');
        const target = preview?.form === editor ? editor.querySelector('#pa-preview-heading') :
          editor.querySelector(edit ? '[name="due"]' : '[name="kind"]');
        target?.focus();
        break;
      case 'close-edit':
        if (!canDiscard()) return;
        edit = undefined; reviewDraft = undefined; render(); app.querySelector('[data-act="assign"], [data-act="refresh"]').focus(); break;
      case 'paper-review':
      case 'class-review':
      case 'paper-compare':
        await openSubmission(control.dataset.act, control.dataset.id);
        break;
      case 'close-submission': {
        const previous = submission;
        submission = undefined;
        render();
        const trigger = [...app.querySelectorAll('[data-act="' + previous.action + '"]')].find((b) => b.dataset.id === previous.originalId);
        (trigger || app.querySelector('[data-act="refresh"]'))?.focus();
        break;
      }
      case 'review-lesson': {
        const lesson = lessons.get(control.dataset.id);
        if (lesson?.count) startReview({ lesson });
        break;
      }
      case 'review-missed':
        if (submission?.owner === current && submission.result?.review) {
          const result = submission.result;
          const missed = missedQuestions(result).slice(0, MAX_PAPER);
          prepareReview(result, submission.assignment, submission.classId, missed.map((item) => result.review.indexOf(item)));
        }
        break;
      case 'topic-reload': loadTopics(); break;
      case 'topic-more': loadTopics(true); break;
      case 'topic-rounds': topicState.showRounds = true; drawTopicPanel(); app.querySelector('[name="progressTopic"]').focus(); break;
      case 'topic-issues': topicState.showIssues = !topicState.showIssues; drawTopicPanel(); app.querySelector('[data-act="topic-issues"]')?.focus(); break;
      case 'topic-assign': await assignTopicReview(control); break;
      case 'jump-title': control.form.elements.namedItem('title').focus(); break;
      case 'jump-picks':
      case 'resume-picking': {
        const form = control.form;
        form.elements.onlyPicked.checked = control.dataset.act === 'jump-picks' && draftFor(form).selected.size > 0;
        drawPicker(form);
        form.elements.onlyPicked.focus();
        break;
      }
      case 'use-available': {
        const form = control.form, draft = draftFor(form);
        const n = matchingRows(form, draft).length;
        if (!draft.loading && n > 0 && n <= MAX_PAPER && form.elements.count.valueAsNumber > n) {
          form.elements.count.value = n;
          suggestCount(form);
          pickerStatus(form);
          form.elements.count.focus();
        }
        break;
      }
      case 'more-questions': {
        const form = control.form, draft = draftFor(form), firstNew = draft.limit;
        draft.limit += QUESTION_PAGE;
        drawPicker(form);
        form.querySelector(`input[name="pickQuestion"][value="${firstNew}"]`)?.focus();
        break;
      }
      case 'retry-questions': {
        const form = control.form;
        if (draftFor(form).bank) loadPaperTopic(form);
        else topics(form);
        break;
      }
      case 'edit-title':
      case 'back-to-editor': backToEditor(control.form); break;
      case 'print-preview':
        if (preview?.form === control.form && preview.recipient === current) window.lmFamilyPaper.print(preview.printable);
        break;
      case 'confirm-paper':
        if (preview?.form === control.form && preview.recipient === current) {
          await mutate('assign', preview.body, control.form.querySelector('[data-preview-status]'));
        }
        break;
      case 'cancel':
        if (canDiscard() && window.confirm(T.cancelConfirm)) await mutate('cancel', { id: control.dataset.id });
        break;
      case 'print-paper': {
        const paper = await post('paper-preview', { id: control.dataset.id, code: current.code });
        if (paper.items) window.lmFamilyPaper.print(paper);
        else app.querySelector('.pa-status').textContent = T[paper.error] || T.network;
        break;
      }
      case 'overdue':
        event.preventDefault(); filter = 'overdue'; render(); app.querySelector('[name="filter"]').focus(); break;
      case 'more': visible += 12; render(); app.querySelector('.pa-table tbody tr:nth-child(' + (visible - 11) + ')')?.scrollIntoView({ block: 'nearest' }); break;
    }
  });
  async function mutate(action, body, message = app.querySelector('.pa-status')) {
    busy = true;
    lockControls(true);
    message.textContent = T.load;
    const outcome = await post(action, { code: current.code, ...body });
    if (outcome.error && outcome.error !== 'no_family') {
      busy = false;
      lockControls(false);
      message.textContent = T[outcome.error] || T.network;
      return;
    }
    if (action === 'assign' && !outcome.error && body.review_picks) reviewDraft?.onAssigned();
    edit = undefined;
    reviewDraft = undefined;
    submission = undefined;
    await view(current);
    if (!current.error) render(action === 'cancel' ? T.cancelled : T.saved);
  }
  app.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (busy) return;
    const form = event.target, fields = new FormData(form);
    if (form.id === 'pa-assignment') {
      if (preview?.form === form) return;
      const payload = { id: edit, lesson: fields.get('lesson'), due: fields.get('due'), note: fields.get('note'), kind: fields.get('kind') };
      if (reviewDraft) {
        if (!form.reportValidity()) return;
        const { lesson, rows } = reviewDraft;
        payload.kind = lesson ? 'lesson' : 'worksheet';
        payload.title = lesson ? lesson.title : fields.get('title').trim();
        if (!payload.title) { form.elements.title.focus(); return; }
        if (lesson) payload.lesson = lesson.id;
        else {
          payload.request_id = requestId();
          if (reviewDraft.picks) payload.review_picks = reviewDraft.picks;
          else {
            payload.items = paperItems(rows);
            payload.review_of = reviewDraft.source;
          }
        }
        showPreview(form, payload, rows || []);
        return;
      }
      if (payload.kind && payload.kind !== 'lesson') {
        if (!form.reportValidity()) return;
        let rows;
        try { rows = chooseItems(form, Number(fields.get('count'))); }
        catch (error) { pickerStatus(form, error.message); return; }
        payload.items = paperItems(rows);
        payload.title = fields.get('title').trim();
        if (!payload.title) { pickerStatus(form, T.bad_name); form.elements.title.focus(); return; }
        payload.duration_min = fields.get('duration');
        payload.request_id = requestId();
        current.grade = fields.get('paperGrade');
        remember();
        showPreview(form, payload, rows);
        return;
      }
      await mutate(edit ? 'edit' : 'assign', payload);
      return;
    }
    const code = codeOf(fields.get('code'));
    const message = form.querySelector('[data-connect-status]');
    if (!validCode(code)) { message.textContent = T.bad_parent_code; form.elements.code.focus(); return; }
    busy = true;
    lockControls(true);
    message.textContent = T.load;
    const [data] = await Promise.all([post('view', { code }), loadCatalog()]);
    busy = false;
    if (data.error) {
      lockControls(false);
      message.textContent = T[data.error] || T.network;
      return;
    }
    if (!canDiscard()) {
      lockControls(false);
      message.textContent = '';
      return;
    }
    let profile = profiles.find((p) => p.code === code);
    if (!profile) { profile = { code }; profiles.push(profile); }
    Object.assign(profile, { nick: data.nick, data, remember: fields.has('remember'), error: '' });
    remember(); selectProfile(profile); openAdd = false; render();
    loadTopics();
    app.querySelector('[name="profile"]').focus();
  });

  if (current) view(current); else render();
})();
