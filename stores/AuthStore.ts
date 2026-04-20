import { makeAutoObservable } from 'mobx';

function generateUUID(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export class AuthStore {
  readonly token: string;

  constructor() {
    this.token = generateUUID();
    makeAutoObservable(this);
  }

  get authHeader(): Record<string, string> {
    return { Authorization: `Bearer ${this.token}` };
  }
}
