import { test } from '@playwright/test';
import { UserProfile } from '../types'
test('arrow function demo', async () => {
  const clickButton = async (selector: string): Promise<void> => {
    console.log(`click button ${selector}`);
  };

  const isHeadLess: boolean = true
  const testTags: string[] = ['smoke', 'regression']
  testTags.push('5')

  function printUser (user: UserProfile): void {
    console.log(`${user.email} - ${user.isActive}`)
  }


  await clickButton('button');

  const doubleNum = (n: number): number => n * 2;
  console.log(doubleNum(5));
  
  test('Interface UserProfile', () => {
    const user: UserProfile = {id: 1, email: 'qatest@gmail.com', isActive: true};
    console.log(user.email)
    printUser({id: 10, email: 'www@getMaxListeners.com', isActive: true})
  })
});
