import { Page } from '@playwright/test';
import testData from '../testdata/testData.json';

export const data = testData;
export type ContactCase = (typeof testData.contactCases)[number];

export interface TestUser {
  name: string;
  email: string;
  password: string;
}

// Creates unique user per test
export function newUser(): TestUser {
  const id = `${Date.now()}${Math.floor(Math.random() * 1000)}`;
  return { name: `QA ${id.slice(-4)}`, email: `qa_${id}@example.com`, password: 'Test@1234' };
}

// Site shows confirm dialog box
export function acceptNextDialog(page: Page): void {
  page.once('dialog', (dialog) => dialog.accept());
}
