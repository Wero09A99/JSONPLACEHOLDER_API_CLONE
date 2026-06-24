import { User } from './users.seed';

export interface Todo {
  id: number;
  userId: number;
  title: string;
  completed: boolean;
  user?: User;
}

function generateTodos(): Todo[] {
  const titles = [
    'delectus aut autem',
    'quis ut nam facilis et officia qui',
    'fugiat veniam minus',
    'et porro tempora',
    'laboriosam mollitia et enim quasi adipisci quia provident illum',
    'qui ullam ratione quibusdam voluptatem quia omnis',
    'illo expedita consequatur quia in',
    'quo adipisci enim quam ut ab',
    'molestiae perspiciatis ipsa',
    'rerum id autem id blanditiis',
    'id sapiente repellat eveniet',
    'aliquid eos sed fuga est maxime repellendus',
    'commodi ullam sint et excepturi error explicabo praesentium',
    'rerum ut et numquam laborum odit est sit',
    'ullam ut quidem id aut vel consequuntur',
    'doloremque illum aliquid sunt',
    'quasi excepturi consequatur est illo maiores',
    'molestiae eveniet quod alias',
    'repellendus sunt dolore porro odio',
    'adipisci consequuntur facilis doloremque',
    'excepturi a neque quasi accusantium',
    'qui occaecati veritatis doloribus provident',
    'doloremque aut aliquid repellat',
    'nulla sit consequatur repellat perferendis',
    'ab voluptatum nihil voluptas omnis',
    'officiis eveniet rerum asperiores',
    'dolorem non dolorum natus',
    'enim et ex nulla omnis voluptas',
    'voluptas qui pariatur velit',
    'omnis accusantium et accusamus',
    'repellendus voluptatem quo',
    'magni nihil quam molestiae',
    'doloremque nulla ab esse',
    'qui quo cumque distinctio',
    'molestias unde suscipit',
    'quisquam autem aliquam',
    'dolores voluptas quaerat',
    'iusto ad eos exercitationem',
    'natus qui doloribus',
    'rem dignissimos dolores',
    'recusandae consequatur et',
    'voluptatem voluptas aspernatur',
    'quaerat est nesciunt',
    'quod provident accusamus',
    'repellat fuga architecto',
    'natus cupiditate dolorum',
    'iure minima veniam',
    'sequi expedita quibusdam',
    'veritatis quia consequatur',
    'voluptates eum sed',
    'iste accusantium dolorum',
    'officiis est eos',
    'iusto sed accusamus',
    'soluta provident repellat',
    'itaque animi aspernatur',
    'ratione est voluptatem',
    'explicabo officiis qui',
    'dolorem eius voluptas',
    'et harum consequatur',
    'quia deserunt voluptas',
    'voluptatem distinctio et',
    'occaecati ab autem',
    'possimus amet voluptatem',
    'suscipit ab voluptatem',
    'doloribus esse voluptas',
    'ut rerum voluptatem',
    'excepturi sit voluptas',
    'in voluptatem qui',
    'nihil voluptas aut',
    'aliquam voluptatem ut',
    'est voluptatem qui',
    'voluptatem ut est',
    'ullam voluptatem qui',
    'deleniti voluptatem aut',
    'ea voluptatem qui',
    'voluptatem ea est',
  ];

  return titles.map((title, i) => ({
    id: i + 1,
    userId: (i % 10) + 1,
    title,
    completed: i % 2 === 0,
  }));
}

export const todosSeed: Todo[] = generateTodos();
