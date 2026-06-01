
export interface Location {
  latitude: number;
  longitude: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  trustScore: number;
  location: Location;
  fuzzyLocation: string;
}

export interface Item {
  id: string;
  name: string;
  category: string;
  replacementCost: number;
  dailyRentalCost: number;
  imageUrl: string;
  ownerId: string;
  description: string;
}

export enum LoanStatus {
  InUse = 'In Use',
  Overdue = 'Overdue',
  Returned = 'Returned',
  Dispute = 'Dispute',
  Requested = 'Requested',
}

export interface Loan {
  id: string;
  itemId: string;
  lenderId: string;
  borrowerId: string;
  dateOut: string;
  agreedReturnDate: string;
  status: LoanStatus;
  pickupConfirmed: boolean;
  returnConfirmed: boolean;
  requestMessage?: string;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
}

export interface Conversation {
  loanId: string;
  messages: Message[];
}

export interface NotificationData {
  id: string;
  loan: Loan;
  item: Item;
  user: User;
  messageText: string;
  isRead: boolean;
}