export interface Question {
  id: number;
  text: string;
  options: {
    label: string;
    value: number;
  }[];
}

export const quizQuestions: Question[] = [
  {
    id: 1,
    text: "Bạn có cảm thấy đầu óc trống rỗng, khó tập trung vào công việc ngay cả khi cố gắng?",
    options: [
      { label: "Không bao giờ", value: 0 },
      { label: "Thỉnh thoảng", value: 1 },
      { label: "Thường xuyên", value: 2 },
      { label: "Hầu như mỗi ngày", value: 3 },
    ],
  },
  {
    id: 2,
    text: "Bạn có thường xuyên cảm thấy kiệt sức, mất năng lượng ngay từ đầu ngày?",
    options: [
      { label: "Không bao giờ", value: 0 },
      { label: "Thỉnh thoảng", value: 1 },
      { label: "Thường xuyên", value: 2 },
      { label: "Hầu như mỗi ngày", value: 3 },
    ],
  },
  {
    id: 3,
    text: "Bạn có cảm thấy khó khăn trong việc ghi nhớ thông tin hoặc đưa ra quyết định đơn giản?",
    options: [
      { label: "Không bao giờ", value: 0 },
      { label: "Thỉnh thoảng", value: 1 },
      { label: "Thường xuyên", value: 2 },
      { label: "Hầu như mỗi ngày", value: 3 },
    ],
  },
  {
    id: 4,
    text: "Bạn có cảm thấy công việc trở nên vô nghĩa, mất đi động lực phấn đấu?",
    options: [
      { label: "Không bao giờ", value: 0 },
      { label: "Thỉnh thoảng", value: 1 },
      { label: "Thường xuyên", value: 2 },
      { label: "Hầu như mỗi ngày", value: 3 },
    ],
  },
  {
    id: 5,
    text: "Bạn có thường xuyên cảm thấy căng thẳng, lo âu không rõ nguyên nhân?",
    options: [
      { label: "Không bao giờ", value: 0 },
      { label: "Thỉnh thoảng", value: 1 },
      { label: "Thường xuyên", value: 2 },
      { label: "Hầu như mỗi ngày", value: 3 },
    ],
  },
];
