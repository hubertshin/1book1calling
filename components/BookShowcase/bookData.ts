export interface Book {
  id: number;
  image: string;
  title: string;
  subtitle: string;
}

export const books: Book[] = [
  { id: 1, image: '/books/book-01.webp', title: '흔들리지 않는 사람', subtitle: '내가 걸어온 길, 내가 걸어갈 길' },
  { id: 2, image: '/books/book-02.webp', title: '다시, 첫 마음으로', subtitle: '국민 곁에서 30년' },
  { id: 3, image: '/books/book-03.webp', title: '당신에게 보내는 편지', subtitle: '정치가 전하지 못한 말들' },
  { id: 4, image: '/books/book-04.webp', title: '손을 잡는 이유', subtitle: '현장에서 배운 정치' },
  { id: 5, image: '/books/book-05.webp', title: '더 먼 내일을 위해', subtitle: '한 사람의 작은 시작' },
  { id: 6, image: '/books/book-06.webp', title: '함께 걷는 사람들', subtitle: '혼자가 아닌 정치' },
  { id: 7, image: '/books/book-07.webp', title: '멈추지 않겠습니다', subtitle: '달려온 날들, 달려갈 날들' },
  { id: 8, image: '/books/book-08.webp', title: '일하는 사람의 자리', subtitle: '현장이 답이다' },
  { id: 9, image: '/books/book-09.webp', title: '제 목소리를 들어주십시오', subtitle: '광장에서 시작된 약속' },
  { id: 10, image: '/books/book-10.webp', title: '생각하는 힘', subtitle: '원칙과 소신의 기록' },
];
