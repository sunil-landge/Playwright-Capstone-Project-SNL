import { test } from "@fixtures/fixtures";
import { data } from "@utils/helpers";

test.describe('Contact us form', () => {
  for (const cdata of data.contactCases) {
    test(`submits message from ${cdata.name}`, async ({ contactPage }) => {
      await contactPage.open();
      await contactPage.submit(cdata);
      await contactPage.expectSuccess();
    });
  }
});