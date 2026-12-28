import { Customer } from '../../customer/model/customer';
import { Game } from '../../game/model/game';

export interface Loan {
  id?: number;
  customer: Customer;
  game: Game;
  startDate: string;
  endDate: string;
}
