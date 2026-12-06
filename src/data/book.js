// 저자의 책 정보. 판매처가 열리면 stores의 url만 채우면 버튼이 자동으로 바뀐다.
const book = {
  title: 'AI 도입의 승부는 변화관리다',
  subtitle: '사람의 행동과 일하는 방식을 바꿔 AI를 성과로 만드는 법',
  author: '강영선',
  publisher: '청춘미디어',
  published: '2026년 11월',
  pages: '216쪽',
  isbn: '9791193430163',
  cover: 'https://image.yes24.com/goods/202593415/XL',
  coverWidth: 811,
  coverHeight: 1200,
  pitch:
    'Copilot과 생성형 AI를 들여왔는데 일하는 방식은 그대로라면, 이 책이 그다음 단계를 다룹니다. 문서가 작성·검토·승인을 거치는 실제 흐름에서 어디가 막히는지, 팀이 믿고 쓸 자료와 검토 책임을 어떻게 정하는지, 절약한 시간을 실제 성과로 증명하고 90일 뒤 다른 팀으로 넓히는 기준까지 현장의 언어로 정리했습니다.',
  parts: [
    ['1부', 'AI를 도입했는데, 일은 왜 그대로일까'],
    ['2부', '도구를 배웠다면, 이제 일하는 방식을 바꿀 차례다'],
    ['3부', '잘 쓰던 팀도 멈춘다, 변화에는 운영이 필요하다'],
    ['4부', '성과를 증명하고, 다음 팀에서도 작동하게 하라'],
  ],
  readers: [
    ['경영진·CIO', '절약한 시간과 실제 비용 절감을 구분하고, 확대 여부를 판단할 근거가 필요할 때'],
    ['AI·DX 추진 담당', '라이선스를 배포한 뒤 활용이 늘지 않아 다음 단계를 설계해야 할 때'],
    ['팀장·실무 리더', '팀의 검토·승인 흐름을 바꿔 AI가 실제로 일을 줄이게 하고 싶을 때'],
  ],
  stores: [
    {name: '교보문고', url: 'https://product.kyobobook.co.kr/detail/S000222076291'},
    {name: '영풍문고', url: 'https://www.ypbooks.co.kr/books/202611278856701018'},
    {name: '예스24', url: 'https://www.yes24.com/product/goods/202593415'},
    {name: '알라딘', url: 'https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=408029656'},
  ],
};

export default book;
