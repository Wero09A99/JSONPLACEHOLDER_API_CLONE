import { Post } from './posts.seed';

export interface Comment {
  id: number;
  postId: number;
  name: string;
  email: string;
  body: string;
  post?: Post;
}

function generateComments(count: number): Comment[] {
  const names = [
    'id labore ex et quam laborum',
    'quo vero reiciendis velit similique earum',
    'odio adipisci rerum aut animi',
    'alias odio sit',
    'vero eaque aliquid doloribus et culpa',
    'et fugit eligendi dolorem',
    'dolorum autem eos',
    'aut amet sed',
    'ut praesentium sit',
    'molestias et ea',
    'quo et expedita modi',
    'rem voluptates animi',
    'qui ullam ratione',
    'doloremque illum aliquid',
    'in quia repellat facilis',
    'sint sit consequatur',
    'fugiat quo eos',
    'rem totam corporis',
    'incidunt qui explicabo',
    'sed ab est est',
    'natus quia atque',
    'est molestiae non',
    'enim iste nisi',
    'nam corporis officiis',
    'autem sunt sed',
    'ipsam consequatur velit',
    'et occaecati asperiores',
    'animi voluptas dolore',
    'ut perspiciatis explicabo',
    'ut aspernatur voluptatum',
    'repudiandae voluptatem qui',
    'officia beatae optio',
    'reiciendis voluptatem quae',
    'tempore et qui voluptatem',
    'voluptatem voluptatem qui',
  ];

  const emails = [
    'Eliseo@gardner.biz',
    'Jayne_Kuhic@sydney.com',
    'Nikita@garfield.biz',
    'Lew@alysha.tv',
    'Hayden@althea.biz',
    'Presley.Mueller@myrl.com',
    'Dallas@ole.me',
    'Mallory_Kunze@marie.org',
    'Meghan_Littel@rene.us',
    'Carmen_Keeling@caroline.name',
    'Veronica_Goodwin@timmothy.net',
    'Oswald.Vandervort@leanne.org',
    'Kariane@jadyn.tv',
    'Nathan@solon.io',
    'Maynard.Hodkiewicz@roberta.com',
    'Christine@ayana.info',
    'Preston_Hudson@blaise.tv',
    'Vincenza_Klocko@albertha.name',
    'Madelynn.Gorczany@darion.biz',
    'Mariana_Orn@preston.org',
    'Noemie@marques.me',
    'Khalil@emile.co.uk',
    'Sophia@arianna.co.uk',
    'Jeffery@juwan.us',
    'Isaias@kuhic.us',
    'Russel.Parker@kameron.io',
    'Francesco.Gleason@nella.us',
    'Ronny@rosina.org',
    'Julius@daniel.com',
    'Sandrine@spinka.com',
  ];

  const bodies = [
    'laudantium enim quasi est quidem magnam voluptate ipsam eos tempora quo necessitatibus dolor quam autem quasi reiciendis et nam sapiente accusantium',
    'est natus enim nihil est dolore omnis voluptatem numquam et omnis occaecati quod ullam at voluptatem error expedita pariatur nihil sint nostrum voluptatem reiciendis et',
    'quia molestiae reprehenderit quasi aspernatur aut expedita occaecati aliquam eveniet laudantium omnis quibusdam delectus saepe quia accusamus maiores nam est cum et ducimus et vero voluptates excepturi deleniti ratione',
    'non et atque occaecati deserunt quas accusantium unde odit nobis qui voluptatem quia voluptas consequuntur itaque dolor et qui rerum deleniti ut occaecati',
    'harum non quasi et ratione tempore iure ex voluptates in ratione harum architecto fugit inventore cupiditate voluptates magni quo et',
    'doloremque ex facilis sit sint culpa soluta assumenda eligendi ut ut voluptate et non ipsa dolore autem voluptas magnam autem',
    'voluptatem ut deserunt maiores est tempore porro ut nemo in sed doloribus rem incidunt est similique veritatis rem autem explicabo',
    'fugiat occaecati cum qui maiores sapiente quo animi tenetur modi cumque similique et consequatur consequuntur consequatur voluptatem',
    'at praesentium velit vero rerum voluptatem cumque deleniti voluptas mollitia accusantium quaerata cumque hic voluptatem',
    'excepturi occaecati alias minima est pariatur architecto voluptas dolor earum sapiente autem quo sint sit officia',
    'repellat aliquid praesentium dolorem quo sequi est cupiditate reiciendis doloribus atque laboriosam velit voluptas',
    'maiores sed dolores similique labore et inventore et quasi temporibus esse repudiandae natus voluptas qui',
    'ut voluptatem maiores nam ipsa beatae autem qui et temporibus sunt sit error aut sed atque dicta',
    'magnam atque ratione sit aut amet officiis veritatis et iure ad ducimus molestiae repellat labore',
    'est quae quasi sunt voluptatum voluptatum ipsam et temporibus rerum nemo qui natus voluptas fugiat',
    'aut nisi voluptatem quia eos delectus voluptatum est sed esse officiis et qui voluptatem blanditiis',
    'nobis quod voluptatum qui atque itaque rerum distinctio dolores nobis reiciendis nihil autem',
    'voluptatem unde quia fuga nobis voluptatem et vitae corporis sunt unde et voluptatem blanditiis',
    'repudiandae voluptatem quod eos qui voluptatem doloremque blanditiis quisquam quia voluptatem',
    'voluptatem vero rerum qui voluptatem blanditiis et voluptatem quia voluptatem voluptatem quis',
    'voluptatem voluptatem blanditiis quisquam quia voluptatem quod eos qui voluptatem doloremque',
    'quia voluptatem voluptatem qui voluptatem blanditiis et voluptatem vero rerum qui voluptatem',
    'voluptatem quisquam quia voluptatem quod eos qui voluptatem doloremque blanditiis quis',
    'voluptatem qui voluptatem blanditiis et voluptatem vero rerum qui voluptatem blanditiis',
    'voluptatem quod eos qui voluptatem doloremque blanditiis quisquam quia voluptatem voluptatem',
  ];

  const comments: Comment[] = [];
  for (let i = 0; i < count; i++) {
    comments.push({
      id: i + 1,
      postId: (i % 100) + 1,
      name: names[i % names.length],
      email: emails[i % emails.length],
      body: bodies[i % bodies.length],
    });
  }
  return comments;
}

export const commentsSeed: Comment[] = generateComments(500);
