import { action, makeAutoObservable } from 'mobx';
import type { PostTier } from '../types/api';

export class FeedStore {
  tierFilter: PostTier | null = null;

  constructor() {
    makeAutoObservable(this, { setTierFilter: action });
  }

  setTierFilter(tier: PostTier | null) {
    this.tierFilter = tier;
  }
}
