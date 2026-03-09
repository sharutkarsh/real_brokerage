import { randomString, randomNumber } from '../utils/randomGenerators';

export const realData = {
  firstName: `User${randomNumber(10)}`,
  lastName: `User${randomNumber(10)}`,
   username: `ABC${randomNumber(5)}`,

  password: 'Secret_sauce123',
  email: `john.doe${randomNumber(10)}@example.com`,  
};
